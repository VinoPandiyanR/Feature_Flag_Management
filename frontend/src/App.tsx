import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { HomePage } from './pages/HomePage';
import { SuperAdminLoginPage } from './pages/super-admin/LoginPage';
import { SuperAdminDashboard } from './pages/super-admin/DashboardPage';
import { OrgAdminAuthPage } from './pages/org-admin/AuthPage';
import { OrgAdminDashboard } from './pages/org-admin/DashboardPage';
import { EndUserAuthPage } from './pages/end-user/AuthPage';
import { FeatureCheckPage } from './pages/end-user/FeatureCheckPage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />

          {/* Super Admin */}
          <Route path="/super-admin" element={<SuperAdminLoginPage />} />
          <Route
            path="/super-admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={['SUPER_ADMIN']}>
                <SuperAdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* Organization Admin */}
          <Route path="/org-admin" element={<OrgAdminAuthPage />} />
          <Route
            path="/org-admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={['ORG_ADMIN']}>
                <OrgAdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* End User */}
          <Route path="/end-user" element={<EndUserAuthPage />} />
          <Route
            path="/end-user/check"
            element={
              <ProtectedRoute allowedRoles={['END_USER']}>
                <FeatureCheckPage />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
