import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function AuthCheckingScreen({ label }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAFAF8] font-body">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=IBM+Plex+Mono:wght@500&display=swap');
        .font-body { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'IBM Plex Mono', monospace; }
      `}</style>
      <div className="flex items-center gap-2.5 text-[#6B6B76]">
        <span className="w-2 h-2 rounded-full bg-[#4F3DF5] animate-pulse" />
        <span className="font-mono text-xs uppercase tracking-widest">{label}</span>
      </div>
    </div>
  );
}

export default function RoleProtectedRoute({ allowedRoles, children }) {
  const { user, loading } = useAuth();

  if (loading) return <AuthCheckingScreen label="Checking authorization..." />;

  if (!user) return <Navigate to="/login" replace />;

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}