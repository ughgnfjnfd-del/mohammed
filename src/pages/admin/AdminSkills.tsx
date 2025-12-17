import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import type { Database } from '../../types/database.types';
import { Plus, Trash2, X, Loader2 } from 'lucide-react';

type Skill = Database['public']['Tables']['skills']['Row'];

const AdminSkills = () => {
    const [skills, setSkills] = useState<Skill[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [saving, setSaving] = useState(false);
    const [newSkill, setNewSkill] = useState('');

    useEffect(() => {
        fetchSkills();
    }, []);

    const fetchSkills = async () => {
        try {
            const { data, error } = await supabase
                .from('skills')
                .select('*')
                .order('id', { ascending: true });

            if (error) throw error;
            if (data) setSkills(data);
        } catch (error) {
            console.error('Error fetching skills:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newSkill.trim()) return;

        setSaving(true);
        try {
            const { error } = await supabase
                .from('skills')
                .insert({ name: newSkill.trim() } as any);
            if (error) throw error;

            setNewSkill('');
            setShowModal(false);
            fetchSkills();
        } catch (error) {
            console.error('Error adding skill:', error);
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('هل أنت متأكد من حذف هذه المهارة؟')) return;

        try {
            const { error } = await supabase.from('skills').delete().eq('id', id);
            if (error) throw error;
            fetchSkills();
        } catch (error) {
            console.error('Error deleting skill:', error);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <p className="text-white/50">إدارة المهارات والتقنيات المعروضة</p>
                <button
                    onClick={() => setShowModal(true)}
                    className="flex items-center gap-2 bg-cyan-500 text-black font-bold px-4 py-2 rounded-xl hover:bg-cyan-400 transition-colors"
                >
                    <Plus size={20} />
                    إضافة مهارة
                </button>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                {loading ? (
                    <div className="text-center text-white/50">جاري التحميل...</div>
                ) : skills.length === 0 ? (
                    <div className="text-center text-white/50">لا توجد مهارات بعد</div>
                ) : (
                    <div className="flex flex-wrap gap-3">
                        {skills.map((skill) => (
                            <div
                                key={skill.id}
                                className="group flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full hover:border-red-500/30 transition-colors"
                            >
                                <span>{skill.name}</span>
                                <button
                                    onClick={() => handleDelete(skill.id)}
                                    className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/20 rounded-full text-red-400 transition-all"
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70">
                    <div className="bg-slate-800 border border-white/10 rounded-2xl w-full max-w-sm">
                        <div className="flex items-center justify-between p-6 border-b border-white/10">
                            <h3 className="text-xl font-bold">إضافة مهارة جديدة</h3>
                            <button onClick={() => setShowModal(false)} className="p-2 hover:bg-white/10 rounded-lg">
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleAdd} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm text-white/70 mb-2">اسم المهارة</label>
                                <input
                                    type="text"
                                    value={newSkill}
                                    onChange={(e) => setNewSkill(e.target.value)}
                                    placeholder="مثل: React, Python, Figma"
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 outline-none"
                                    required
                                    autoFocus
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
                                    إضافة
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminSkills;
