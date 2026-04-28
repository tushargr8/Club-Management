import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AdminRoute, GuestRoute, ProtectedRoute } from '@/routes/guards';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { PageLoader } from '@/components/shared/PageLoader';

// Lazy-loaded public pages
const Home = lazy(() => import('@/pages/Home'));
const Players = lazy(() => import('@/pages/Players'));
const PlayerProfile = lazy(() => import('@/pages/PlayerProfile'));
const Matches = lazy(() => import('@/pages/Matches'));
const MatchDetail = lazy(() => import('@/pages/MatchDetail'));
const Fixtures = lazy(() => import('@/pages/Fixtures'));
const Coaches = lazy(() => import('@/pages/Coaches'));
const Login = lazy(() => import('@/pages/Login'));

// Lazy-loaded admin pages
const AdminDashboard = lazy(() => import('@/pages/admin/Dashboard'));
const ManagePlayers = lazy(() => import('@/pages/admin/ManagePlayers'));
const ManageMatches = lazy(() => import('@/pages/admin/ManageMatches'));
const ManageFixtures = lazy(() => import('@/pages/admin/ManageFixtures'));
const ManageCoaches = lazy(() => import('@/pages/admin/ManageCoaches'));

const AdminLayout = lazy(() => import('@/components/layout/AdminLayout'));

export default function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen bg-dark text-white">
      {!isAdminRoute && <Navbar />}
      <AnimatePresence mode="wait">
        <Suspense fallback={<PageLoader />}>
          <Routes location={location} key={location.pathname}>
            {/* Public */}
            <Route path="/" element={<Home />} />
            <Route path="/players" element={<Players />} />
            <Route path="/players/:id" element={<PlayerProfile />} />
            <Route path="/matches" element={<Matches />} />
            <Route path="/matches/:id" element={<MatchDetail />} />
            <Route path="/fixtures" element={<Fixtures />} />
            <Route path="/coaches" element={<Coaches />} />

            {/* Guest only */}
            <Route element={<GuestRoute />}>
              <Route path="/login" element={<Login />} />
            </Route>

            {/* Admin only */}
            <Route element={<AdminRoute />}>
              <Route element={<AdminLayout />}>
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/players" element={<ManagePlayers />} />
                <Route path="/admin/matches" element={<ManageMatches />} />
                <Route path="/admin/fixtures" element={<ManageFixtures />} />
                <Route path="/admin/coaches" element={<ManageCoaches />} />
              </Route>
            </Route>

            {/* 404 */}
            <Route path="*" element={
              <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
                <span className="font-display text-8xl text-rm-gold/20">404</span>
                <p className="text-white/60 text-xl">Page not found</p>
                <a href="/" className="btn-primary">Go Home</a>
              </div>
            } />
          </Routes>
        </Suspense>
      </AnimatePresence>
      {!isAdminRoute && <Footer />}
    </div>
  );
}
