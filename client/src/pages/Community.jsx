import { Users, MessageCircle, Heart, Share2, Sparkles } from 'lucide-react';

export default function Community() {
    return (
        <div className="container mx-auto px-6 py-20 max-w-4xl">
            <header className="text-center mb-20">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-pink-500/10 border border-pink-500/20 rounded-full text-pink-400 text-xs font-black uppercase tracking-widest mb-6">
                    <Sparkles className="w-4 h-4" /> Global Network
                </div>
                <h1 className="text-5xl md:text-6xl font-black mb-6">Building <span className="gradient-text">Together</span></h1>
                <p className="text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto">
                    SkillSwap is more than just a platform—it's a movement of curious minds sharing their passions.
                </p>
            </header>

            <div className="grid md:grid-cols-3 gap-6 mb-20">
                {[
                    { title: 'Learn Together', icon: <Users />, color: 'indigo' },
                    { title: 'Share Feedback', icon: <MessageCircle />, color: 'emerald' },
                    { title: 'Grow Expertly', icon: <Heart />, color: 'pink' }
                ].map((item, i) => (
                    <div key={i} className="glass-card p-6 text-center border-white/5">
                        <div className={`w-12 h-12 bg-${item.color}-600/20 rounded-2xl flex items-center justify-center mb-4 mx-auto text-${item.color}-400`}>
                            {item.icon}
                        </div>
                        <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                        <p className="text-sm text-slate-500 leading-relaxed">Connecting mentors and learners across borders.</p>
                    </div>
                ))}
            </div>

            <section className="bg-white/5 border border-white/5 rounded-[3rem] p-12 text-center">
                <Share2 className="w-12 h-12 text-indigo-400 mx-auto mb-6" />
                <h2 className="text-3xl font-black mb-4">Community Guidelines</h2>
                <div className="max-w-2xl mx-auto text-left space-y-6 text-slate-400">
                    <div className="flex gap-4">
                        <div className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0 font-bold text-xs">1</div>
                        <p><strong className="text-white">Mutual Respect:</strong> Every skill has value. Treat every interaction with kindness and professionalism.</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0 font-bold text-xs">2</div>
                        <p><strong className="text-white">Active Participation:</strong> Be present in your sessions and honor your commitments to fellow swappers.</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0 font-bold text-xs">3</div>
                        <p><strong className="text-white">Safe Environment:</strong> Report any inappropriate behavior to help keep our community secure and welcoming.</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
