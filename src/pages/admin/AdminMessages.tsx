import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import type { Database } from '../../types/database.types';
import { Trash2, Mail, Calendar, Eye, X } from 'lucide-react';

type Message = Database['public']['Tables']['messages']['Row'];

const AdminMessages = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);

    useEffect(() => {
        fetchMessages();
    }, []);

    const fetchMessages = async () => {
        try {
            const { data, error } = await supabase
                .from('messages')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            if (data) setMessages(data);
        } catch (error) {
            console.error('Error fetching messages:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('هل أنت متأكد من حذف هذه الرسالة؟')) return;

        try {
            const { error } = await supabase.from('messages').delete().eq('id', id);
            if (error) throw error;
            setSelectedMessage(null);
            fetchMessages();
        } catch (error) {
            console.error('Error deleting message:', error);
        }
    };

    const formatDate = (dateStr: string) => {
        return new Date(dateStr).toLocaleDateString('ar-IQ', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <p className="text-white/50">الرسائل الواردة من نموذج التواصل</p>
                <span className="px-3 py-1 bg-white/10 rounded-full text-sm">
                    {messages.length} رسالة
                </span>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                {loading ? (
                    <div className="p-8 text-center text-white/50">جاري التحميل...</div>
                ) : messages.length === 0 ? (
                    <div className="p-8 text-center text-white/50">لا توجد رسائل بعد</div>
                ) : (
                    <div className="divide-y divide-white/10">
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className="p-4 hover:bg-white/5 cursor-pointer transition-colors"
                                onClick={() => setSelectedMessage(message)}
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-3 mb-1">
                                            <span className="font-medium">{message.name}</span>
                                            <span className="text-white/50 text-sm flex items-center gap-1">
                                                <Mail size={14} /> {message.email}
                                            </span>
                                        </div>
                                        <p className="text-white/70 text-sm truncate">{message.message}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-white/30 text-xs flex items-center gap-1 whitespace-nowrap">
                                            <Calendar size={12} /> {formatDate(message.created_at)}
                                        </span>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); handleDelete(message.id); }}
                                            className="p-2 rounded-lg hover:bg-red-500/20 text-red-400 transition-colors"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Message Detail Modal */}
            {selectedMessage && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70">
                    <div className="bg-slate-800 border border-white/10 rounded-2xl w-full max-w-lg">
                        <div className="flex items-center justify-between p-6 border-b border-white/10">
                            <h3 className="text-xl font-bold flex items-center gap-2">
                                <Eye size={20} /> عرض الرسالة
                            </h3>
                            <button onClick={() => setSelectedMessage(null)} className="p-2 hover:bg-white/10 rounded-lg">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-6 space-y-4">
                            <div>
                                <label className="text-sm text-white/50">الاسم</label>
                                <p className="text-lg font-medium">{selectedMessage.name}</p>
                            </div>

                            <div>
                                <label className="text-sm text-white/50">البريد الإلكتروني</label>
                                <p className="text-lg">
                                    <a href={`mailto:${selectedMessage.email}`} className="text-cyan-400 hover:underline">
                                        {selectedMessage.email}
                                    </a>
                                </p>
                            </div>

                            <div>
                                <label className="text-sm text-white/50">التاريخ</label>
                                <p className="text-white/70">{formatDate(selectedMessage.created_at)}</p>
                            </div>

                            <div>
                                <label className="text-sm text-white/50">الرسالة</label>
                                <p className="mt-2 p-4 bg-black/20 rounded-xl whitespace-pre-wrap">{selectedMessage.message}</p>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <a
                                    href={`mailto:${selectedMessage.email}?subject=رد على رسالتك`}
                                    className="flex-1 bg-cyan-500 text-black font-bold px-4 py-3 rounded-xl hover:bg-cyan-400 transition-colors text-center"
                                >
                                    الرد عبر البريد
                                </a>
                                <button
                                    onClick={() => handleDelete(selectedMessage.id)}
                                    className="px-4 py-3 border border-red-500/30 text-red-400 rounded-xl hover:bg-red-500/10 transition-colors"
                                >
                                    حذف
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminMessages;
