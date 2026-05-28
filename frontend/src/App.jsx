import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './contexts/AuthContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Layout & Auth
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Landing from './pages/Landing';
import Profile from './pages/Profile';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';
import MembersList from './pages/admin/MembersList';
import MembershipPlans from './pages/admin/MembershipPlans';
import PaymentsList from './pages/admin/PaymentsList';
import AdminSettings from './pages/admin/AdminSettings';
import StaffManagement from './pages/admin/StaffManagement';

// Staff Pages
import StaffDashboard from './pages/StaffDashboard';
import MemberLookup from './pages/staff/MemberLookup';

// Customer Pages
import CustomerDashboard from './pages/CustomerDashboard';
import MyMembership from './pages/customer/MyMembership';
import RenewMembership from './pages/customer/RenewMembership';
import Checkout from './pages/customer/Checkout';

// Pages are imported above

const ProtectedRoute = ({ children, allowedRoles }) => {
    const { user, loading } = React.useContext(AuthContext);

    if (loading) return <div className="h-screen bg-[#080810] flex items-center justify-center"><div className="w-10 h-10 border-4 border-[#00d4ff] border-t-transparent rounded-full animate-spin"></div></div>;
    
    if (!user) return <Navigate to="/login" replace />;

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        const redirectPath = user.role === 'admin' ? '/admin' : user.role === 'staff' ? '/staff' : '/customer';
        return <Navigate to={redirectPath} replace />;
    }

    return children;
};

function App() {
  const { user, loading } = React.useContext(AuthContext);

  if (loading) return <div className="h-screen bg-[#080810] flex items-center justify-center"><div className="w-10 h-10 border-4 border-[#00d4ff] border-t-transparent rounded-full animate-spin"></div></div>;

  return (
    <>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={user ? <Navigate to={user.role === 'admin' ? '/admin' : user.role === 'staff' ? '/staff' : '/customer'} replace /> : <Landing />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                
                <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
                    {/* Common Routes */}
                    <Route path="profile" element={<Profile />} />
                    
                    {/* Admin Routes */}
                    <Route path="admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
                    <Route path="admin/members" element={<ProtectedRoute allowedRoles={['admin']}><MembersList /></ProtectedRoute>} />
                    <Route path="admin/staff" element={<ProtectedRoute allowedRoles={['admin']}><StaffManagement /></ProtectedRoute>} />
                    <Route path="admin/plans" element={<ProtectedRoute allowedRoles={['admin']}><MembershipPlans /></ProtectedRoute>} />
                    <Route path="admin/payments" element={<ProtectedRoute allowedRoles={['admin']}><PaymentsList /></ProtectedRoute>} />
                    <Route path="admin/settings" element={<ProtectedRoute allowedRoles={['admin']}><AdminSettings /></ProtectedRoute>} />
                    
                    {/* Staff Routes */}
                    <Route path="staff" element={<ProtectedRoute allowedRoles={['admin', 'staff']}><StaffDashboard /></ProtectedRoute>} />
                    <Route path="staff/lookup" element={<ProtectedRoute allowedRoles={['admin', 'staff']}><MemberLookup /></ProtectedRoute>} />
                    
                    {/* Customer Routes */}
                    <Route path="customer" element={<ProtectedRoute allowedRoles={['admin', 'staff', 'customer']}><CustomerDashboard /></ProtectedRoute>} />
                    <Route path="customer/membership" element={<ProtectedRoute allowedRoles={['admin', 'staff', 'customer']}><MyMembership /></ProtectedRoute>} />
                    <Route path="customer/renew" element={<ProtectedRoute allowedRoles={['admin', 'staff', 'customer']}><RenewMembership /></ProtectedRoute>} />
                    <Route path="customer/checkout" element={<ProtectedRoute allowedRoles={['customer']}><Checkout /></ProtectedRoute>} />
                </Route>
            </Routes>
        </BrowserRouter>
        <ToastContainer theme="dark" toastClassName="glass-panel" />
    </>
  );
}

export default App;
