import { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, CheckCircle2, XCircle, Clock, ChevronRight, User, BookOpen, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function SessionsPage() {
    const { user, refreshUser } = useAuth();
    const [sessions, setSessions] = useState({ incoming: [], outgoing: [] });
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('incoming');

    useEffect(() => {
        fetchSessions();
    }, []);

    const fetchSessions = async () => {
        try {
            const token = localStorage.getItem('token');
            if (!token) return;

            const res = await axios.get('/api/sessions', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setSessions(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            const token = localStorage.getItem('token');
            if (!token) return;

            await axios.put(`/api/sessions/${id}`, { status }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchSessions();
            if (status === 'completed') {
                refreshUser();
            }
        } catch (err) {
            console.error(err);
        }
    };

    const StatusBadge = ({ status }) => {
        const styles = {
            pending: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
            accepted: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
            completed: 'bg-green-500/10 text-green-500 border-green-500/20',
            rejected: 'bg-red-500/10 text-red-500 border-red-500/20',
            cancelled: 'bg-slate-500/10 text-slate-500 border-slate-500/20',
        };

        return (
            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${styles[status]}`}>
                {status}
            </span>
        );
    };

    const SessionItem = ({ session, type }) => {
        const otherUser = type === 'incoming' ? session.requester : session.provider;

        return (
            <div className="glass-card p-6 flex flex-col md:flex-row items-center justify-between gap-6 group hover:border-indigo-500/30 transition-all">
                <div className="flex items-center gap-4 flex-1">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 overflow-hidden shrink-0">
                        <img
                            src={otherUser.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${otherUser.name}`}
                            alt={otherUser.name}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <h3 className="font-bold text-lg">{otherUser.name}</h3>
                            <StatusBadge status={session.status} />
                        </div>
                        <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-sm text-slate-500">
                            <span className="flex items-center gap-1.5 font-medium text-indigo-400">
                                <BookOpen className="w-4 h-4" />
                                {session.skill}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <Calendar className="w-4 h-4" />
                                {new Date(session.scheduledAt).toLocaleDateString()}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <Clock className="w-4 h-4" />
                                {new Date(session.scheduledAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                    {type === 'incoming' && session.status === 'pending' && (
                        <>
                            <button
                                onClick={() => updateStatus(session._id, 'accepted')}
                                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-sm font-bold transition-all shadow-lg shadow-indigo-500/20 flex items-center gap-2"
                            >
                                <CheckCircle2 className="w-4 h-4" /> Accept
                            </button>
                            <button
                                onClick={() => updateStatus(session._id, 'rejected')}
                                className="px-4 py-2 bg-white/5 hover:bg-red-500/10 hover:text-red-400 rounded-xl text-sm font-bold transition-all border border-white/5"
                            >
                                <XCircle className="w-4 h-4" />
                            </button>
                        </>
                    )}

                    {session.status === 'accepted' && (
                        <button
                            onClick={() => updateStatus(session._id, 'completed')}
                            className="px-6 py-2 bg-green-600 hover:bg-green-500 text-white rounded-xl text-sm font-bold transition-all shadow-lg shadow-green-500/20 flex items-center gap-2"
                        >
                            <CheckCircle2 className="w-4 h-4" /> Complete Session
                        </button>
                    )}

                    {session.status === 'pending' && type === 'outgoing' && (
                        <span className="text-xs text-slate-500 flex items-center gap-1.5 italic">
                            <Clock className="w-3 h-3" /> Waiting for approval...
                        </span>
                    )}

                    {session.status === 'completed' && (
                        <div className="flex items-center gap-2 text-green-500 font-bold text-sm">
                            <CheckCircle2 className="w-4 h-4" /> Finished
                        </div>
                    )}
                </div>
            </div>
        );
    };

    if (loading) return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
        </div>
    );

    return (
        <div className="container mx-auto px-6 py-12 max-w-5xl">
            <header className="mb-12">
                <h1 className="text-4xl font-extrabold mb-4">My <span className="gradient-text">Sessions</span></h1>
                <p className="text-slate-400">Manage your learning journey and teaching commitments here.</p>
            </header>

            {/* Tabs */}
            <div className="flex items-center gap-2 p-1 bg-white/5 border border-white/5 rounded-2xl mb-10 w-fit">
                <button
                    onClick={() => setActiveTab('incoming')}
                    className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'incoming' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
                >
                    Incoming <span className={`px-1.5 py-0.5 rounded-md text-[10px] ${activeTab === 'incoming' ? 'bg-indigo-500' : 'bg-white/5'}`}>{sessions.incoming.length}</span>
                </button>
                <button
                    onClick={() => setActiveTab('outgoing')}
                    className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'outgoing' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
                >
                    Outgoing <span className={`px-1.5 py-0.5 rounded-md text-[10px] ${activeTab === 'outgoing' ? 'bg-indigo-500' : 'bg-white/5'}`}>{sessions.outgoing.length}</span>
                </button>
            </div>

            {/* Content */}
            <div className="space-y-4">
                {activeTab === 'incoming' ? (
                    sessions.incoming.length > 0 ? (
                        sessions.incoming.map(s => <SessionItem key={s._id} session={s} type="incoming" />)
                    ) : (
                        <div className="glass-card py-20 text-center">
                            <AlertCircle className="w-12 h-12 mx-auto mb-4 text-slate-600" />
                            <h3 className="text-xl font-bold mb-2">No incoming requests</h3>
                            <p className="text-slate-500">When someone wants to learn from you, it will appear here.</p>
                        </div>
                    )
                ) : (
                    sessions.outgoing.length > 0 ? (
                        sessions.outgoing.map(s => <SessionItem key={s._id} session={s} type="outgoing" />)
                    ) : (
                        <div className="glass-card py-20 text-center">
                            <BookOpen className="w-12 h-12 mx-auto mb-4 text-slate-600" />
                            <h3 className="text-xl font-bold mb-2">No outgoing requests</h3>
                            <p className="text-slate-500">Go to Explore to find mentors and start learning!</p>
                        </div>
                    )
                )}
            </div>
        </div>
    );
}
