import { Compass, Users, Zap, Shield, Sparkles } from 'lucide-react';

export default function About() {
    return (
        <div className="container mx-auto px-6 py-20 max-w-4xl">
            <header className="text-center mb-20 animate-fade-in">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-xs font-black uppercase tracking-widest mb-6">
                    <Sparkles className="w-4 h-4" /> Our Mission
                </div>
                <h1 className="text-5xl md:text-6xl font-black mb-6">Democratizing <span className="gradient-text">Knowledge</span></h1>
                <p className="text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto">
                    SkillSwap Hub is a credit-based skill exchange platform where your expertise is the only currency you need.
                </p>
            </header>

            <div className="grid md:grid-cols-2 gap-8 mb-20">
                <div className="glass-card p-8 border-white/5">
                    <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/20">
                        <Users className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-white">Community First</h3>
                    <p className="text-slate-400 leading-relaxed">
                        We believe everyone has something valuable to teach. Our platform connects passionate learners with dedicated mentors without the barrier of financial costs.
                    </p>
                </div>

                <div className="glass-card p-8 border-white/5">
                    <div className="w-12 h-12 bg-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-purple-500/20">
                        <Zap className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-white">Credit Powered</h3>
                    <p className="text-slate-400 leading-relaxed">
                        Earn credits by sharing your skills, and use them to unlock any other knowledge on the platform. A fair, circular economy built on expertise.
                    </p>
                </div>
            </div>

            <section className="glass-card p-12 border-white/5 relative overflow-hidden text-center">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-purple-500"></div>
                <h2 className="text-3xl font-black mb-6">Want to learn more?</h2>
                <p className="text-slate-400 mb-8 max-w-lg mx-auto">
                    Join thousands of experts who are already swapping skills and growing together in our global community.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                    <button className="btn-primary">Get Started Now</button>
                </div>
            </section>
        </div>
    );
}
