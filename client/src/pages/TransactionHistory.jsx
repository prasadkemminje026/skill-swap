import { useState, useEffect } from 'react';
import axios from 'axios';
import {
    ArrowUpCircle, ArrowDownCircle, ScrollText,
    Calendar, Coins, ArrowRight, User, ShoppingBag
} from 'lucide-react';

export default function TransactionHistory() {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTransactions();
    }, []);

    const fetchTransactions = async () => {
        try {
            const token = localStorage.getItem('token');
            if (!token) return;

            const res = await axios.get('/api/profile/transactions', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setTransactions(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    if (loading) return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
        </div>
    );

    return (
        <div className="container mx-auto px-6 py-12 max-w-4xl">
            <header className="mb-12">
                <h1 className="text-4xl font-extrabold mb-4">Transaction <span className="gradient-text">History</span></h1>
                <p className="text-slate-400 font-medium">Keep track of your earned and spent credits.</p>
            </header>

            <div className="space-y-4">
                {transactions.length === 0 ? (
                    <div className="glass-card py-20 text-center">
                        <ScrollText className="w-12 h-12 mx-auto mb-4 text-slate-700 opacity-20" />
                        <h3 className="text-xl font-bold text-slate-500">No transactions yet</h3>
                        <p className="text-slate-600 mt-2">Start teaching or learning to earn/spend credits!</p>
                    </div>
                ) : (
                    transactions.map((tx) => (
                        <div key={tx._id} className="glass-card p-6 flex items-center justify-between border-white/5 hover:border-white/10 transition-all group">
                            <div className="flex items-center gap-6">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${tx.type === 'skill_exchange' ? 'bg-indigo-500/10' : 'bg-emerald-500/10'
                                    }`}>
                                    {tx.type === 'skill_exchange' ? (
                                        <ShoppingBag className="w-6 h-6 text-indigo-400" />
                                    ) : (
                                        <Coins className="w-6 h-6 text-emerald-400" />
                                    )}
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">{tx.description}</h3>
                                    <div className="flex items-center gap-4 text-xs font-bold text-slate-500 uppercase tracking-widest">
                                        <span className="flex items-center gap-1.5">
                                            <Calendar className="w-3.5 h-3.5" />
                                            {new Date(tx.createdAt).toLocaleDateString()}
                                        </span>
                                        <span className="flex items-center gap-1.5">
                                            <User className="w-3.5 h-3.5" />
                                            {tx.sender?.name === 'System' ? 'System' : `To: ${tx.receiver?.name}`}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="text-right">
                                <div className={`text-2xl font-black flex items-center gap-2 justify-end ${tx.receiver?._id === tx.sender?._id ? 'text-white' :
                                    'text-white' // Logic depends on who the user is
                                    }`}>
                                    {tx.amount}
                                    <span className="text-xs font-bold text-slate-500">CR</span>
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-tighter opacity-40">Settled</span>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
