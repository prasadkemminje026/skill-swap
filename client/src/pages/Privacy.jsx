import { Shield, Lock, Eye, FileText, Sparkles } from 'lucide-react';

export default function Privacy() {
    return (
        <div className="container mx-auto px-6 py-20 max-w-4xl">
            <header className="text-center mb-20">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-xs font-black uppercase tracking-widest mb-6">
                    <Sparkles className="w-4 h-4" /> Secure Data
                </div>
                <h1 className="text-5xl md:text-6xl font-black mb-6">Your <span className="gradient-text">Privacy</span> Choice</h1>
                <p className="text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto">
                    We value your data as much as we value your expertise. Transparency is our core principle.
                </p>
            </header>

            <div className="space-y-8 mb-20">
                {[
                    {
                        title: 'Data Collection',
                        icon: <FileText className="w-6 h-6" />,
                        text: 'We only collect data necessary for skill matching and platform security, such as your profile info and session history.'
                    },
                    {
                        title: 'How We Use It',
                        icon: <Eye className="w-6 h-6" />,
                        text: 'Your information helps us connect you with the most relevant mentors and learners globally.'
                    },
                    {
                        title: 'Security First',
                        icon: <Shield className="w-6 h-6" />,
                        text: 'Industry-standard encryption protects your communications and personal details at all times.'
                    }
                ].map((item, i) => (
                    <div key={i} className="glass-card p-10 flex flex-col md:flex-row gap-8 items-start border-white/5">
                        <div className="w-14 h-14 bg-indigo-600/10 rounded-2xl flex items-center justify-center text-indigo-400 shrink-0">
                            {item.icon}
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold mb-3 text-white">{item.title}</h3>
                            <p className="text-slate-400 leading-relaxed">{item.text}</p>
                        </div>
                    </div>
                ))}
            </div>

            <p className="text-center text-slate-600 text-sm">
                Last updated: December 2025. Contact our privacy team for any questions.
            </p>
        </div>
    );
}
