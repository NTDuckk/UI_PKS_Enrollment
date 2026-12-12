import { AuthProvider } from './contexts/auth-context';
import { AppRoutes } from './routes/sections';

export function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
