// Libs
import React, { useEffect } from 'react';
import { cn } from '@/libs/utils';

// Components
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@/components/ui/empty';

// Others
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchMe, refresh } from '@/features/auth/authThunk';
import { setInitialized } from '@/features/auth/authSlice';
import type { AppDispatch } from '@/store/store';
import type { AuthError } from '@/libs/authError';

interface AppInitializerProps {
  children: React.ReactNode;
}

let initPromise: Promise<void> | null = null;

const initApp = (dispatch: AppDispatch): Promise<void> => {
  initPromise ??= (async () => {
    try {
      await dispatch(refresh()).unwrap();
      await dispatch(fetchMe()).unwrap();
    } catch (error) {
      const { status } = error as AuthError;
      if (status !== 401 && status !== 403) {
        console.error(error); // lỗi bất thường: mạng, 5xx
        // bước tiếp theo: lưu initError để hiện màn hình "Thử lại"
      }
    } finally {
      dispatch(setInitialized());
    }
  })();

  return initPromise;
};

const AppInitializer = (props: AppInitializerProps) => {
  const { children } = props;
  const dispatch = useAppDispatch();
  const { isInitialized } = useAppSelector((state) => state.auth);

  useEffect(() => {
    void initApp(dispatch);
  }, [dispatch]);

  if (!isInitialized) {
    return (
      <div className="flex flex-col gap-4 h-screen items-center justify-center">
        <Empty>
          <EmptyHeader className={cn('gap-4')}>
            <EmptyTitle className={cn('text-xl')}>CRM Admin</EmptyTitle>

            <div className="relative h-[3px] w-40 overflow-hidden rounded-full bg-muted">
              <div className="animate-loading-slide h-full w-2/5 rounded-full bg-foreground" />
            </div>

            <EmptyDescription className={cn('text-base')}>
              Đang khởi động ứng dụng...
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </div>
    );
  }

  return <>{children}</>;
};

export default AppInitializer;
