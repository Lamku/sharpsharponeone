import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { AdminAuthProvider, useAdminAuth } from '@/context/AdminAuthContext';

// Lazy-load each screen so low-network phones only download what they need first
const LoginPage = lazy(() =>
  import('@/screens/auth/LoginPage').then((m) => ({ default: m.LoginPage }))
);
const SignUpPage = lazy(() =>
  import('@/screens/auth/SignUpPage').then((m) => ({ default: m.SignUpPage }))
);
const DashboardLayout = lazy(() =>
  import('@/screens/dashboard/DashboardLayout').then((m) => ({ default: m.DashboardLayout }))
);
const ProductsScreen = lazy(() =>
  import('@/screens/dashboard/ProductsScreen').then((m) => ({ default: m.ProductsScreen }))
);
const TeamScreen = lazy(() =>
  import('@/screens/dashboard/TeamScreen').then((m) => ({ default: m.TeamScreen }))
);
const WalletScreen = lazy(() =>
  import('@/screens/dashboard/WalletScreen').then((m) => ({ default: m.WalletScreen }))
);
const RedeemGiftScreen = lazy(() =>
  import('@/screens/dashboard/RedeemGiftScreen').then((m) => ({ default: m.RedeemGiftScreen }))
);
const AdminLogin = lazy(() =>
  import('@/screens/admin/AdminLogin').then((m) => ({ default: m.AdminLogin }))
);
const AdminDashboard = lazy(() =>
  import('@/screens/admin/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);
const DepositCallback = lazy(() =>
  import('@/screens/dashboard/DepositCallback').then((m) => ({ default: m.DepositCallback }))
);

function PageSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-10 h-10 rounded-full border-2 border-gold/30 border-t-gold animate-spin" />
    </div>
  );
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { session, loading } = useAuth();
  if (loading) return <PageSpinner />;
  if (!session) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function AdminProtectedRoute({ children }: { children: React.ReactNode }) {
  const { admin } = useAdminAuth();
  if (!admin) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <AuthProvider>
      <AdminAuthProvider>
        <BrowserRouter>
          <Suspense fallback={<PageSpinner />}>
            <Routes>
              {/* Root redirect */}
              <Route path="/" element={<Navigate to="/login" replace />} />

              {/* Public auth routes */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignUpPage />} />

              {/* Paystack callback — MUST be a top-level route */}
              <Route path="/deposit-callback" element={<DepositCallback />} />

              {/* User app routes — nested under /app */}
              <Route
                path="/app"
                element={
                  <ProtectedRoute>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<ProductsScreen />} />
                <Route path="products" element={<ProductsScreen />} />
                <Route path="gift" element={<RedeemGiftScreen />} />
                <Route path="team" element={<TeamScreen />} />
                <Route path="wallet" element={<WalletScreen />} />
              </Route>

              {/* Admin routes */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route
                path="/admin/dashboard"
                element={
                  <AdminProtectedRoute>
                    <AdminDashboard />
                  </AdminProtectedRoute>
                }
              />

              {/* Catch-all */}
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </AdminAuthProvider>
    </AuthProvider>
  );
}