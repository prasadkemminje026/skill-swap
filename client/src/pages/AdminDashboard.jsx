import { useState, useEffect } from 'react';
import axios from 'axios';
import {
    Users, BookOpen, Activity, Shield,
    ArrowUpRight, UserPlus,
    BarChart3, Settings, MoreVertical, Trash2,
    Calendar, CheckCircle2, XCircle, Clock
} from 'lucide-react';

export default function AdminDashboard() {
    const [stats, setStats] = useState(null);
    const [users, setUsers] = useState([]);
    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('users');

    useEffect(() => {
        fetchAdminData();
    }, []);

    const fetchAdminData = async () => {
        try {
            const token = localStorage.getItem('token');
            if (!token) return;

            const config = { headers: { Authorization: `Bearer ${token}` } };
            const [statsRes, usersRes, sessionsRes] = await Promise.all([
                axios.get('/api/admin/stats', config),
                axios.get('/api/admin/users', config),
                axios.get('/api/admin/sessions', config)
            ]);
            setStats(statsRes.data);
            setUsers(usersRes.data);
            setSessions(sessionsRes.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const handleUpdateRole = async (userId, newRole) => {
        try {
            const token = localStorage.getItem('token');
            await axios.put(`/api/admin/users/${userId}/role`,
                { role: newRole },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            fetchAdminData();
        } catch (err) {
            console.error(err);
        }
    };

    const handleUpdateSkillStatus = async (userId, skillName, newStatus) => {
        try {
            const token = localStorage.getItem('token');
            await axios.put(`/api/admin/users/${userId}/skills/${skillName}`,
                { status: newStatus },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            fetchAdminData();
        } catch (err) {
            console.error(err);
        }
    };

    const handleUpdateSessionStatus = async (sessionId, newStatus) => {
        try {
            const token = localStorage.getItem('token');
            await axios.put(`/api/admin/sessions/${sessionId}`,
                { status: newStatus },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            fetchAdminData();
        } catch (err) {
            console.error(err);
        }
    };

    const handleRemoveSkill = async (userId, skillName) => {
        if (!window.confirm('Are you sure you want to remove this skill listing?')) return;
        try {
            const token = localStorage.getItem('token');
            const userToUpdate = users.find(u => u._id === userId);
            const updatedSkills = userToUpdate.skillsOffered.filter(s => s.skillName !== skillName);

            await axios.put(`/api/admin/users/${userId}`,
                { skillsOffered: updatedSkills },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            fetchAdminData();
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
        </div>
    );

    return (
        <div className="container mx-auto px-6 py-12">
            <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-4xl font-extrabold mb-2">Admin <span className="gradient-text">Console</span></h1>
                    <p className="text-slate-400 font-medium text-sm">Monitor platform growth and manage community.</p>
                </div>
                <div className="flex gap-2 p-1 bg-white/5 border border-white/5 rounded-2xl">
                    <button
                        onClick={() => setActiveTab('users')}
                        className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'users' ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-white'}`}
                    >
                        Users
                    </button>
                    <button
                        onClick={() => setActiveTab('sessions')}
                        className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'sessions' ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-white'}`}
                    >
                        Sessions
                    </button>
                    <button
                        onClick={() => setActiveTab('skills')}
                        className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'skills' ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-white'}`}
                    >
                        Skills
                    </button>
                </div>
            </header>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {[
                    { label: 'Total Users', value: stats?.totalUsers, icon: <Users className="w-5 h-5" /> },
                    { label: 'Total Sessions', value: stats?.totalSessions, icon: <Activity className="w-5 h-5" /> },
                    { label: 'Total Skills', value: users.reduce((acc, u) => acc + (u.skillsOffered?.length || 0), 0), icon: <BookOpen className="w-5 h-5" /> },
                    { label: 'Transactions', value: stats?.recentTransactions?.length || 0, icon: <Shield className="w-5 h-5" /> }
                ].map((stat, i) => (
                    <div key={i} className="glass-card p-6 border-white/5 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                            {stat.icon}
                        </div>
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{stat.label}</span>
                        <div className="text-3xl font-black mt-2 text-white">{stat.value}</div>
                    </div>
                ))}
            </div>

            {activeTab === 'users' ? (
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold flex items-center gap-3">
                        <Users className="w-6 h-6 text-indigo-400" />
                        User Management
                    </h2>
                    <div className="glass-card overflow-hidden border-white/5">
                        <table className="w-full text-left">
                            <thead className="bg-white/5 border-b border-white/5 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                <tr>
                                    <th className="px-6 py-4">User</th>
                                    <th className="px-6 py-4">Credits</th>
                                    <th className="px-6 py-4">Role</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5 text-sm">
                                {users.map(u => (
                                    <tr key={u._id} className="hover:bg-white/5 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 overflow-hidden shrink-0">
                                                    <img src={u.avatar} alt="" className="w-full h-full object-cover" />
                                                </div>
                                                <div className="min-w-0">
                                                    <div className="font-bold truncate">{u.name}</div>
                                                    <div className="text-[10px] text-slate-500 truncate">{u.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 font-bold text-indigo-400">
                                            {u.credits} CR
                                        </td>
                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() => handleUpdateRole(u._id, u.role === 'admin' ? 'user' : 'admin')}
                                                className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${u.role === 'admin' ? 'bg-purple-500/10 text-purple-400' : 'bg-slate-500/10 text-slate-400'}`}
                                            >
                                                {u.role}
                                            </button>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="p-2 hover:bg-white/10 rounded-lg text-slate-400">
                                                <MoreVertical className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            ) : activeTab === 'sessions' ? (
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold flex items-center gap-3">
                        <Activity className="w-6 h-6 text-emerald-400" />
                        Session Monitoring
                    </h2>
                    <div className="grid gap-4">
                        {sessions.map(s => (
                            <div key={s._id} className="glass-card p-6 flex items-center justify-between border-white/5">
                                <div className="flex items-center gap-4">
                                    <div className="flex -space-x-3">
                                        <img src={s.requester.avatar} className="w-10 h-10 rounded-xl border-2 border-slate-900" title={`Learner: ${s.requester.name}`} />
                                        <img src={s.provider.avatar} className="w-10 h-10 rounded-xl border-2 border-slate-900" title={`Mentor: ${s.provider.name}`} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-indigo-400">{s.skill}</h4>
                                        <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                            <Calendar className="w-3 h-3" />
                                            {new Date(s.scheduledAt).toLocaleDateString()}
                                            <span>•</span>
                                            {s.cost} Credits
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <select
                                        value={s.status}
                                        onChange={(e) => handleUpdateSessionStatus(s._id, e.target.value)}
                                        className="bg-slate-900 border border-white/10 rounded-lg px-2 py-1 text-[10px] font-bold text-slate-300 focus:outline-none focus:border-indigo-500"
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="accepted">Accepted</option>
                                        <option value="completed">Completed</option>
                                        <option value="rejected">Rejected</option>
                                        <option value="cancelled">Cancelled</option>
                                    </select>
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${s.status === 'completed' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
                                        s.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' :
                                            'bg-slate-500/10 text-slate-500 border-slate-500/20'
                                        }`}>
                                        {s.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold flex items-center gap-3">
                        <BookOpen className="w-6 h-6 text-purple-400" />
                        Skill moderation
                    </h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {users.flatMap(u => (u.skillsOffered || []).map(s => ({ ...s, userId: u._id, userName: u.name }))).map((skill, idx) => (
                            <div key={idx} className="glass-card p-6 border-white/5 group relative">
                                <button
                                    onClick={() => handleRemoveSkill(skill.userId, skill.skillName)}
                                    className="absolute top-4 right-4 p-2 bg-red-500/10 text-red-500 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Mentor: {skill.userName}</div>
                                <h3 className="text-lg font-bold mb-1">{skill.skillName}</h3>
                                <p className="text-xs text-slate-500 mb-4 line-clamp-2">{skill.description || 'No description provided.'}</p>
                                <div className="flex justify-between items-center text-xs font-bold mb-4">
                                    <span className="text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded-lg">{skill.category}</span>
                                    <span className="text-emerald-400">{skill.creditsPerSession} CR</span>
                                </div>
                                <div className="flex items-center gap-2 pt-4 border-t border-white/5">
                                    {skill.status === 'pending' ? (
                                        <>
                                            <button
                                                onClick={() => handleUpdateSkillStatus(skill.userId, skill.skillName, 'approved')}
                                                className="flex-1 py-2 bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white rounded-xl text-[10px] font-black uppercase transition-all border border-emerald-500/20"
                                            >
                                                Approve
                                            </button>
                                            <button
                                                onClick={() => handleUpdateSkillStatus(skill.userId, skill.skillName, 'rejected')}
                                                className="flex-1 py-2 bg-red-600/20 hover:bg-red-600 text-red-500 hover:text-white rounded-xl text-[10px] font-black uppercase transition-all border border-red-500/20"
                                            >
                                                Reject
                                            </button>
                                        </>
                                    ) : (
                                        <div className={`w-full text-center py-2 rounded-xl text-[10px] font-black uppercase border ${skill.status === 'approved' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>
                                            {skill.status}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
