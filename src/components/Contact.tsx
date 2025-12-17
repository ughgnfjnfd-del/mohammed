import { useState, useEffect } from 'react';
import SectionWrapper from './SectionWrapper';
import { Mail, MapPin, Phone, Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface SiteSettings {
    contact_email: string;
    contact_phone: string;
    contact_location: string;
}

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [settings, setSettings] = useState<SiteSettings>({
        contact_email: 'hello@example.com',
        contact_phone: '+964 770 123 4567',
        contact_location: 'Baghdad, Iraq'
    });

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const { data, error } = await (supabase
                    .from('site_settings') as any)
                    .select('contact_email, contact_phone, contact_location')
                    .single();

                if (!error && data) {
                    setSettings({
                        contact_email: data.contact_email || settings.contact_email,
                        contact_phone: data.contact_phone || settings.contact_phone,
                        contact_location: data.contact_location || settings.contact_location
                    });
                }
            } catch (error) {
                console.error('Error fetching settings:', error);
            }
        };

        fetchSettings();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.message) return;

        setLoading(true);
        setStatus('idle');

        try {
            const { error } = await supabase
                .from('messages')
                .insert(formData as any);

            if (error) throw error;
            setStatus('success');
            setFormData({ name: '', email: '', message: '' });
        } catch (error) {
            console.error('Error submitting form:', error);
            setStatus('error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SectionWrapper id="contact">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12" dir="rtl">
                {/* Info */}
                <div className="flex flex-col gap-8 text-right">
                    <div>
                        <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">لنعمل معاً</h2>
                        <p className="text-white/60 text-lg">
                            هل لديك فكرة مشروع؟ دعنا نناقش كيف يمكنني مساعدتك في تحويلها إلى واقع رقمي مبهر.
                        </p>
                    </div>

                    <div className="flex flex-col gap-6">
                        <a href={`mailto:${settings.contact_email}`} className="flex items-center gap-4 text-white/80 hover:text-cyan-300 transition-colors group">
                            <div className="p-3 rounded-full bg-white/5 border border-white/10 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/50 transition-colors">
                                <Mail size={24} />
                            </div>
                            <span className="text-xl">{settings.contact_email}</span>
                        </a>
                        <div className="flex items-center gap-4 text-white/80">
                            <div className="p-3 rounded-full bg-white/5 border border-white/10">
                                <Phone size={24} />
                            </div>
                            <span className="text-xl">{settings.contact_phone}</span>
                        </div>
                        <div className="flex items-center gap-4 text-white/80">
                            <div className="p-3 rounded-full bg-white/5 border border-white/10">
                                <MapPin size={24} />
                            </div>
                            <span className="text-xl">{settings.contact_location}</span>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-pink-500" />

                    <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-right">
                        <div className="flex flex-col gap-2">
                            <label className="text-white/70 text-sm font-medium">الاسم الكامل</label>
                            <input
                                type="text"
                                placeholder="اسمك الكريم"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-cyan-500 transition-colors text-right"
                                required
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-white/70 text-sm font-medium">البريد الالكتروني</label>
                            <input
                                type="email"
                                placeholder="example@domain.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-cyan-500 transition-colors text-right"
                                required
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-white/70 text-sm font-medium">الرسالة</label>
                            <textarea
                                rows={4}
                                placeholder="كيف يمكنني مساعدتك؟"
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                className="bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-cyan-500 transition-colors resize-none text-right"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="mt-4 bg-cyan-500 text-black font-bold py-4 rounded-xl hover:bg-cyan-400 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="animate-spin" size={18} />
                                    <span>جاري الإرسال...</span>
                                </>
                            ) : (
                                <>
                                    <span>إرسال الرسالة</span>
                                    <Send size={18} />
                                </>
                            )}
                        </button>

                        {status === 'success' && (
                            <div className="flex items-center gap-2 text-green-400 bg-green-900/20 p-3 rounded-lg mt-2">
                                <CheckCircle size={18} />
                                <span>تم استلام رسالتك بنجاح! شكراً لتواصلك.</span>
                            </div>
                        )}
                        {status === 'error' && (
                            <div className="flex items-center gap-2 text-red-400 bg-red-900/20 p-3 rounded-lg mt-2">
                                <AlertCircle size={18} />
                                <span>حدث خطأ أثناء الإرسال. يرجى المحاولة مرة أخرى.</span>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default Contact;
