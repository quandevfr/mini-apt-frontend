// Libs
import axios from 'axios';
import { toast } from 'sonner';

// Others
import { tokenManager } from '@/libs/tokenManager';
import { PATHS } from '@/utils/constants/paths';
import { SUCCESS_MESSAGE } from '@/utils/constants/successMessage';
import { getErrorMessage as getMessageByCode } from '@/utils/constants/errorMessages';

declare module 'axios' {
  export interface AxiosRequestConfig {
    skipErrorToast?: boolean;
    skipSuccessToast?: boolean;
    _retry?: boolean;
  }
}

const BASE_URL = import.meta.env.VITE_API_URL as string;
const REDIRECT_DELAY = 1500;
const AUTH_EXCLUDE_PATHS = [
  PATHS.AUTH.SIGN_IN,
  PATHS.AUTH.FORGOT_PASSWORD,
  PATHS.AUTH.REFRESH,
  PATHS.AUTH.RESET_PASSWORD,
  PATHS.AUTH.RESET_PASSWORD_SUCCESS,
  PATHS.AUTH.VERIFY,
];

const axiosClient = axios.create({
  baseURL: BASE_URL,
  timeout: 60000,
  withCredentials: true,
});

const refreshClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  withCredentials: true,
});

function getErrorMessage(error: unknown): string {
  if (!axios.isAxiosError(error)) {
    return getMessageByCode('UNKNOWN_ERROR');
  }

  if (!error.response) {
    if (!navigator.onLine) {
      return getMessageByCode('NETWORK_ERROR');
    }

    if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
      return getMessageByCode('TIMEOUT_ERROR');
    }

    return getMessageByCode('SERVER_UNREACHABLE');
  }

  const { status, data } = error.response;

  if (status >= 500) {
    // window.dispatchEvent(new CustomEvent('api-global-error', { detail: error }));
    return getMessageByCode('INTERNAL_SERVER_ERROR');
  }

  if (data?.code) return getMessageByCode(data.code);

  const serverMessage = data?.message;

  return serverMessage || getMessageByCode('UNKNOWN_ERROR');
}

function showErrorToast(error: unknown) {
  // const message = getErrorMessage(error);
  // toast.error(message, { id: message });

  if (axios.isAxiosError(error) && (error.response?.status ?? 0) >= 500) {
    window.dispatchEvent(new CustomEvent('api-global-error', { detail: error }));
  }

  const message = getErrorMessage(error);
  toast.error(message, { id: message });
}

let isRedirecting = false;

function handleSessionExpired(showToast: boolean) {
  tokenManager.clear();

  if (isRedirecting || window.location.pathname === PATHS.AUTH.SIGN_IN) return;

  isRedirecting = true;

  if (showToast) {
    toast.error('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.', {
      id: 'session-expired',
    });
  }

  window.setTimeout(
    () => {
      window.location.href = PATHS.AUTH.SIGN_IN;
    },
    showToast ? REDIRECT_DELAY : 0
  );
}

// Add a request interceptor
axiosClient.interceptors.request.use(
  function (config) {
    // Do something before request is sent

    const token = tokenManager.get();

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  function (error) {
    // Do something with request error
    return Promise.reject(error);
  }
);

/**
 * Hàng đợi refresh
 */
interface QueueItem {
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}

let isRefreshing = false;
let failedQueue: QueueItem[] = [];

const processQueue = (error: unknown, token: string | null) => {
  failedQueue.forEach((item) => {
    if (token) {
      item.resolve(token);
    } else {
      item.reject(error);
    }
  });
  failedQueue = [];
};

/**
 * Hàm refresh dùng chung: interceptor, AppInitializer
 */
export async function refreshAccessToken(): Promise<string> {
  // Đã có refresh -> xếp hàng chờ, không tự gọi thêm
  if (isRefreshing) {
    return new Promise<string>((resolve, reject) => {
      failedQueue.push({ resolve, reject });
    });
  }

  isRefreshing = true;
  try {
    const res = await refreshClient.post('/auth/refresh');
    const newToken: string | undefined = res.data?.accessToken;

    if (!newToken) throw new Error('Không nhận được accessToken từ /auth/refresh');

    tokenManager.set(newToken);
    processQueue(null, newToken);
    return newToken;
  } catch (error) {
    processQueue(error, null);
    throw error;
  } finally {
    isRefreshing = false;
  }
}

// Add a response interceptor
axiosClient.interceptors.response.use(
  function (response) {
    // Any status code that lie within the range of 2xx cause this function to trigger
    // Do something with response data

    const { method, skipSuccessToast } = response.config;

    if (
      response.data?.success &&
      response.data?.message &&
      response.data?.code &&
      method !== 'get' &&
      !skipSuccessToast
    ) {
      toast.success(
        SUCCESS_MESSAGE[response.data.code] || response.data.message || 'Thao tác thành công 🎉'
      );
    }

    return response.data;
  },
  async function (error) {
    // Any status codes that falls outside the range of 2xx cause this function to trigger
    // Do something with response error

    if (axios.isCancel(error)) return Promise.reject(error);

    // Đang chuyển về trang đăng nhập: im lặng, không refresh thêm, không toast chồng
    if (isRedirecting) return Promise.reject(error);

    const originalRequest = error.config;
    const status = error.response?.status;

    const isAuthUrl = (url?: string) => !!url && AUTH_EXCLUDE_PATHS.some((p) => url.includes(p));

    const isTokenExpired = status === 401 || status === 403;

    if (
      originalRequest &&
      isTokenExpired &&
      !originalRequest._retry &&
      !isAuthUrl(originalRequest.url)
    ) {
      originalRequest._retry = true;

      try {
        const newToken = await refreshAccessToken();
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return axiosClient(originalRequest);
      } catch (refreshError) {
        const refreshStatus = axios.isAxiosError(refreshError)
          ? refreshError.response?.status
          : undefined;

        if (refreshStatus === 401 || refreshStatus === 403) {
          // tokenManager.clear();
          // if (window.location.pathname !== '/auth/signin') {
          //   window.location.href = '/auth/signin';
          // }

          handleSessionExpired(Boolean(originalRequest.headers.Authorization));
        } else if (!originalRequest?.skipErrorToast) {
          showErrorToast(refreshError);
        }

        return Promise.reject(refreshError);
      }
    }

    if (!originalRequest?.skipErrorToast) {
      showErrorToast(error);
    }

    return Promise.reject(error);
  }
);

export default axiosClient;
