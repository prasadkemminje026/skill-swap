import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Register() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        skillsOffered: '',
        skillsWanted: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            return setError('Passwords do not match');
        }

        setLoading(true);
        try {
            const skillsOfferedArr = formData.skillsOffered.split(',').filter(s => s.trim()).map(s => ({ skillName: s.trim() }));
            const skillsWantedArr = formData.skillsWanted.split(',').filter(s => s.trim()).map(s => ({ skillName: s.trim() }));

            await register(formData.name, formData.email, formData.password, skillsOfferedArr, skillsWantedArr);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[90vh] flex items-center justify-center px-6 py-12">
            <div className="w-full max-w-xl grid md:grid-cols-2 glass-card overflow-hidden">
                {/* Info Side */}
                <div className="hidden md:flex flex-col justify-center p-10 bg-indigo-600 relative overflow-hidden">
                    <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="relative z-10">
                        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-8">
                            <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <h2 className="text-3xl font-black text-white mb-6">Join the Revolution of Learning.</h2>
                        <ul className="space-y-4">
                            {[
                                'Earn credits by teaching',
                                'Learn from global experts',
                                'Zero financial costs',
                                'Verified community'
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-indigo-100 font-medium">
                                    <CheckCircle2 className="w-5 h-5 text-indigo-300" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Form Side */}
                <div className="p-10">
                    <div className="mb-10 lg:hidden">
                        <h1 className="text-3xl font-black mb-2">Join <span className="gradient-text">Now</span></h1>
                    </div>

                    <h2 className="text-xl font-bold mb-8 hidden lg:block text-slate-300">Create Account</h2>

                    {error && (
                        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
                            <div className="relative group">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-indigo-400" />
                                <input
                                    id="name"
                                    type="text"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:border-indigo-500/50"
                                    placeholder="John Doe"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Email</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-indigo-400" />
                                <input
                                    id="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:border-indigo-500/50"
                                    placeholder="john@example.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Password</label>
                                <input
                                    id="password"
                                    type="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-indigo-500/50"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Confirm</label>
                                <input
                                    id="confirmPassword"
                                    type="password"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-indigo-500/50"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Skills to Teach (comma separated)</label>
                            <input
                                id="skillsOffered"
                                type="text"
                                value={formData.skillsOffered}
                                onChange={handleChange}
                                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-indigo-500/50"
                                placeholder="React, Node.js, Design..."
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Skills to Learn (comma separated)</label>
                            <input
                                id="skillsWanted"
                                type="text"
                                value={formData.skillsWanted}
                                onChange={handleChange}
                                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-indigo-500/50"
                                placeholder="Guitar, French, Yoga..."
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-primary !py-3 flex items-center justify-center gap-3 mt-6"
                        >
                            {loading ? 'Creating...' : 'Get Started'}
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </form>

                    <p className="mt-8 text-center text-sm text-slate-500 font-medium">
                        Already a member? {' '}
                        <Link to="/login" className="text-white hover:text-indigo-400 font-bold transition-colors">
                            Sign In
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
