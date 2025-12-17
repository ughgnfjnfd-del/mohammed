import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { FolderKanban, BookOpen, Sparkles, MessageSquare } from 'lucide-react';

interface Stats {
    projects: number;
    research: number;
    skills: number;
    messages: number;
}

const Dashboard = () => {
    const [stats, setStats] = useState<Stats>({ projects: 0, research: 0, skills: 0, messages: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [projectsRes, researchRes, skillsRes, messagesRes] = await Promise.all([
                    supabase.from('projects').select('id', { count: 'exact', head: true }),
                    supabase.from('research').select('id', { count: 'exact', head: true }),
                    supabase.from('skills').select('id', { count: 'exact', head: true }),
                    supabase.from('messages').select('id', { count: 'exact', head: true }),
                ]);

                setStats({
                    projects: projectsRes.count || 0,
                    research: researchRes.count || 0,
                    skills: skillsRes.count || 0,
                    messages: messagesRes.count || 0,
                });
            } catch (error) {
                console.error('Error fetching stats:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const statCards = [
        { label: 'المشاريع', value: stats.projects, icon: FolderKanban, color: 'from-pink-500 to-rose-500' },
        { label: 'البحوث', value: stats.research, icon: BookOpen, color: 'from-cyan-500 to-blue-500' },
        { label: 'المهارات', value: stats.skills, icon: Sparkles, color: 'from-emerald-500 to-green-500' },
        { label: 'الرسائل', value: stats.messages, icon: MessageSquare, color: 'from-purple-500 to-violet-500' },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold mb-2">مرحباً بك! 👋</h1>
                <p className="text-white/50">إليك نظرة عامة على محتوى موقعك</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((card) => (
                    <div
                        key={card.label}
                        className="relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 p-6"
                    >
                        <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${card.color}`} />
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-white/50 text-sm">{card.label}</p>
                                <p className="text-3xl font-bold mt-1">
                                    {loading ? '...' : card.value}
                                </p>
                            </div>
                            <div className={`p-3 rounded-xl bg-gradient-to-br ${card.color} opacity-80`}>
                                <card.icon size={24} className="text-white" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <h3 className="text-lg font-bold mb-4">إجراءات سريعة</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <a href="/admin/projects" className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-center">
                        <FolderKanban size={24} className="mx-auto mb-2 text-pink-400" />
                        <span className="text-sm">إضافة مشروع</span>
                    </a>
                    <a href="/admin/research" className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-center">
                        <BookOpen size={24} className="mx-auto mb-2 text-cyan-400" />
                        <span className="text-sm">إضافة بحث</span>
                    </a>
                    <a href="/admin/skills" className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-center">
                        <Sparkles size={24} className="mx-auto mb-2 text-emerald-400" />
                        <span className="text-sm">إضافة مهارة</span>
                    </a>
                    <a href="/admin/messages" className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-center">
                        <MessageSquare size={24} className="mx-auto mb-2 text-purple-400" />
                        <span className="text-sm">عرض الرسائل</span>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
