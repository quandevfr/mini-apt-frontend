const MINUTE = 60_000;
const HOUR = 60 * MINUTE;

const timeFmt = new Intl.DateTimeFormat('vi-VN', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});
const dateFmt = new Intl.DateTimeFormat('vi-VN', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
});

function toDate(value: string | Date | null | undefined): Date | null {
  if (!value) return null;
  const d = value instanceof Date ? value : new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

/** Nhãn ngắn gọn cho ô bảng: "2 giờ trước", "Hôm qua", "Chưa đăng nhập"... */
export function formatLastLogin(
  value: string | Date | null | undefined,
  now: Date = new Date()
): string {
  const date = toDate(value);
  if (!date) return 'Chưa đăng nhập';

  const diff = now.getTime() - date.getTime();

  // Lệch đồng hồ giữa server và client, hoặc thời gian ở tương lai
  if (diff < MINUTE) return 'Vừa xong';

  if (diff < HOUR) return `${Math.floor(diff / MINUTE)} phút trước`;

  const dayGap = Math.round((startOfDay(now) - startOfDay(date)) / 86_400_000);

  if (dayGap === 0) return `${Math.floor(diff / HOUR)} giờ trước`;
  if (dayGap === 1) return 'Hôm qua';
  if (dayGap < 30) return `${dayGap} ngày trước`;
  if (dayGap < 365) return `${Math.floor(dayGap / 30)} tháng trước`;
  return `${Math.floor(dayGap / 365)} năm trước`;
}

/** Thời gian đầy đủ cho tooltip: "14:05, 02/12/2026" */
export function formatFullDateTime(value: string | Date | null | undefined): string {
  const date = toDate(value);
  if (!date) return '';
  return `${timeFmt.format(date)}, ${dateFmt.format(date)}`;
}
