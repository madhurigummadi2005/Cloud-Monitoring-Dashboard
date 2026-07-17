import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import DashboardLayout from "./layouts/DashboardLayout";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import EC2Monitoring from "./pages/EC2Monitoring";
import StorageMonitoring from "./pages/StorageMonitoring";
import LambdaMonitoring from "./pages/LambdaMonitoring";
import CloudWatchLogs from "./pages/CloudWatchLogs";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="ec2" element={<EC2Monitoring />} />
        <Route path="storage" element={<StorageMonitoring />} />
        <Route path="lambda" element={<LambdaMonitoring />} />
        <Route path="logs" element={<CloudWatchLogs />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
