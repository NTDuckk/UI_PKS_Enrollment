import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { verifyEmail } from '../services/auth-service';

export function VerifyEmailPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const token = params.get('token');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function confirm() {
    if (!token || busy) return;
    setBusy(true);
    setError('');
    try {
      await verifyEmail(token);
      navigate('/sign-in', { replace: true, state: { verified: true } });
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Không xác thực được email.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <h1>Xác thực email</h1>
      {error && <p className="error" role="alert">{error}</p>}
      {token ? (
        <button type="button" disabled={busy} onClick={confirm}>{busy ? 'Đang xác thực…' : 'Xác thực email'}</button>
      ) : (
        <p className="error" role="alert">Liên kết này thiếu mã xác thực.</p>
      )}
      <p className="form-link"><Link to="/resend-verification">Gửi lại email xác thực</Link></p>
    </>
  );
}
