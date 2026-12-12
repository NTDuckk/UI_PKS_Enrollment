import type { ReactNode } from 'react';

export type NavItem = {
  title: string;
  path: string;
  icon: ReactNode;
};

export const navData: NavItem[] = [
  {
    title: 'Thông tin cá nhân',
    path: '/profile',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="9" r="3" />
        <path d="M5.5 19a6.5 6.5 0 0 1 13 0" />
      </svg>
    ),
  },
  {
    title: 'Đăng ký khóa học',
    path: '/upcoming-courses',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4m8-4v4m-8 9 2 2 5-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];
