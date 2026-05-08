import Chat from '../components/Chat';

export default function ChatPage() {
    return (
        <div className="container mx-auto max-w-5xl px-6 py-12">
            <div className="mb-10">
                <h1 className="text-4xl font-extrabold mb-4">Community <span className="gradient-text">Chat</span></h1>
                <p className="text-slate-400">Connect with fellow learners and mentors in real-time.</p>
            </div>
            <Chat />
        </div>
    );
}
