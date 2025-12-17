import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import type { Database } from '../../types/database.types';
import { Plus, Pencil, Trash2, X, Loader2 } from 'lucide-react';

type Project = Database['public']['Tables']['projects']['Row'];

const AdminProjects = () => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        tags: '',
        color: 'from-cyan-500 to-blue-500',
        link: ''
    });

    const colorOptions = [
        { value: 'from-pink-500 to-rose-500', label: 'وردي' },
        { value: 'from-cyan-500 to-blue-500', label: 'سماوي' },
        { value: 'from-emerald-500 to-green-500', label: 'أخضر' },
        { value: 'from-purple-500 to-violet-500', label: 'بنفسجي' },
        { value: 'from-orange-500 to-amber-500', label: 'برتقالي' },
    ];

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const { data, error } = await supabase
                .from('projects')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            if (data) setProjects(data);
        } catch (error) {
            console.error('Error fetching projects:', error);
        } finally {
            setLoading(false);
        }
    };

    const openAddModal = () => {
        setEditingProject(null);
        setFormData({ title: '', description: '', tags: '', color: 'from-cyan-500 to-blue-500', link: '' });
        setShowModal(true);
    };

    const openEditModal = (project: Project) => {
        setEditingProject(project);
        setFormData({
            title: project.title,
            description: project.description,
            tags: project.tags?.join(', ') || '',
            color: project.color || 'from-cyan-500 to-blue-500',
            link: project.link || ''
        });
        setShowModal(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);

        const projectData = {
            title: formData.title,
            description: formData.description,
            tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
            color: formData.color,
            link: formData.link || null
        };

        try {
            if (editingProject) {
                const { error } = await (supabase
                    .from('projects') as any)
                    .update(projectData)
                    .eq('id', editingProject.id);
                if (error) throw error;
            } else {
                const { error } = await (supabase
                    .from('projects') as any)
                    .insert(projectData);
                if (error) throw error;
            }

            setShowModal(false);
            fetchProjects();
        } catch (error) {
            console.error('Error saving project:', error);
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('هل أنت متأكد من حذف هذا المشروع؟')) return;

        try {
            const { error } = await supabase.from('projects').delete().eq('id', id);
            if (error) throw error;
            fetchProjects();
        } catch (error) {
            console.error('Error deleting project:', error);
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <p className="text-white/50">إدارة مشاريعك المعروضة في الموقع</p>
                <button
                    onClick={openAddModal}
                    className="flex items-center gap-2 bg-cyan-500 text-black font-bold px-4 py-2 rounded-xl hover:bg-cyan-400 transition-colors"
                >
                    <Plus size={20} />
                    إضافة مشروع
                </button>
            </div>

            {/* Table */}
            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                {loading ? (
                    <div className="p-8 text-center text-white/50">جاري التحميل...</div>
                ) : projects.length === 0 ? (
                    <div className="p-8 text-center text-white/50">لا توجد مشاريع بعد</div>
                ) : (
                    <table className="w-full">
                        <thead className="bg-white/5 border-b border-white/10">
                            <tr>
                                <th className="text-right px-6 py-4 text-sm font-medium text-white/70">العنوان</th>
                                <th className="text-right px-6 py-4 text-sm font-medium text-white/70 hidden md:table-cell">الوصف</th>
                                <th className="text-right px-6 py-4 text-sm font-medium text-white/70 hidden sm:table-cell">التقنيات</th>
                                <th className="text-center px-6 py-4 text-sm font-medium text-white/70">إجراءات</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {projects.map((project) => (
                                <tr key={project.id} className="hover:bg-white/5">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${project.color}`} />
                                            <span className="font-medium">{project.title}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-white/70 text-sm hidden md:table-cell max-w-xs truncate">
                                        {project.description}
                                    </td>
                                    <td className="px-6 py-4 hidden sm:table-cell">
                                        <div className="flex flex-wrap gap-1">
                                            {project.tags?.slice(0, 2).map((tag, i) => (
                                                <span key={i} className="px-2 py-0.5 text-xs bg-white/10 rounded-full">{tag}</span>
                                            ))}
                                            {(project.tags?.length || 0) > 2 && (
                                                <span className="px-2 py-0.5 text-xs bg-white/10 rounded-full">+{(project.tags?.length || 0) - 2}</span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-center gap-2">
                                            <button
                                                onClick={() => openEditModal(project)}
                                                className="p-2 rounded-lg hover:bg-white/10 text-cyan-400 transition-colors"
                                            >
                                                <Pencil size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(project.id)}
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

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70">
                    <div className="bg-slate-800 border border-white/10 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between p-6 border-b border-white/10">
                            <h3 className="text-xl font-bold">{editingProject ? 'تعديل المشروع' : 'إضافة مشروع جديد'}</h3>
                            <button onClick={() => setShowModal(false)} className="p-2 hover:bg-white/10 rounded-lg">
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm text-white/70 mb-2">عنوان المشروع</label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 outline-none"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-white/70 mb-2">الوصف</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    rows={3}
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 outline-none resize-none"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-white/70 mb-2">التقنيات (مفصولة بفاصلة)</label>
                                <input
                                    type="text"
                                    value={formData.tags}
                                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                                    placeholder="React, Node.js, PostgreSQL"
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-white/70 mb-2">اللون</label>
                                <select
                                    value={formData.color}
                                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 outline-none"
                                >
                                    {colorOptions.map(opt => (
                                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm text-white/70 mb-2">رابط المشروع (اختياري)</label>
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
                                    {editingProject ? 'حفظ التعديلات' : 'إضافة المشروع'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminProjects;
