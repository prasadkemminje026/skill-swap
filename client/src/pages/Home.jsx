import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, BookOpen, Users, Cpu, ShieldCheck, Zap } from 'lucide-react';

const Home = () => {
    return (
        <div className="relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
            <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

            {/* Hero Section */}
            <section className="relative pt-20 pb-16 md:pt-32 md:pb-24">
                <div className="container mx-auto px-6 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 animate-fade-in">
                        <Sparkles className="w-4 h-4 text-indigo-400" />
                        <span className="text-sm font-medium text-slate-300">The Future of Skill Exchange</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-extrabold mb-8 leading-tight tracking-tight">
                        Master Any Skill, <br />
                        <span className="gradient-text">No Money Required.</span>
                    </h1>

                    <p className="text-xl text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed">
                        Join a global community of lifelong learners and mentors.
                        Earn credits by sharing your expertise and spend them to unlock
                        new horizons. SkillSwap Hub is where knowledge becomes currency.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                        <Link to="/register" className="btn-primary flex items-center gap-2">
                            <Zap className="w-5 h-5 fill-current" />
                            Start Swapping Now
                        </Link>
                        <Link to="/explore" className="btn-secondary flex items-center gap-2">
                            <BookOpen className="w-5 h-5" />
                            Explore Skills
                        </Link>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto pt-12 border-t border-white/10">
                        <div>
                            <div className="text-3xl font-bold gradient-text">10k+</div>
                            <div className="text-slate-500 text-sm">Active Users</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold gradient-text">500+</div>
                            <div className="text-slate-500 text-sm">Skills Listed</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold gradient-text">25k+</div>
                            <div className="text-slate-500 text-sm">Swaps Completed</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold gradient-text">4.9/5</div>
                            <div className="text-slate-500 text-sm">Community Rating</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 relative z-10">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-20">
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">Why SkillSwap Hub?</h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">
                            Experience a revolutionary way to learn that's inclusive, sustainable, and community-driven.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <Cpu className="w-8 h-8 text-indigo-400" />,
                                title: "Smart Matching",
                                desc: "Our algorithm connects you with mentors who possess exactly what you're looking for."
                            },
                            {
                                icon: <ShieldCheck className="w-8 h-8 text-purple-400" />,
                                title: "Verified Trust",
                                desc: "Rate and review ogni sessione per garantire un ambiente di apprendimento di alta qualità."
                            },
                            {
                                icon: <Users className="w-8 h-8 text-pink-400" />,
                                title: "Vibrant Community",
                                desc: "Join thousands of experts and enthusiasts sharing knowledge every single day."
                            }
                        ].map((feature, idx) => (
                            <div key={idx} className="glass-card p-8 glass-card-hover group">
                                <div className="mb-6 p-4 bg-white/5 rounded-2xl w-fit group-hover:scale-110 transition-transform">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                                <p className="text-slate-400 leading-relaxed">
                                    {feature.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
