import { Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from '@components/layout';
// import ProtectedRoute from '@components/common/ProtectedRoute';

// Import pages
import LoginPage from '@features/auth/pages/LoginPage';
import DashboardPage from '@features/dashboard/pages/DashboardPage';
import SchedulerDashboardPage from '@features/scheduler/pages/SchedulerDashboardPage';

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<LoginPage />} />

      {/* Protected Routes with Layout - TEMPORARILY UNPROTECTED FOR TESTING */}
      <Route element={<MainLayout />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/scheduler" element={<SchedulerDashboardPage />} />
        <Route path="/tours" element={<div>Tours Page</div>} />
        <Route path="/payments" element={<div>Payments Page</div>} />
        <Route path="/vouchers" element={<div>Vouchers Page</div>} />
        <Route path="/reports/tours" element={<div>Tour Reports Page</div>} />
        <Route path="/reports/payments" element={<div>Payment Reports Page</div>} />
        <Route path="/staff" element={<div>Staff Page</div>} />
        <Route path="/suppliers" element={<div>Suppliers Page</div>} />
        <Route path="/inbox" element={<div>Inbox Page</div>} />
        <Route path="/errors" element={<div>Error Insights Page</div>} />
      </Route>

      {/* Default Route */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      {/* 404 Route */}
      <Route path="*" element={<div className="flex items-center justify-center min-h-screen"><div className="text-xl">404 - Page Not Found</div></div>} />
    </Routes>
  );
}

export default App;
