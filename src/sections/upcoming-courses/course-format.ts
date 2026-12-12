import type { AvailableCourse, EnrollmentStatus } from '../../types/enrollment';

const dateTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Ho_Chi_Minh',
  year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});
const currency = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 2 });

const enrollmentStatuses = {
  pending: { label: 'Chờ thanh toán', tone: 'upcoming' },
  confirmed: { label: 'Đã xác nhận', tone: 'success' },
  cancelled: { label: 'Đã hủy', tone: 'neutral' },
  expired: { label: 'Hết hạn', tone: 'neutral' },
};

export function enrollmentStatusInfo(status: EnrollmentStatus | null) {
  return (status && enrollmentStatuses[status]) || { label: 'Chưa có trạng thái', tone: 'neutral' };
}

export function formatCourseDate(value: string | null, includeTime = false) {
  if (!value) return '—';
  const hasOffset = /(?:Z|[+-]\d{2}:\d{2})$/.test(value);
  const instant = new Date(hasOffset ? value : `${value}+07:00`);
  if (Number.isNaN(instant.getTime())) return '—';
  const { year, month, day, hour, minute } = Object.fromEntries(dateTime.formatToParts(instant).map(({ type, value }) => [type, value]));
  const date = `${year}-${month}-${day}`;
  return includeTime ? `${date} ${hour}:${minute}` : date;
}

export function formatCoursePrice(value: number) {
  return currency.format(value);
}

export function courseAvailability(course: AvailableCourse) {
  if (course.isRegistered) return { label: 'Đã đăng ký', tone: 'success', canRegister: false };
  if (course.status === 'upcoming') return { label: 'Sắp mở', tone: 'upcoming', canRegister: false };
  if (course.registeredCount >= course.capacity) return { label: 'Hết chỗ', tone: 'full', canRegister: false };
  return { label: 'Còn chỗ', tone: 'success', canRegister: true };
}
