import { Routes, Route } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout.jsx';
import CustomerLayout from './layouts/CustomerLayout.jsx';
import AdminLayout from './layouts/AdminLayout.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';
import PlaceholderPage from './components/common/PlaceholderPage.jsx';
import NotFound from './pages/NotFound/NotFound.jsx';
import Home from './pages/Home/Home.jsx';
import About from './pages/About/About.jsx';
import Vehicles from './pages/Vehicles/Vehicles.jsx';
import VehicleDetails from './pages/VehicleDetails/VehicleDetails.jsx';
import Services from './pages/Services/Services.jsx';
import ServiceDetails from './pages/ServiceDetails/ServiceDetails.jsx';
import Contact from './pages/Contact/Contact.jsx';
import FAQ from './pages/FAQ/FAQ.jsx';
import PrivacyPolicy from './pages/PrivacyPolicy/PrivacyPolicy.jsx';
import Login from './pages/Auth/Login.jsx';
import Register from './pages/Auth/Register.jsx';
import ForgotPassword from './pages/Auth/ForgotPassword.jsx';
import ResetPassword from './pages/Auth/ResetPassword.jsx';
import BookService from './pages/BookService/BookService.jsx';
import Dashboard from './pages/Account/Dashboard.jsx';
import Profile from './pages/Account/Profile.jsx';
import MyVehicles from './pages/Account/MyVehicles.jsx';
import MyBookings from './pages/Account/MyBookings.jsx';
import BookingDetails from './pages/Account/BookingDetails.jsx';
import ServiceHistory from './pages/Account/ServiceHistory.jsx';
import { publicRoutes, customerRoutes, adminRoutes, STAFF_ROLES } from './routes/routeConfig.js';

// Real pages built so far (Phases 5-6). Everything else is still a placeholder.
const realPages = {
  '/': Home,
  '/about': About,
  '/vehicles': Vehicles,
  '/vehicles/:id': VehicleDetails,
  '/services': Services,
  '/services/:id': ServiceDetails,
  '/contact': Contact,
  '/faq': FAQ,
  '/privacy-policy': PrivacyPolicy,
  '/login': Login,
  '/register': Register,
  '/forgot-password': ForgotPassword,
  '/reset-password': ResetPassword,
  '/book-service': BookService,
  '/account': Dashboard,
  '/account/profile': Profile,
  '/account/vehicles': MyVehicles,
  '/account/bookings': MyBookings,
  '/account/bookings/:id': BookingDetails,
  '/account/history': ServiceHistory,
};

function page(r) {
  const Real = realPages[r.path];
  const el = Real ? <Real /> : <PlaceholderPage title={r.title} phase={r.phase} />;
  return r.roles ? <ProtectedRoute allowedRoles={r.roles}>{el}</ProtectedRoute> : el;
}

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        {publicRoutes.map((r) => (
          <Route key={r.path} path={r.path} element={page(r)} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route
        element={
          <ProtectedRoute allowedRoles={['customer']}>
            <CustomerLayout />
          </ProtectedRoute>
        }
      >
        {customerRoutes.map((r) => (
          <Route key={r.path} path={r.path} element={page(r)} />
        ))}
      </Route>

      <Route
        element={
          <ProtectedRoute allowedRoles={STAFF_ROLES} redirectTo="/admin/login">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        {adminRoutes.map((r) => (
          <Route key={r.path} path={r.path} element={page(r)} />
        ))}
      </Route>
    </Routes>
  );
}
