import { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import { Send, User, Hash, MessageCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

let socket;

export default function Chat() {
    const { user } = useAuth();
    const [messages, setMessages] = useState([]);
    const [currentMessage, setCurrentMessage] = useState('');
    const [roomId, setRoomId] = useState('Global Community');
    const messagesEndRef = useRef(null);

    useEffect(() => {
        socket = io('http://localhost:5000');
        socket.emit('join_room', roomId);
        socket.on('receive_message', (data) => {
            setMessages((list) => [...list, data]);
        });
        return () => {
            socket.disconnect();
        };
    }, []);

    const sendMessage = async () => {
        if (currentMessage.trim() !== '') {
            const messageData = {
                room: roomId,
                author: user.name,
                avatar: user.avatar,
                message: currentMessage,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            };

            await socket.emit('send_message', messageData);
            setMessages((list) => [...list, messageData]);
            setCurrentMessage('');
        }
    };

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    return (
        <div className="glass-card overflow-hidden flex flex-col h-[600px] border-white/5 shadow-2xl animate-fade-in shadow-indigo-500/5">
            {/* Header */}
            <div className="bg-white/5 p-6 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-600/20 rounded-2xl flex items-center justify-center">
                        <MessageCircle className="w-6 h-6 text-indigo-400" />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg flex items-center gap-2">
                            {roomId}
                        </h3>
                        <div className="flex items-center gap-2 text-xs text-green-500 font-bold">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                            42 Members Online
                        </div>
                    </div>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-slate-500 text-sm font-medium">
                    <Hash className="w-4 h-4" />
                    general-discussion
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
                {messages.length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center text-slate-600">
                        <MessageCircle className="w-12 h-12 mb-4 opacity-10" />
                        <p className="text-sm font-medium">No messages yet. Be the first to say hello!</p>
                    </div>
                )}

                {messages.map((msg, index) => {
                    const isMe = msg.author === user.name;
                    return (
                        <div key={index} className={`flex items-end gap-3 ${isMe ? 'flex-row-reverse' : ''}`}>
                            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 overflow-hidden shrink-0">
                                <img
                                    src={msg.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${msg.author}`}
                                    alt={msg.author}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className={`max-w-[70%] space-y-1`}>
                                <div className={`flex items-center gap-2 mb-1 ${isMe ? 'justify-end' : ''}`}>
                                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{msg.author}</span>
                                    <span className="text-[10px] text-slate-600">{msg.time}</span>
                                </div>
                                <div className={`px-4 py-3 rounded-2xl text-sm font-medium leading-relaxed ${isMe
                                        ? 'bg-indigo-600 text-white rounded-br-none shadow-lg shadow-indigo-500/10'
                                        : 'bg-white/5 text-slate-300 border border-white/5 rounded-bl-none'
                                    }`}>
                                    {msg.message}
                                </div>
                            </div>
                        </div>
                    );
                })}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-6 bg-white/5 border-t border-white/5">
                <div className="relative group">
                    <input
                        type="text"
                        value={currentMessage}
                        placeholder="Type your message..."
                        className="w-full bg-slate-900 border border-white/10 rounded-2xl py-4 pl-6 pr-16 focus:outline-none focus:border-indigo-500/50 transition-all font-medium"
                        onChange={(event) => setCurrentMessage(event.target.value)}
                        onKeyPress={(event) => {
                            event.key === 'Enter' && sendMessage();
                        }}
                    />
                    <button
                        onClick={sendMessage}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl flex items-center justify-center transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
                    >
                        <Send className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );
}
