import { Routes, Route, Navigate } from 'react-router-dom';

// Import pages (will be created)
import LoginPage from '@features/auth/pages/LoginPage';
import DashboardPage from '@features/dashboard/pages/DashboardPage';
import SchedulerDashboardPage from '@features/scheduler/pages/SchedulerDashboardPage';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected Routes */}
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/scheduler" element={<SchedulerDashboardPage />} />

        {/* Default Route */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        
        {/* 404 Route */}
        <Route path="*" element={<div className="flex items-center justify-center min-h-screen"><div className="text-xl">404 - Page Not Found</div></div>} />
      </Routes>
    </div>
  );
}

export default App;
