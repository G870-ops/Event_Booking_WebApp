import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import BackgroundLayer from './components/BackgroundLayer';
import FloatingThemeButton from './components/FloatingThemeButton';
import MobileBottomNav from './components/MobileBottomNav';
import ErrorBoundary from './components/ErrorBoundary';

const InviteDetail = lazy(() => import('./pages/InviteDetail'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const UserDashboard = lazy(() => import('./pages/UserDashboard'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const PaymentSuccess = lazy(() => import('./pages/PaymentSuccess'));
const PaymentFailed = lazy(() => import('./pages/PaymentFailed'));
const EventHub = lazy(() => import('./pages/EventHub'));
const CheckInStation = lazy(() => import('./pages/CheckInStation'));
const AnalyticsDashboard = lazy(() => import('./pages/AnalyticsDashboard'));
const ThemeCustomizerModal = lazy(() => import('./components/ThemeCustomizerModal'));

const PageLoader = () => (
    <div className="min-h-[60vh] flex items-center justify-center text-indigo-400 text-xs font-bold tracking-widest uppercase">
        Loading INVITOR...
    </div>
);

function App() {
    return (
        <Router>
            <div className="min-h-screen flex flex-col relative text-white bg-transparent">
                {/* Dynamic Global Background (Video / Image / Gradient) */}
                <BackgroundLayer />

                {/* Navigation Bar */}
                <Navbar />

                {/* Main Content Area */}
                <main className="flex-grow relative z-10 pb-20 md:pb-0">
                    <ErrorBoundary>
                        <Suspense fallback={<PageLoader />}>
                            <Routes>
                                <Route path="/" element={<Home />} />
                                <Route path="/invites/:id" element={<InviteDetail />} />
                                <Route path="/login" element={<Login />} />
                                <Route path="/register" element={<Register />} />
                                <Route path="/dashboard" element={<UserDashboard />} />
                                <Route path="/admin" element={<AdminDashboard />} />
                                <Route path="/events/:id/hub" element={<EventHub />} />
                                <Route path="/admin/checkin" element={<CheckInStation />} />
                                <Route path="/admin/analytics" element={<AnalyticsDashboard />} />
                                <Route path="/payment-success" element={<PaymentSuccess />} />
                                <Route path="/payment-failed" element={<PaymentFailed />} />
                                <Route path="*" element={<h1 className="text-3xl font-bold text-center mt-20 text-white">404 - Page Not Found</h1>} />
                            </Routes>
                        </Suspense>
                    </ErrorBoundary>
                </main>

                {/* Mobile App Bottom Navigation Bar */}
                <MobileBottomNav />

                {/* Floating Theme / Video BG Launcher Button */}
                <FloatingThemeButton />

                {/* Full Live Theme & Video Background Customizer Modal */}
                <Suspense fallback={null}>
                    <ThemeCustomizerModal />
                </Suspense>
            </div>
        </Router>
    );
}

export default App;