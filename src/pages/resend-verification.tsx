import { useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { resendVerificationEmail } from '../services/auth-service';

export function ResendVerificationPage() {
  const location = useLocation();
  const initialEmail = typeof location.state?.email === 'string' ? location.state.email : '';
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setStatus('');
    setError('');
    try {
      const { message } = await resendVerificationEmail(String(form.get('email')).trim());
      setStatus(message);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Không gửi được email xác thực.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <h1>Gửi lại email xác thực</h1>
      {status && <p className="success" role="status">{status}</p>}
      {error && <p className="error" role="alert">{error}</p>}
      <form onSubmit={submit} aria-busy={busy}>
        <label>Email
          <input name="email" type="email" autoComplete="email" defaultValue={initialEmail} disabled={busy} required maxLength={254} />
        </label>
        <button type="submit" disabled={busy}>{busy ? 'Đang gửi…' : 'Gửi lại email'}</button>
      </form>
      <p className="form-link"><Link to="/sign-in">Quay lại đăng nhập</Link></p>
    </>
  );
}
