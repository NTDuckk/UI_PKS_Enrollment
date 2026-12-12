import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/auth-context';

export function AuthGuard() {
  const { user, loadError, reloadSession } = useAuth();

  // Dashboard không còn nằm trong AuthLayout, nên phải chờ kiểm tra session tại đây.
  if (loadError) {
    return (
      <main className="card">
        <p className="error" role="alert">{loadError}</p>
        <button type="button" onClick={reloadSession}>Thử lại</button>
      </main>
    );
  }
  if (user === undefined) return <main className="card"><p role="status">Đang tải…</p></main>;
  return user ? <Outlet context={user} /> : <Navigate to="/sign-in" replace />;
}

export function GuestGuard() {
  const { user } = useAuth();
  return user ? <Navigate to="/profile" replace /> : <Outlet />;
}
