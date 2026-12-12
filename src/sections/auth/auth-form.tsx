import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/auth-context';
import { register } from '../../services/auth-service';

const passwordRequirements = 'Mật khẩu phải có ít nhất 8 ký tự, gồm một chữ in hoa, một chữ số và một ký tự đặc biệt (ví dụ !, @ hoặc #).';
const maxPasswordBytes = 72;

export function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const isRegistration = mode === 'register';
  const title = isRegistration ? 'Đăng ký' : 'Đăng nhập';
  const registeredEmail = !isRegistration && typeof location.state?.registeredEmail === 'string'
    ? location.state.registeredEmail
    : '';
  const verified = !isRegistration && location.state?.verified === true;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    const email = String(form.get('email')).trim();
    const password = String(form.get('password'));

    setError('');
    if (isRegistration) {
      if (new TextEncoder().encode(password).length > maxPasswordBytes) {
        setError('Mật khẩu đăng ký tối đa 72 byte UTF-8. Vui lòng nhập mật khẩu ngắn hơn.');
        return;
      }
      if ([...password].length < 8 ||
        !/\p{Lu}/u.test(password) || !/\p{Nd}/u.test(password) || !/[\p{P}\p{S}]/u.test(password)) {
        setError(passwordRequirements);
        return;
      }
      if (password !== form.get('confirmPassword')) {
        setError('Mật khẩu xác nhận không khớp.');
        return;
      }
    }

    setBusy(true);
    try {
      if (isRegistration) {
        await register({
          name: String(form.get('name')).trim(),
          email,
          password,
        });
        navigate('/sign-in', { replace: true, state: { registeredEmail: email } });
      } else {
        await signIn({ email, password });
        navigate('/profile', { replace: true });
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Có lỗi xảy ra. Vui lòng thử lại.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <h1>{title}</h1>
      {registeredEmail && <p className="success" role="status">Tài khoản đã được tạo. Hãy mở liên kết xác thực trong email trước khi đăng nhập.</p>}
      {verified && <p className="success" role="status">Email đã được xác thực. Bạn có thể đăng nhập.</p>}
      {error && <p className="error" role="alert">{error}</p>}
      <form onSubmit={submit} aria-busy={busy}>
        {isRegistration && (
          <label>Họ và tên
            <input name="name" autoComplete="name" disabled={busy} required maxLength={255} />
          </label>
        )}
        <label>Email
          <input name="email" type="email" autoComplete="email" defaultValue={registeredEmail} disabled={busy} required maxLength={254} />
        </label>
        <div className="password-group">
          <label htmlFor="password">Mật khẩu</label>
          <span className="password-field">
            <input id="password" name="password" type={showPassword ? 'text' : 'password'} disabled={busy} required
              autoComplete={isRegistration ? 'new-password' : 'current-password'}
              aria-describedby={isRegistration ? 'password-requirements' : undefined} maxLength={128} />
            <button type="button" className="password-toggle" aria-pressed={showPassword} disabled={busy}
              onClick={() => setShowPassword((shown) => !shown)}>
              {showPassword ? 'Ẩn' : 'Hiện'}
            </button>
          </span>
          {isRegistration && <small id="password-requirements">{passwordRequirements} Tối đa {maxPasswordBytes} byte UTF-8.</small>}
        </div>
        {isRegistration && (
          <label>Xác nhận mật khẩu
            <input name="confirmPassword" type="password" autoComplete="new-password" disabled={busy} required maxLength={128} />
          </label>
        )}
        <button type="submit" disabled={busy}>{busy ? 'Đang xử lý…' : title}</button>
      </form>
      {isRegistration ? (
        <p className="form-link">Đã có tài khoản? <Link to="/sign-in">Đăng nhập</Link></p>
      ) : (
        <>
          <p className="form-link">Chưa có tài khoản? <Link to="/sign-up">Đăng ký</Link></p>
          <p className="form-link">
            <Link to="/resend-verification" state={{ email: registeredEmail }}>Gửi lại email xác thực</Link>
          </p>
        </>
      )}
    </>
  );
}
