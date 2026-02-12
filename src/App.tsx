import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AuthLayout } from './layouts/AuthLayout';
import { Layout } from './layouts/Layout';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Dashboard } from './pages/Dashboard';
import { Learn } from './pages/Learn';
import { Practice } from './pages/Practice';
import { Groups } from './pages/Groups';
import { Teams } from './pages/Teams';
import { Resources } from './pages/Resources';
import { Progress } from './pages/Progress';
import { Profile } from './pages/Profile';

// Protected Route Component
const ProtectedRoute = () => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

// Public Route Component (redirects to dashboard if already logged in)
const PublicRoute = () => {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicRoute />}>
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
            </Route>
            <Route path="/" element={<Navigate to="/login" replace />} />
          </Route>

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/dashboard" element={<Dashboard />} />

              {/* Feature Routes */}
              <Route path="/dashboard/learn" element={<Learn />} />
              <Route path="/dashboard/practice" element={<Practice />} />
              <Route path="/dashboard/groups" element={<Groups />} />
              <Route path="/dashboard/teams" element={<Teams />} />
              <Route path="/dashboard/progress" element={<Progress />} />
              <Route path="/dashboard/resources" element={<Resources />} />
              <Route path="/dashboard/profile" element={<Profile />} />
            </Route>
          </Route>

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
