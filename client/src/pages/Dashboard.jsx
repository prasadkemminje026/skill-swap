import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import {
    Settings, Plus, Save, X, BookOpen, GraduationCap,
    TrendingUp, Award, Calendar, CheckCircle, Clock
} from 'lucide-react';

const CATEGORIES = [
    'Programming', 'Design', 'Languages', 'Marketing', 'Business', 'Music', 'Cooking', 'Fitness', 'Other'
];

export default function Dashboard() {
    const { user, refreshUser } = useAuth();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);

    // Form State
    const [skillsOffered, setSkillsOffered] = useState([]);
    const [skillsWanted, setSkillsWanted] = useState([]);
    const [newSkillOffered, setNewSkillOffered] = useState('');
    const [newSkillWanted, setNewSkillWanted] = useState('');
    const [newSkillDescription, setNewSkillDescription] = useState('');
    const [newSkillCredits, setNewSkillCredits] = useState(1);
    const [newSkillCategory, setNewSkillCategory] = useState('Other');

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('http://localhost:5000/api/profile/me', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setProfile(res.data);
            setSkillsOffered(res.data.skillsOffered || []);
            setSkillsWanted(res.data.skillsWanted || []);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const handleAddSkillOffered = () => {
        if (newSkillOffered.trim()) {
            setSkillsOffered([...skillsOffered, {
                skillName: newSkillOffered,
                category: newSkillCategory,
                description: newSkillDescription,
                creditsPerSession: Number(newSkillCredits),
                proficiency: 'Beginner'
            }]);
            setNewSkillOffered('');
            setNewSkillDescription('');
            setNewSkillCredits(1);
        }
    };

    const handleAddSkillWanted = () => {
        if (newSkillWanted.trim()) {
            setSkillsWanted([...skillsWanted, { skillName: newSkillWanted }]);
            setNewSkillWanted('');
        }
    };

    const handleRemoveOffered = (index) => {
        setSkillsOffered(skillsOffered.filter((_, i) => i !== index));
    };

    const handleRemoveWanted = (index) => {
        setSkillsWanted(skillsWanted.filter((_, i) => i !== index));
    };

    const handleSave = async () => {
        try {
            const token = localStorage.getItem('token');
            if (!token) return;

            await axios.put('/api/profile', {
                skillsOffered,
                skillsWanted
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setIsEditing(false);
            fetchProfile();
            refreshUser();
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
        <div className="container mx-auto px-6 py-12 max-w-6xl">
            {/* Header / Stats Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                <div className="lg:col-span-2 relative overflow-hidden glass-card p-8 flex flex-col md:flex-row items-center gap-8">
                    <div className="absolute top-0 right-0 p-4">
                        <button
                            onClick={() => setIsEditing(!isEditing)}
                            className="p-2 bg-white/5 hover:bg-white/10 rounded-xl transition-colors text-slate-400 hover:text-white"
                        >
                            {isEditing ? <X className="w-5 h-5" /> : <Settings className="w-5 h-5" />}
                        </button>
                    </div>

                    <div className="relative">
                        <div className="w-32 h-32 rounded-3xl border-4 border-indigo-500/20 overflow-hidden shadow-2xl">
                            <img src={profile?.avatar} alt="Avatar" className="w-full h-full object-cover" />
                        </div>
                        <div className="absolute -bottom-2 -right-2 bg-indigo-600 p-2 rounded-xl shadow-lg border-2 border-slate-900">
                            <Award className="w-4 h-4 text-white" />
                        </div>
                    </div>

                    <div className="flex-1 text-center md:text-left">
                        <h1 className="text-3xl font-extrabold mb-2">{profile?.name}</h1>
                        <p className="text-slate-400 mb-6 max-w-md">{profile?.bio}</p>

                        <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                            <div className="flex items-center gap-2 px-3 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-sm font-bold">
                                <TrendingUp className="w-4 h-4" />
                                Expert Level
                            </div>
                            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-sm font-bold">
                                <CheckCircle className="w-4 h-4" />
                                Verified Teacher
                            </div>
                        </div>
                    </div>
                </div>

                <div className="glass-card p-8 bg-indigo-600 relative overflow-hidden group">
                    <div className="absolute top-[-20%] right-[-20%] w-64 h-64 bg-white/10 rounded-full blur-3xl transition-transform group-hover:scale-110"></div>
                    <div className="relative z-10 flex flex-col justify-between h-full">
                        <div>
                            <span className="text-indigo-100/60 font-medium uppercase tracking-widest text-xs">Total Balance</span>
                            <div className="text-5xl font-black text-white mt-2 flex items-center gap-3">
                                {profile?.credits}
                                <span className="text-xl font-medium text-indigo-200">Credits</span>
                            </div>
                        </div>
                        <button className="mt-8 w-full py-3 bg-white text-indigo-600 rounded-xl font-bold hover:bg-indigo-50 transition-all shadow-lg shadow-indigo-900/20">
                            Earn More Credits
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Teaching Section */}
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-bold flex items-center gap-3">
                            <GraduationCap className="w-6 h-6 text-indigo-400" />
                            Skills I Teach
                        </h2>
                        {isEditing && (
                            <span className="text-xs text-indigo-400 animate-pulse">Editing Mode</span>
                        )}
                    </div>

                    <div className="glass-card p-6 space-y-4">
                        {isEditing && (
                            <div className="space-y-4 mb-6 p-6 bg-white/5 rounded-[2rem] border border-white/5">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Skill Name</label>
                                        <input
                                            type="text"
                                            placeholder="e.g. React Development"
                                            className="w-full bg-slate-900 border border-white/5 rounded-xl py-3 px-4 focus:outline-none focus:border-indigo-500 text-sm"
                                            value={newSkillOffered}
                                            onChange={(e) => setNewSkillOffered(e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Category</label>
                                        <select
                                            className="w-full bg-slate-900 border border-white/5 rounded-xl py-3 px-4 focus:outline-none focus:border-indigo-500 text-sm"
                                            value={newSkillCategory}
                                            onChange={(e) => setNewSkillCategory(e.target.value)}
                                        >
                                            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                        </select>
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Description</label>
                                    <textarea
                                        placeholder="What will you teach? Be specific..."
                                        className="w-full bg-slate-900 border border-white/5 rounded-xl py-3 px-4 focus:outline-none focus:border-indigo-500 text-sm h-24 resize-none"
                                        value={newSkillDescription}
                                        onChange={(e) => setNewSkillDescription(e.target.value)}
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Credits / Session</label>
                                        <input
                                            type="number"
                                            min="1"
                                            max="50"
                                            className="w-full bg-slate-900 border border-white/5 rounded-xl py-3 px-4 focus:outline-none focus:border-indigo-500 text-sm"
                                            value={newSkillCredits}
                                            onChange={(e) => setNewSkillCredits(e.target.value)}
                                        />
                                    </div>
                                    <button
                                        onClick={handleAddSkillOffered}
                                        className="self-end py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20"
                                    >
                                        <Plus className="w-4 h-4" /> Add
                                    </button>
                                </div>
                            </div>
                        )}

                        <div className="grid gap-4">
                            {skillsOffered.length === 0 && (
                                <div className="text-center py-12 text-slate-500">
                                    <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-10" />
                                    <p className="font-medium">You haven't listed any skills to teach yet.</p>
                                </div>
                            )}
                            {skillsOffered.map((skill, index) => (
                                <div key={index} className="p-5 bg-white/5 rounded-3xl border border-white/5 group hover:border-indigo-500/30 transition-all">
                                    <div className="flex items-start justify-between mb-3">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-indigo-600/10 rounded-2xl flex items-center justify-center text-indigo-400 font-black text-xl">
                                                {skill.skillName.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-lg">{skill.skillName}</h4>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{skill.category}</span>
                                                    <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
                                                    <span className="text-xs font-bold text-emerald-400">{skill.creditsPerSession || 1} CR / Session</span>
                                                </div>
                                            </div>
                                        </div>
                                        {isEditing && (
                                            <button onClick={() => handleRemoveOffered(index)} className="p-2 hover:bg-red-500/10 text-slate-600 hover:text-red-400 rounded-xl transition-colors">
                                                <X className="w-4 h-4" />
                                            </button>
                                        )}
                                    </div>
                                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                                        {skill.description || 'No description provided.'}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Learning Section */}
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-bold flex items-center gap-3">
                            <BookOpen className="w-6 h-6 text-pink-400" />
                            Learning Goals
                        </h2>
                    </div>

                    <div className="glass-card p-6 space-y-4">
                        {isEditing && (
                            <div className="flex gap-3 mb-6">
                                <input
                                    type="text"
                                    placeholder="What do you want to learn?"
                                    className="flex-1 bg-slate-800 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-pink-500 text-sm"
                                    value={newSkillWanted}
                                    onChange={(e) => setNewSkillWanted(e.target.value)}
                                />
                                <button
                                    onClick={handleAddSkillWanted}
                                    className="px-6 bg-pink-600 hover:bg-pink-500 rounded-xl font-bold transition-all shadow-lg shadow-pink-500/20"
                                >
                                    <Plus className="w-5 h-5" />
                                </button>
                            </div>
                        )}

                        <div className="grid gap-3">
                            {skillsWanted.length === 0 && (
                                <div className="text-center py-8 text-slate-500">
                                    <Clock className="w-10 h-10 mx-auto mb-3 opacity-20" />
                                    <p>Add some skills you'd like to acquire.</p>
                                </div>
                            )}
                            {skillsWanted.map((skill, index) => (
                                <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-pink-500/30 transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-pink-500/10 rounded-xl flex items-center justify-center text-pink-400 font-bold">
                                            ?
                                        </div>
                                        <h4 className="font-bold">{skill.skillName}</h4>
                                    </div>
                                    {isEditing && (
                                        <button onClick={() => handleRemoveWanted(index)} className="p-2 hover:bg-red-500/10 text-slate-500 hover:text-red-400 rounded-lg transition-colors">
                                            <X className="w-4 h-4" />
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* FAB - Save Changes */}
            {isEditing && (
                <div className="fixed bottom-8 right-8 animate-bounce-in">
                    <button
                        onClick={handleSave}
                        className="flex items-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold shadow-2xl shadow-indigo-500/40"
                    >
                        <Save className="w-5 h-5" /> Save Profile
                    </button>
                </div>
            )}
        </div>
    );
}
