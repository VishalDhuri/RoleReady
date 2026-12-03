import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useApp } from './context/AppContext.jsx';
import Sidebar from './components/Sidebar.jsx';
import Home from './pages/Home.jsx';
import ExploreRoles from './pages/ExploreRoles.jsx';
import RoleDetails from './pages/RoleDetails.jsx';
import Payment from './pages/Payment.jsx';
import MyPurchases from './pages/MyPurchases.jsx';
import Practice from './pages/Practice.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';

function Toast() {
  const { toastMsg } = useApp();
  return <div id="toast" role="status" className={toastMsg ? 'on' : ''}>{toastMsg}</div>;
}

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <>
      <Sidebar />
      <main id="app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<ExploreRoles />} />
          <Route path="/role/:id" element={<RoleDetails />} />
          <Route path="/pay/:id/:set" element={<Payment />} />
          <Route path="/library" element={<MyPurchases />} />
          <Route path="/practice/:orderId" element={<Practice />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Toast />
    </>
  );
}
