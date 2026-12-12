import { Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/auth-context';

export function AuthLayout() {
  const { user, loadError, reloadSession } = useAuth();

  return (
    <main className="card">
      {loadError ? (
        <>
          <p className="error" role="alert">{loadError}</p>
          <button onClick={reloadSession}>Thử lại</button>
        </>
      ) : user === undefined ? (
        <p role="status">Đang tải…</p>
      ) : (
        <Outlet />
      )}
    </main>
  );
}
