import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks';
import Loading from './Loading';

export default function GuestRoute({ children }) {
  const { user, initializing } = useAuth();

  if (initializing) {
    return <Loading fullPage />;
  }

  if (user) {
    return <Navigate to="/" replace />;
  }

  return children;
}
