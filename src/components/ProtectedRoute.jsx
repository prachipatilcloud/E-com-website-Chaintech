import { Navigate } from 'react-router-dom';
import { getSession } from '../utils/localStorage';
import useAuth from '../hooks/useAuth';

const ProtectedRoute = ({ children }) => {
  const { loading } = useAuth();
  const session = getSession();

  if (loading) {
    return (
      <div className="min-h-screen bg-page-bg flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-emerald border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
