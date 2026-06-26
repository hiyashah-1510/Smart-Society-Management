import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";
import ResetPassword from "../pages/auth/ResetPassword";

import Dashboard from "../pages/Dashboard";
import Profile from "../pages/Profile";
import Residents from "../pages/Residents";
import Visitors from "../pages/Visitors";
import Complaints from "../pages/Complaints";
import Billing from "../pages/Billing";
import Facilities from "../pages/Facilities";
import Notices from "../pages/Notices";
import Polls from "../pages/Polls";
import Vehicles from "../pages/Vehicles";
import Analytics from "../pages/Analytics";
import FamilyMembers from "../pages/FamilyMembers";
import Settings from "../pages/Settings";
import Payments from "../pages/Payments";
import Notifications from "../pages/Notifications";
import VisitorLogs from "../pages/VisitorLogs";
import DeliveryPersonnel from "../pages/DeliveryPersonnel";
import WorkProgress from "../pages/WorkProgress";

import MainLayout from "../layouts/MainLayout";

function AppRoutes() {
  const token =
    localStorage.getItem("token");

  return (
    <Routes>

      {/* Default Route */}
      <Route
        path="/"
        element={
          token ? (
            <Navigate
              to="/dashboard"
              replace
            />
          ) : (
            <Navigate
              to="/login"
              replace
            />
          )
        }
      />

      {/* Public Routes */}
      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/forgot-password"
        element={<ForgotPassword />}
      />

      <Route
        path="/reset-password"
        element={<ResetPassword />}
      />

      {/* Protected Routes */}
      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

        <Route
          path="/residents"
          element={<Residents />}
        />

        <Route
          path="/visitors"
          element={<Visitors />}
        />

        <Route
          path="/complaints"
          element={<Complaints />}
        />

        <Route
          path="/billing"
          element={<Billing />}
        />

        <Route
          path="/facilities"
          element={<Facilities />}
        />

        <Route
          path="/notices"
          element={<Notices />}
        />

        <Route
          path="/polls"
          element={<Polls />}
        />

        <Route
          path="/vehicles"
          element={<Vehicles />}
        />

        <Route
          path="/analytics"
          element={<Analytics />}
        />

        <Route
          path="/family-members"
          element={<FamilyMembers />}
        />

        <Route
          path="/settings"
          element={<Settings />}
        />

        <Route
          path="/payments"
          element={<Payments />}
        />

        <Route
          path="/notifications"
          element={<Notifications />}
        />

        <Route
          path="/visitor-logs"
          element={<VisitorLogs />}
        />

        <Route
          path="/delivery-personnel"
          element={<DeliveryPersonnel />}
        />

        <Route
          path="/work-progress"
          element={<WorkProgress />}
        />
      </Route>

      {/* Invalid Route */}
      <Route
        path="*"
        element={
          <Navigate
            to="/"
            replace
          />
        }
      />

    </Routes>
  );
}

export default AppRoutes;