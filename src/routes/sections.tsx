import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthLayout } from '../layouts/auth/layout';
import { DashboardLayout } from '../layouts/dashboard';
import { MyCoursesPage } from '../pages/my-courses';
import { ProfilePage } from '../pages/profile';
import { ResendVerificationPage } from '../pages/resend-verification';
import { SignInPage } from '../pages/sign-in';
import { SignUpPage } from '../pages/sign-up';
import { UpcomingCoursesPage } from '../pages/upcoming-courses';
import { VerifyEmailPage } from '../pages/verify-email';
import { AuthGuard, GuestGuard } from './components/auth-guard';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route element={<GuestGuard />}>
          <Route path="/sign-in" element={<SignInPage />} />
          <Route path="/sign-up" element={<SignUpPage />} />
        </Route>
        <Route path="/verify-email" element={<VerifyEmailPage />} />
        <Route path="/resend-verification" element={<ResendVerificationPage />} />
      </Route>

      <Route element={<AuthGuard />}>
        <Route element={<DashboardLayout />}>
          <Route index element={<Navigate to="/profile" replace />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/upcoming-courses" element={<UpcomingCoursesPage />} />
          <Route path="/my-courses" element={<MyCoursesPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/profile" replace />} />
    </Routes>
  );
}
