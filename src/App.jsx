import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Profile from "./pages/freelancer/Profile";
import Reviews from "./pages/Reviews";
import Contracts from "./pages/Contracts";
import CreateContract from "./pages/CreateContract";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import ChangePassword from "./pages/ChangePassword";
import MyServices from "./pages/freelancer/MyServices";
import EditService from "./pages/freelancer/EditService";
import MyJobs from "./pages/client/MyJobs";
import EditJob from "./pages/client/EditJob";
import Milestones from "./pages/Milestones";
import PaymentHistory from "./pages/payment/PaymentHistory";
import Success from "./pages/payment/Success";
import Cancel from "./pages/payment/Cancel";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminUsers from "./pages/admin/Users";
import AdminJobs from "./pages/admin/Jobs";
import AdminServices from "./pages/admin/Services";

// Main Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Freelancer Pages
import FreelancerDashboard from "./pages/freelancer/Dashboard";
import CreateService from "./pages/freelancer/CreateService";
import Services from "./pages/freelancer/Services";

// Client Pages
import ClientDashboard from "./pages/client/Dashboard";
import CreateJob from "./pages/client/CreateJob";
import Jobs from "./pages/client/Jobs";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Freelancer Routes */}

        <Route
          path="/freelancer/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/freelancer/dashboard"
          element={
            <ProtectedRoute>
              <FreelancerDashboard />
            </ProtectedRoute>
          }
        />


        <Route
          path="/freelancer/service"
          element={<CreateService />}
        />

        {/* All Services */}
        <Route
          path="/services"
          element={<Services />}
        />

        {/* Client Routes */}
        <Route
          path="/client/dashboard"
          element={<ClientDashboard />}
        />

        <Route
          path="/client/job"
          element={<CreateJob />}
        />

        {/* All Jobs */}
        <Route
          path="/jobs"
          element={<Jobs />}
        />

        <Route
          path="/reviews"
          element={<Reviews />}
        />

        <Route
          path="/contracts"
          element={<Contracts />}
        />

        <Route
          path="/create-contract"
          element={<CreateContract />}
        />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        <Route
          path="/reset-password/:token"
          element={<ResetPassword />}
        />

        <Route
          path="/change-password"
          element={
            <ProtectedRoute>
              <ChangePassword />
            </ProtectedRoute>
          }
        />
        <Route
          path="/freelancer/my-services"
          element={
            <ProtectedRoute>
              <MyServices />
            </ProtectedRoute>
          }
        />
        <Route
          path="/freelancer/edit-service/:id"
          element={
            <ProtectedRoute>
              <EditService />
            </ProtectedRoute>
          }
        />
        <Route
          path="/client/my-jobs"
          element={
            <ProtectedRoute>
              <MyJobs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/client/edit-job/:id"
          element={
            <ProtectedRoute>
              <EditJob />
            </ProtectedRoute>
          }
        />
        <Route
          path="/contracts/:id/milestones"
          element={
            <ProtectedRoute>
              <Milestones />
            </ProtectedRoute>
          }
        />
        <Route
          path="/payments"
          element={<PaymentHistory />}
        />

        <Route
          path="/payment-success"
          element={<Success />}
        />

        <Route
          path="/payment-cancel"
          element={<Cancel />}
        />
        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />

        <Route
          path="/admin/users"
          element={<AdminUsers />}
        />
        <Route
          path="/admin/jobs"
          element={<AdminJobs />}
        />
        <Route
  path="/admin/services"
  element={<AdminServices />}
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;