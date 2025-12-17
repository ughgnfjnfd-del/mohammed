import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import type { Database } from '../../types/database.types';
import { Plus, Pencil, Trash2, X, Loader2 } from 'lucide-react';

type Research = Database['public']['Tables']['research']['Row'];

const AdminResearch = () => {
    const [papers, setPapers] = useState<Research[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingPaper, setEditingPaper] = useState<Research | null>(null);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        journal: '',
        date: '',
        link: ''
    });

    useEffect(() => {
        fetchPapers();
    }, []);

    const fetchPapers = async () => {
        try {
            const { data, error } = await supabase
                .from('research')
                .select('*')
                .order('date', { ascending: false });

            if (error) throw error;
            if (data) setPapers(data);
        } catch (error) {
            console.error('Error fetching research:', error);
        } finally {
            setLoading(false);
        }
    };

    const openAddModal = () => {
        setEditingPaper(null);
        setFormData({ title: '', journal: '', date: new Date().getFullYear().toString(), link: '' });
        setShowModal(true);
    };

    const openEditModal = (paper: Research) => {
        setEditingPaper(paper);
        setFormData({
            title: paper.title,
            journal: paper.journal,
            date: paper.date,
            link: paper.link || ''
        });
        setShowModal(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);

        const paperData = {
            title: formData.title,
            journal: formData.journal,
            date: formData.date,
            link: formData.link || null
        };

        try {
            if (editingPaper) {
                const { error } = await (supabase
                    .from('research') as any)
                    .update(paperData)
                    .eq('id', editingPaper.id);
                if (error) throw error;
            } else {
                const { error } = await (supabase
                    .from('research') as any)
                    .insert(paperData);
                if (error) throw error;
            }

            setShowModal(false);
            fetchPapers();
        } catch (error) {
            console.error('Error saving research:', error);
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('هل أنت متأكد من حذف هذا البحث؟')) return;

        try {
            const { error } = await supabase.from('research').delete().eq('id', id);
            if (error) throw error;
            fetchPapers();
        } catch (error) {
            console.error('Error deleting research:', error);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <p className="text-white/50">إدارة البحوث والأوراق العلمية</p>
                <button
                    onClick={openAddModal}
                    className="flex items-center gap-2 bg-cyan-500 text-black font-bold px-4 py-2 rounded-xl hover:bg-cyan-400 transition-colors"
                >
                    <Plus size={20} />
                    إضافة بحث
                </button>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                {loading ? (
                    <div className="p-8 text-center text-white/50">جاري التحميل...</div>
                ) : papers.length === 0 ? (
                    <div className="p-8 text-center text-white/50">لا توجد بحوث بعد</div>
                ) : (
                    <table className="w-full">
                        <thead className="bg-white/5 border-b border-white/10">
                            <tr>
                                <th className="text-right px-6 py-4 text-sm font-medium text-white/70">العنوان</th>
                                <th className="text-right px-6 py-4 text-sm font-medium text-white/70 hidden md:table-cell">المجلة</th>
                                <th className="text-right px-6 py-4 text-sm font-medium text-white/70">السنة</th>
                                <th className="text-center px-6 py-4 text-sm font-medium text-white/70">إجراءات</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {papers.map((paper) => (
                                <tr key={paper.id} className="hover:bg-white/5">
                                    <td className="px-6 py-4 font-medium">{paper.title}</td>
                                    <td className="px-6 py-4 text-white/70 text-sm hidden md:table-cell">{paper.journal}</td>
                                    <td className="px-6 py-4 text-white/70">{paper.date}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-center gap-2">
                                            <button
                                                onClick={() => openEditModal(paper)}
                                                className="p-2 rounded-lg hover:bg-white/10 text-cyan-400 transition-colors"
                                            >
                                                <Pencil size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(paper.id)}
                                                className="p-2 rounded-lg hover:bg-white/10 text-red-400 transition-colors"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70">
                    <div className="bg-slate-800 border border-white/10 rounded-2xl w-full max-w-lg">
                        <div className="flex items-center justify-between p-6 border-b border-white/10">
                            <h3 className="text-xl font-bold">{editingPaper ? 'تعديل البحث' : 'إضافة بحث جديد'}</h3>
                            <button onClick={() => setShowModal(false)} className="p-2 hover:bg-white/10 rounded-lg">
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm text-white/70 mb-2">عنوان البحث</label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 outline-none"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-white/70 mb-2">المجلة / المؤتمر</label>
                                <input
                                    type="text"
                                    value={formData.journal}
                                    onChange={(e) => setFormData({ ...formData, journal: e.target.value })}
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 outline-none"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-white/70 mb-2">سنة النشر</label>
                                <input
                                    type="text"
                                    value={formData.date}
                                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                    placeholder="2024"
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 outline-none"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-white/70 mb-2">رابط البحث (اختياري)</label>
                                <input
                                    type="url"
                                    value={formData.link}
                                    onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                                    placeholder="https://..."
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 outline-none"
                                />
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="flex-1 px-4 py-3 border border-white/10 rounded-xl hover:bg-white/5 transition-colors"
                                >
                                    إلغاء
                                </button>
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="flex-1 bg-cyan-500 text-black font-bold px-4 py-3 rounded-xl hover:bg-cyan-400 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                                >
                                    {saving && <Loader2 className="animate-spin" size={18} />}
                                    {editingPaper ? 'حفظ التعديلات' : 'إضافة البحث'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminResearch;
