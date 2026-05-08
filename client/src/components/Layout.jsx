import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Compass, MessageSquare, Calendar, LogOut, Coins, UserCircle, Shield } from 'lucide-react';

export default function Layout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col">
            {/* Navigation */}
            <nav className="border-b border-white/5 bg-slate-950/80 backdrop-blur-xl sticky top-0 z-50">
                <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                            <Compass className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl font-bold tracking-tight">SkillSwap <span className="gradient-text">Hub</span></span>
                    </Link>

                    <div className="hidden md:flex items-center gap-8">
                        {user ? (
                            <>
                                <Link to="/dashboard" className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors">
                                    <LayoutDashboard className="w-4 h-4" />
                                    Dashboard
                                </Link>
                                <Link to="/explore" className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors">
                                    <Compass className="w-4 h-4" />
                                    Explore
                                </Link>
                                <Link to="/chat" className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors">
                                    <MessageSquare className="w-4 h-4" />
                                    Chat
                                </Link>
                                <Link to="/sessions" className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors">
                                    <Calendar className="w-4 h-4" />
                                    Sessions
                                </Link>
                                <Link to="/transactions" className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors">
                                    <Coins className="w-4 h-4" />
                                    History
                                </Link>
                                {user.role === 'admin' && (
                                    <Link to="/admin" className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors">
                                        <Shield className="w-4 h-4" />
                                        Admin
                                    </Link>
                                )}
                            </>
                        ) : null}
                    </div>

                    <div className="flex items-center gap-4">
                        {user ? (
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2 px-3 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full">
                                    <Coins className="w-4 h-4 text-indigo-400" />
                                    <span className="text-sm font-bold text-indigo-400">{user.credits || 0}</span>
                                </div>
                                <div className="h-8 w-[1px] bg-white/10 mx-2"></div>
                                <button className="flex items-center gap-2 group">
                                    <div className="w-10 h-10 rounded-full border-2 border-white/10 overflow-hidden group-hover:border-indigo-500/50 transition-colors">
                                        <img src={user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} alt="Avatar" className="w-full h-full object-cover" />
                                    </div>
                                </button>
                                <button onClick={handleLogout} className="p-2 text-slate-400 hover:text-red-400 transition-colors">
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link to="/login" className="px-4 py-2 text-sm font-semibold hover:text-white transition-colors">
                                    Sign In
                                </Link>
                                <Link to="/register" className="btn-primary !py-2 !px-5 !text-sm">
                                    Join Free
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-1">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="border-t border-white/5 py-12 bg-slate-950">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
                        <Link to="/" className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">S</div>
                            <span className="text-lg font-bold">SkillSwap Hub</span>
                        </Link>
                        <div className="flex gap-8 text-sm text-slate-500 font-medium">
                            <Link to="/explore" className="hover:text-white transition-colors">Browse Skills</Link>
                            <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
                            <Link to="/community" className="hover:text-white transition-colors">Community</Link>
                            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        </div>
                    </div>
                    <div className="pt-8 border-t border-white/5 text-center text-sm text-slate-600">
                        © 2025 SkillSwap Hub. Democratizing knowledge through community exchange.
                    </div>
                </div>
            </footer>
        </div>
    );
}

