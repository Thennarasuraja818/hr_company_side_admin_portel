import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import AdminLayout from './components/layout/AdminLayout';

// Pages
import LoginPage from './pages/auth/LoginPage';
import DashboardPage from './pages/dashboard/DashboardPage';
import JobsPage from './pages/jobs/JobsPage';
import PostJobPage from './pages/jobs/PostJobPage';
import EditJobPage from './pages/jobs/EditJobPage';
import ApplicantsPage from './pages/applicants/ApplicantsPage';
import ApplicantDetailPage from './pages/applicants/ApplicantDetailPage';
import EmployeesPage from './pages/employees/EmployeesPage';
import CreateEmployeePage from './pages/employees/CreateEmployeePage';
import TeamPage from './pages/team/TeamPage';
import AddTeamPage from './pages/team/AddTeamPage';
import ProfilePage from './pages/profile/ProfilePage';
import BillingPage from './pages/billing/BillingPage';
import BillingHistory from './pages/billing/BillingHistory';
import ChangePlanPage from './pages/billing/ChangePlanPage';


// Route protector for admin-only pages
const RoleGuard = ({ module, children }) => {
  const { hasPermission } = useAuth();
  if (!hasPermission(module)) {
    return <Navigate to="/" replace />;
  }
  return children;
};

const App = () => {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <Routes>
            {/* Public route */}
            <Route path="/login" element={<LoginPage />} />

            {/* Protected routes wrapped in Layout */}
            <Route element={<AdminLayout />}>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/jobs" element={<JobsPage />} />
              <Route path="/jobs/post" element={<PostJobPage />} />
              <Route path="/jobs/edit/:id" element={<EditJobPage />} />
              
              <Route path="/applicants" element={<ApplicantsPage />} />
              <Route path="/applicants/:id" element={<ApplicantDetailPage />} />

              {/* Admin Only Modules */}
              <Route path="/employees" element={
                <RoleGuard module="employees">
                  <EmployeesPage />
                </RoleGuard>
              } />
              <Route path="/employees/create" element={
                <RoleGuard module="employees">
                  <CreateEmployeePage />
                </RoleGuard>
              } />

              <Route path="/team" element={
                <RoleGuard module="team">
                  <TeamPage />
                </RoleGuard>
              } />
              <Route path="/team/add" element={
                <RoleGuard module="team">
                  <AddTeamPage />
                </RoleGuard>
              } />

              <Route path="/profile" element={
                <RoleGuard module="profile">
                  <ProfilePage />
                </RoleGuard>
              } />

              <Route path="/billing" element={
                <RoleGuard module="billing">
                  <BillingPage />
                </RoleGuard>
              } />
              <Route path="/billing/history" element={
                <RoleGuard module="billing">
                  <BillingHistory />
                </RoleGuard>
              } />
              <Route path="/billing/change" element={
                <RoleGuard module="billing">
                  <ChangePlanPage />
                </RoleGuard>
              } />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
};

export default App;
