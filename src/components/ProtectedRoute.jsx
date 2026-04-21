import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks';
import Loading from './Loading';

export default function ProtectedRoute({ children }) {
  const { user, initializing } = useAuth();

  if (initializing) {
    return <Loading fullPage />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
