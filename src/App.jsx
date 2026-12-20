import React from 'react';
import { BrowserRouter, Navigate, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { loadSite } from './services/siteContent';
import SiteRoutes from './SiteRoutes';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminEnquiriesPage from './pages/AdminEnquiriesPage';
import AdminDestinationsPage from './pages/AdminDestinationsPage';

const PreviewApp = React.lazy(() => import('./preview/PreviewApp'));

export function App() {
  React.useEffect(() => {
    loadSite();
  }, []);

  if (import.meta.env.VITE_ADMIN_ORIGIN && window.location.pathname === '/preview') {
    return <React.Suspense fallback={null}><PreviewApp /></React.Suspense>;
  }
  return (
    <AuthProvider>
      <BrowserRouter>
        <SiteRoutes>
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route path="enquiries" element={<AdminEnquiriesPage />} />
            <Route path="content" element={<AdminDestinationsPage />} />
          </Route>
        </SiteRoutes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
