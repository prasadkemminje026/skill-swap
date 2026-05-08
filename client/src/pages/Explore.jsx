import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Filter, BookOpen, User, Star, MapPin, Zap, X, Calendar, Clock, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const CATEGORIES = [
    'All', 'Programming', 'Design', 'Languages', 'Marketing', 'Business', 'Music', 'Cooking', 'Fitness', 'Other'
];

export default function Explore() {
    const { user, refreshUser } = useAuth();
    const [skills, setSkills] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [maxCredits, setMaxCredits] = useState(50);

    // Booking Modal State
    const [selectedUser, setSelectedUser] = useState(null);
    const [selectedSkill, setSelectedSkill] = useState(null);
    const [bookingDate, setBookingDate] = useState('');
    const [bookingTime, setBookingTime] = useState('10:00');
    const [bookingStatus, setBookingStatus] = useState({ type: '', message: '' });

    useEffect(() => {
        fetchSkills();
    }, [selectedCategory]);

    const fetchSkills = async () => {
        setLoading(true);
        try {
            const url = `/api/match/search?q=${search}&category=${selectedCategory}&maxCredits=${maxCredits}`;
            const res = await axios.get(url);
            setSkills(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchSkills();
    };

    const handleOpenBooking = (targetUser, targetSkill) => {
        setSelectedUser(targetUser);
        setSelectedSkill(targetSkill);
        setBookingStatus({ type: '', message: '' });
    };

    const handleBookSession = async () => {
        if (!bookingDate) return setBookingStatus({ type: 'error', message: 'Please select a date' });

        try {
            const token = localStorage.getItem('token');
            if (!token) return;

            const scheduledAt = new Date(`${bookingDate}T${bookingTime}`);

            await axios.post('/api/sessions', {
                providerId: selectedUser._id,
                skill: selectedSkill.skillName,
                scheduledAt,
                note: 'I would like to learn this skill from you!'
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setBookingStatus({ type: 'success', message: 'Session requested successfully!' });
            refreshUser();
            setTimeout(() => {
                setSelectedUser(null);
            }, 2000);
        } catch (err) {
            setBookingStatus({
                type: 'error',
                message: err.response?.data?.message || 'Failed to book session'
            });
        }
    };

    return (
        <div className="min-h-screen pb-20">
            {/* Header */}
            <header className="bg-slate-900 border-b border-white/5 py-12 mb-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-indigo-600/10 blur-[100px] rounded-full"></div>
                <div className="container mx-auto px-6 relative z-10">
                    <h1 className="text-5xl font-black mb-4">Explore <span className="gradient-text">Mentors</span></h1>
                    <p className="text-slate-400 max-w-2xl font-medium leading-relaxed">
                        Discover top experts in every field. From coding to cooking, find your next mentor and level up your skills today.
                    </p>
                </div>
            </header>

            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Sidebar Filters */}
                    <aside className="w-full lg:w-72 space-y-10 shrink-0">
                        <div>
                            <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                                <Filter className="w-3.5 h-3.5" />
                                Categories
                            </h3>
                            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
                                {CATEGORIES.map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setSelectedCategory(cat)}
                                        className={`px-4 py-3 rounded-2xl text-sm font-bold transition-all text-left flex items-center justify-between group ${selectedCategory === cat
                                            ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20'
                                            : 'bg-white/5 text-slate-500 hover:bg-white/10 hover:text-white'
                                            }`}
                                    >
                                        {cat}
                                        {selectedCategory === cat && <CheckCircle2 className="w-4 h-4" />}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-8">
                                Credit Range (Max: {maxCredits})
                            </h3>
                            <input
                                type="range"
                                min="1"
                                max="50"
                                value={maxCredits}
                                onChange={(e) => setMaxCredits(e.target.value)}
                                onMouseUp={fetchSkills}
                                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                            />
                            <div className="flex justify-between mt-4 text-[10px] font-bold text-slate-600">
                                <span>1 CR</span>
                                <span>50 CR</span>
                            </div>
                        </div>

                        <div className="p-8 rounded-[2rem] bg-indigo-600 relative overflow-hidden group">
                            <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
                            <div className="relative z-10">
                                <Zap className="w-8 h-8 text-white mb-6" />
                                <h4 className="text-xl font-bold text-white mb-3">Skill Exchange</h4>
                                <p className="text-sm text-indigo-100/70 leading-relaxed mb-6">
                                    Join thousands of others. Share what you know, learn what you don't.
                                </p>
                                <button className="w-full py-3 bg-white text-indigo-600 rounded-2xl text-sm font-black transition-all hover:bg-indigo-50 shadow-lg shadow-indigo-900/20">
                                    Become a Mentor
                                </button>
                            </div>
                        </div>
                    </aside>

                    {/* Content */}
                    <div className="flex-1">
                        {/* Search Bar */}
                        <form onSubmit={handleSearch} className="relative mb-12 group">
                            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Search skills, people or categories..."
                                className="w-full bg-slate-900 border border-white/5 rounded-[2rem] py-5 pl-14 pr-6 focus:outline-none focus:border-indigo-500/50 focus:ring-8 focus:ring-indigo-500/5 transition-all font-medium text-lg placeholder:text-slate-700"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </form>

                        {/* Results */}
                        {loading ? (
                            <div className="grid md:grid-cols-2 gap-8 animate-pulse">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="h-80 bg-white/5 rounded-[2.5rem]"></div>
                                ))}
                            </div>
                        ) : (
                            <div className="grid md:grid-cols-2 gap-8">
                                {skills.length > 0 ? (
                                    skills.map(skillUser => (
                                        <div key={skillUser._id} className="glass-card !p-8 flex flex-col justify-between group h-fit border-white/5 hover:border-indigo-500/30 transition-all duration-500">
                                            <div>
                                                <div className="flex items-center gap-5 mb-8">
                                                    <div className="relative">
                                                        <img
                                                            src={skillUser.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${skillUser.name}`}
                                                            alt={skillUser.name}
                                                            className="w-16 h-16 rounded-2xl object-cover border-2 border-white/5 shadow-2xl"
                                                        />
                                                        <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-green-500 border-4 border-slate-900 rounded-full"></div>
                                                    </div>
                                                    <div>
                                                        <h3 className="font-black text-xl mb-1">{skillUser.name}</h3>
                                                        <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                                                            <div className="flex items-center gap-1 text-yellow-500">
                                                                <Star className="w-3.5 h-3.5 fill-current" />
                                                                4.9
                                                            </div>
                                                            <span>•</span>
                                                            <span className="uppercase tracking-widest">{skillUser.role}</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="space-y-4 mb-8">
                                                    {skillUser.skillsOffered.map((s, idx) => (
                                                        <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/5 group-hover:border-indigo-500/20 transition-all">
                                                            <div className="flex justify-between items-start mb-2">
                                                                <h4 className="font-bold text-indigo-400">{s.skillName}</h4>
                                                                <span className="text-xs font-black text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-lg">
                                                                    {s.creditsPerSession || 1} CR
                                                                </span>
                                                            </div>
                                                            <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                                                                {s.description || 'Professional instruction and guidance in this field.'}
                                                            </p>
                                                            <button
                                                                onClick={() => handleOpenBooking(skillUser, s)}
                                                                className="mt-4 w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 translateY-2 group-hover:translate-y-0"
                                                            >
                                                                <Zap className="w-3 h-3" /> Book Now
                                                            </button>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="pt-6 border-t border-white/5 flex items-center justify-between text-slate-500">
                                                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                                                    <Clock className="w-3 h-3" /> 24h Response
                                                </div>
                                                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                                                    <MapPin className="w-3 h-3" /> Remote
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="col-span-full py-32 text-center glass-card border-dashed">
                                        <Search className="w-16 h-16 mx-auto mb-6 text-slate-800" />
                                        <h3 className="text-2xl font-black mb-2">No results found</h3>
                                        <p className="text-slate-500 max-w-xs mx-auto">Try broadening your search criteria or checking other categories.</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Booking Modal */}
            {selectedUser && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-6 sm:p-0">
                    <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={() => setSelectedUser(null)}></div>
                    <div className="relative w-full max-w-lg glass-card !p-0 overflow-hidden animate-bounce-in shadow-[0_0_100px_rgba(79,70,229,0.2)]">
                        <div className="p-8 bg-indigo-600 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4">
                                <button onClick={() => setSelectedUser(null)} className="p-2 bg-black/20 hover:bg-black/40 rounded-xl transition-colors text-white">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                            <div className="relative z-10 flex items-center gap-4">
                                <img src={selectedUser.avatar} className="w-16 h-16 rounded-2xl border-2 border-white/20 shadow-xl" alt="" />
                                <div>
                                    <h2 className="text-2xl font-black text-white">{selectedUser.name}</h2>
                                    <p className="text-indigo-100/70 font-bold text-sm uppercase tracking-widest">Mentoring for {selectedSkill?.skillName}</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-8 space-y-6">
                            {bookingStatus.message && (
                                <div className={`p-4 rounded-2xl flex items-center gap-3 text-sm font-bold ${bookingStatus.type === 'success' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'
                                    }`}>
                                    {bookingStatus.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                                    {bookingStatus.message}
                                </div>
                            )}

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Preferred Date</label>
                                    <div className="relative group">
                                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-indigo-400" />
                                        <input
                                            type="date"
                                            className="w-full bg-slate-900 border border-white/5 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:border-indigo-500"
                                            value={bookingDate}
                                            onChange={(e) => setBookingDate(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Preferred Time</label>
                                    <div className="relative group">
                                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-indigo-400" />
                                        <input
                                            type="time"
                                            className="w-full bg-slate-900 border border-white/5 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:border-indigo-500"
                                            value={bookingTime}
                                            onChange={(e) => setBookingTime(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 bg-white/5 rounded-[2rem] border border-white/5">
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-slate-400 font-bold">Session Cost</span>
                                    <span className="text-white font-black text-xl">{selectedSkill?.creditsPerSession || 1} CR</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-500 font-medium">Your Balance</span>
                                    <span className={`font-bold ${user?.credits < (selectedSkill?.creditsPerSession || 1) ? 'text-red-500' : 'text-slate-300'}`}>
                                        {user?.credits} Credits
                                    </span>
                                </div>
                            </div>

                            <button
                                onClick={handleBookSession}
                                disabled={user?.credits < (selectedSkill?.creditsPerSession || 1) || bookingStatus.type === 'success'}
                                className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-2xl font-black transition-all shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-3"
                            >
                                Confirm Booking
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
