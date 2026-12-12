import type { AvailableCourse, EnrollmentStatus } from '../../types/enrollment';

const dateTime = new Intl.DateTimeFormat('vi-VN', {
  timeZone: 'Asia/Ho_Chi_Minh',
  dateStyle: 'short',
  timeStyle: 'short',
});
const date = new Intl.DateTimeFormat('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', dateStyle: 'short' });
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
  const instant = new Date(`${value}+07:00`);
  return Number.isNaN(instant.getTime()) ? '—' : (includeTime ? dateTime : date).format(instant);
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
