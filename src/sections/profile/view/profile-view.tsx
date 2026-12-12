import { DashboardContent } from '../../../layouts/dashboard/layout';
import type { User } from '../../../types/auth';

export function ProfileView({ user }: { user: User }) {
  const initials = user.name.trim().split(/\s+/).slice(-2).map((word) => word[0]?.toUpperCase() ?? '').join('') || 'U';
  const fields = [
    { label: 'Họ và tên', value: user.name },
    { label: 'Giới tính', value: user.gender },
    { label: 'Ngày sinh', value: user.birthDate?.split('-').reverse().join('/') },
    { label: 'Email', value: user.email },
    { label: 'Số điện thoại', value: user.phone },
  ];

  return (
    <DashboardContent>
      <div className="pks-page-heading">
        <h1>Thông tin cá nhân</h1>
        <p>Xem thông tin tài khoản đăng ký khóa học của bạn.</p>
      </div>
      <section className="pks-profile-card" aria-labelledby="profile-heading">
        <div className="pks-profile-summary">
          <span className="pks-avatar pks-avatar-large" aria-hidden="true">{initials}</span>
          <div className="pks-profile-summary-text">
            <h2 id="profile-heading">{user.name}</h2>
            <p>{user.email}</p>
          </div>
        </div>
        <h3>Thông tin tài khoản</h3>
        <dl className="pks-profile-details">
          {fields.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd className={value ? undefined : 'pks-not-updated'}>{value || 'Chưa cập nhật'}</dd>
            </div>
          ))}
        </dl>
      </section>
    </DashboardContent>
  );
}
