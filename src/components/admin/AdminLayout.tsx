import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    FolderKanban,
    BookOpen,
    Sparkles,
    MessageSquare,
    Settings,
    Home,
    Menu,
    X,
    LogOut
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';

const navItems = [
    { path: '/admin', label: 'لوحة التحكم', icon: LayoutDashboard, end: true },
    { path: '/admin/projects', label: 'المشاريع', icon: FolderKanban },
    { path: '/admin/research', label: 'البحوث', icon: BookOpen },
    { path: '/admin/skills', label: 'المهارات', icon: Sparkles },
    { path: '/admin/messages', label: 'الرسائل', icon: MessageSquare },
    { path: '/admin/settings', label: 'الإعدادات', icon: Settings },
];

const AdminLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { signOut } = useAuth();

    const handleLogout = async () => {
        await signOut();
        navigate('/admin/login');
    };

    const getPageTitle = () => {
        const item = navItems.find(item =>
            item.end ? location.pathname === item.path : location.pathname.startsWith(item.path) && item.path !== '/admin'
        );
        return item?.label || 'لوحة التحكم';
    };

    return (
        <div className="min-h-screen bg-slate-900 text-white flex" dir="rtl">
            {/* Sidebar */}
            <aside className={`
        fixed inset-y-0 right-0 z-50 w-64 bg-slate-800 border-l border-white/10 
        transform transition-transform duration-300 lg:translate-x-0 lg:static
        ${sidebarOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
                <div className="flex flex-col h-full">
                    {/* Logo */}
                    <div className="p-6 border-b border-white/10">
                        <h1 className="text-xl font-bold text-cyan-400">لوحة التحكم</h1>
                        <p className="text-sm text-white/50 mt-1">إدارة محتوى الموقع</p>
                    </div>

                    {/* Nav Items */}
                    <nav className="flex-1 p-4 space-y-2">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.end}
                                onClick={() => setSidebarOpen(false)}
                                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                  ${isActive
                                        ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                                        : 'text-white/70 hover:bg-white/5 hover:text-white'}
                `}
                            >
                                <item.icon size={20} />
                                <span>{item.label}</span>
                            </NavLink>
                        ))}
                    </nav>

                    {/* Back to Site & Logout */}
                    <div className="p-4 border-t border-white/10 space-y-2">
                        <a
                            href="/"
                            className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/50 hover:bg-white/5 hover:text-white transition-all"
                        >
                            <Home size={20} />
                            <span>العودة للموقع</span>
                        </a>
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400/70 hover:bg-red-500/10 hover:text-red-400 transition-all"
                        >
                            <LogOut size={20} />
                            <span>تسجيل الخروج</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-h-screen">
                {/* Header */}
                <header className="sticky top-0 z-30 bg-slate-900/80 backdrop-blur-lg border-b border-white/10 px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => setSidebarOpen(!sidebarOpen)}
                                className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
                            >
                                {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                            <h2 className="text-xl font-bold">{getPageTitle()}</h2>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div className="flex-1 p-6">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
