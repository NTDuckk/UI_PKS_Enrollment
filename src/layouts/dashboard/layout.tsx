import { useCallback, useState, type ReactNode } from 'react';
import { Outlet, useOutletContext } from 'react-router-dom';
import { useAuth } from '../../contexts/auth-context';
import type { User } from '../../types/auth';
import { navData } from '../nav-config-dashboard';
import { NavDesktop, NavMobile } from './nav';
import './dashboard.css';

export function DashboardContent({ children }: { children: ReactNode }) {
  return <div className="pks-dashboard-content">{children}</div>;
}

export function DashboardLayout() {
  // AuthGuard đã kiểm tra phiên đăng nhập và truyền user qua Outlet.
  const user = useOutletContext<User>();
  const { signOut } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState('');
  const closeMobile = useCallback(() => setMobileOpen(false), []);
  const initials = user.name.trim().split(/\s+/).slice(-2).map((word) => word[0]?.toUpperCase() ?? '').join('') || 'U';

  async function handleSignOut() {
    setLoggingOut(true);
    setLogoutError('');
    try {
      await signOut();
    } catch (error) {
      setLogoutError(error instanceof Error ? error.message : 'Không thể đăng xuất. Vui lòng thử lại.');
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <div className={`pks-dashboard${collapsed ? ' is-collapsed' : ''}`}>
      <NavDesktop data={navData} collapsed={collapsed} onToggleCollapse={() => setCollapsed((value) => !value)} />
      <NavMobile data={navData} open={mobileOpen} onClose={closeMobile} />
      <div className="pks-dashboard-shell">
        <header className="pks-header">
          <button type="button" className="pks-icon-button pks-mobile-menu" aria-label="Mở menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen(true)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" /></svg>
          </button>
          <span className="pks-header-title">Cổng đăng ký khóa học</span>
          <div className="pks-header-account">
            <span className="pks-avatar" aria-hidden="true">{initials}</span>
            <span className="pks-account-name" title={user.name}>{user.name}</span>
            <button type="button" className="pks-logout-button" onClick={handleSignOut} disabled={loggingOut}>
              {loggingOut ? 'Đang đăng xuất…' : 'Đăng xuất'}
            </button>
          </div>
        </header>
        <main className="pks-main">
          {logoutError && <p className="pks-error" role="alert">{logoutError}</p>}
          {/* Truyền tiếp user để các trang con vẫn sử dụng useOutletContext<User>(). */}
          <Outlet context={user} />
        </main>
      </div>
    </div>
  );
}
