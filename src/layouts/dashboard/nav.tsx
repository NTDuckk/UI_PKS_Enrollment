import { useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import type { NavItem } from '../nav-config-dashboard';

type NavContentProps = {
  data: NavItem[];
  collapsed?: boolean;
  onNavigate?: () => void;
};

export function NavContent({ data, collapsed = false, onNavigate }: NavContentProps) {
  return (
    <>
      <div className="pks-brand">
        <span className="pks-brand-mark" aria-hidden="true">P</span>
        {!collapsed && <div className="pks-brand-text"><strong>PKS Enrollment</strong><span>NguyenTrongDuc</span></div>}
      </div>
      {!collapsed && <p className="pks-nav-label">TÀI KHOẢN</p>}
      <nav className="pks-navigation" aria-label="Điều hướng chính">
        {data.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `pks-nav-link${isActive ? ' is-active' : ''}`}
            title={collapsed ? item.title : undefined}
            aria-label={item.title}
            onClick={onNavigate}
          >
            <span className="pks-nav-icon">{item.icon}</span>
            {!collapsed && <span>{item.title}</span>}
          </NavLink>
        ))}
      </nav>
      {!collapsed && <div className="pks-sidebar-footer">PKS Course Enrollment Portal</div>}
    </>
  );
}

export function NavDesktop({ data, collapsed, onToggleCollapse }: {
  data: NavItem[];
  collapsed: boolean;
  onToggleCollapse: () => void;
}) {
  return (
    <aside className="pks-sidebar" aria-label="Thanh điều hướng bên trái">
      <button
        type="button"
        className="pks-icon-button pks-sidebar-toggle"
        onClick={onToggleCollapse}
        aria-label={collapsed ? 'Mở rộng thanh điều hướng' : 'Thu gọn thanh điều hướng'}
        aria-expanded={!collapsed}
        title={collapsed ? 'Mở rộng' : 'Thu gọn'}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d={collapsed ? 'm9 6 6 6-6 6' : 'm15 6-6 6 6 6'} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <NavContent data={data} collapsed={collapsed} />
    </aside>
  );
}

export function NavMobile({ data, open, onClose }: {
  data: NavItem[];
  open: boolean;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { pathname } = useLocation();
  const lastPath = useRef(pathname);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (lastPath.current !== pathname) {
      lastPath.current = pathname;
      onClose();
    }
  }, [pathname, onClose]);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 900px)');
    function handleResize() { if (query.matches) onClose(); }
    query.addEventListener('change', handleResize);
    return () => query.removeEventListener('change', handleResize);
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      className="pks-mobile-drawer"
      aria-label="Menu điều hướng"
      onClose={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="pks-drawer-content">
        <button type="button" className="pks-icon-button pks-drawer-close" onClick={onClose} aria-label="Đóng menu">×</button>
        <NavContent data={data} onNavigate={onClose} />
      </div>
    </dialog>
  );
}
