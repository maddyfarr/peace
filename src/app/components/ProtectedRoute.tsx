import { Navigate } from 'react-router';
import { useAuth } from '../lib/AuthContext';
import { Sparkles } from 'lucide-react';

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F6] flex items-center justify-center">
        <div className="text-center">
          <Sparkles className="w-12 h-12 text-[#C9A882] mx-auto mb-4 animate-pulse" />
          <div className="text-[#8B7355] text-lg">Loading Rich Days...</div>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}