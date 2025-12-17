import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Lock, Mail, Loader2, AlertCircle } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { signIn } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const { error } = await signIn(email, password);

        if (error) {
            setError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
            setLoading(false);
        } else {
            navigate('/admin');
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4" dir="rtl">
            <div className="w-full max-w-md">
                {/* Logo/Header */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 mb-4">
                        <Lock size={32} className="text-cyan-400" />
                    </div>
                    <h1 className="text-2xl font-bold text-white">تسجيل الدخول</h1>
                    <p className="text-white/50 mt-2">الدخول إلى لوحة التحكم</p>
                </div>

                {/* Login Form */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-md">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="flex items-center gap-2 text-red-400 bg-red-900/20 p-3 rounded-xl text-sm">
                                <AlertCircle size={18} />
                                <span>{error}</span>
                            </div>
                        )}

                        <div>
                            <label className="block text-sm text-white/70 mb-2">البريد الإلكتروني</label>
                            <div className="relative">
                                <Mail size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="admin@example.com"
                                    className="w-full bg-black/20 border border-white/10 rounded-xl pr-12 pl-4 py-3 text-white placeholder-white/30 focus:border-cyan-500 outline-none transition-colors"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm text-white/70 mb-2">كلمة المرور</label>
                            <div className="relative">
                                <Lock size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-black/20 border border-white/10 rounded-xl pr-12 pl-4 py-3 text-white placeholder-white/30 focus:border-cyan-500 outline-none transition-colors"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-cyan-500 text-black font-bold py-4 rounded-xl hover:bg-cyan-400 transition-all active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="animate-spin" size={20} />
                                    <span>جاري الدخول...</span>
                                </>
                            ) : (
                                <span>تسجيل الدخول</span>
                            )}
                        </button>
                    </form>
                </div>

                {/* Back to site */}
                <div className="text-center mt-6">
                    <a href="/" className="text-white/50 hover:text-white transition-colors text-sm">
                        العودة للموقع الرئيسي
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Login;
