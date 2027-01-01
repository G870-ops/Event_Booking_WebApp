import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ThemeContext } from '../context/ThemeContext';
import { FaCompass, FaTicketAlt, FaCog, FaPalette, FaUserCircle, FaSignInAlt } from 'react-icons/fa';

const MobileBottomNav = () => {
    const { user } = useContext(AuthContext);
    const { setIsCustomizerOpen } = useContext(ThemeContext);
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <nav
            className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-slate-950/95 backdrop-blur-lg border-t border-slate-800/80 px-2 py-1.5 shadow-2xl shadow-black/60"
            aria-label="Mobile App Navigation"
        >
            <div className="grid grid-cols-4 gap-1 max-w-md mx-auto">
                <Link
                    to="/"
                    className={`flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-bold transition ${
                        isActive('/') ? 'text-indigo-400 bg-indigo-950/40' : 'text-slate-400 hover:text-white'
                    }`}
                >
                    <FaCompass size={16} className="mb-0.5" />
                    <span>Explore</span>
                </Link>

                <Link
                    to={user ? (user.role === 'admin' ? '/admin' : '/dashboard') : '/login'}
                    className={`flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-bold transition ${
                        isActive('/dashboard') || isActive('/admin') ? 'text-indigo-400 bg-indigo-950/40' : 'text-slate-400 hover:text-white'
                    }`}
                >
                    {user?.role === 'admin' ? <FaCog size={16} className="mb-0.5" /> : <FaTicketAlt size={16} className="mb-0.5" />}
                    <span>{user?.role === 'admin' ? 'Admin' : 'Passes'}</span>
                </Link>

                <button
                    type="button"
                    onClick={() => setIsCustomizerOpen(true)}
                    className="flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-bold text-slate-400 hover:text-indigo-300 transition cursor-pointer"
                >
                    <FaPalette size={16} className="mb-0.5 text-indigo-400" />
                    <span>Themes</span>
                </button>

                {user ? (
                    <Link
                        to={user.role === 'admin' ? '/admin/analytics' : '/dashboard'}
                        className={`flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-bold transition ${
                            isActive('/admin/analytics') ? 'text-indigo-400 bg-indigo-950/40' : 'text-slate-400 hover:text-white'
                        }`}
                    >
                        <FaUserCircle size={16} className="mb-0.5" />
                        <span className="truncate max-w-[64px]">{user.role === 'admin' ? 'Analytics' : user.name?.split(' ')[0] || 'Account'}</span>
                    </Link>
                ) : (
                    <Link
                        to="/login"
                        className={`flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-bold transition ${
                            isActive('/login') ? 'text-indigo-400 bg-indigo-950/40' : 'text-slate-400 hover:text-white'
                        }`}
                    >
                        <FaSignInAlt size={16} className="mb-0.5" />
                        <span>Sign In</span>
                    </Link>
                )}
            </div>
        </nav>
    );
};

export default MobileBottomNav;
