import { useState } from 'react';
import { Save, Loader2 } from 'lucide-react';

const AdminSettings = () => {
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    const [settings, setSettings] = useState({
        heroName: 'Eng.Mohammed',
        taglines: 'تجارب رقمية, مواقع إبداعية, واجهات تفاعلية, تطبيقات حديثة',
        contactEmail: 'hello@example.com',
        contactPhone: '+964 770 123 4567',
        contactLocation: 'Baghdad, Iraq'
    });

    const handleSave = async () => {
        setSaving(true);
        // For now, just simulate saving. 
        // In future, this would save to a site_settings table in Supabase
        await new Promise(resolve => setTimeout(resolve, 1000));
        setSaving(false);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <div className="space-y-6 max-w-2xl">
            <p className="text-white/50">إعدادات الموقع الأساسية</p>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-6">
                <h3 className="text-lg font-bold border-b border-white/10 pb-4">قسم الترحيب (Hero)</h3>

                <div>
                    <label className="block text-sm text-white/70 mb-2">الاسم المعروض</label>
                    <input
                        type="text"
                        value={settings.heroName}
                        onChange={(e) => setSettings({ ...settings, heroName: e.target.value })}
                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 outline-none"
                    />
                </div>

                <div>
                    <label className="block text-sm text-white/70 mb-2">العناوين المتحركة (مفصولة بفاصلة)</label>
                    <input
                        type="text"
                        value={settings.taglines}
                        onChange={(e) => setSettings({ ...settings, taglines: e.target.value })}
                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 outline-none"
                    />
                    <p className="text-xs text-white/30 mt-1">هذه العناوين تظهر بشكل متحرك أسفل اسمك</p>
                </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-6">
                <h3 className="text-lg font-bold border-b border-white/10 pb-4">معلومات التواصل</h3>

                <div>
                    <label className="block text-sm text-white/70 mb-2">البريد الإلكتروني</label>
                    <input
                        type="email"
                        value={settings.contactEmail}
                        onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 outline-none"
                    />
                </div>

                <div>
                    <label className="block text-sm text-white/70 mb-2">رقم الهاتف</label>
                    <input
                        type="text"
                        value={settings.contactPhone}
                        onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 outline-none"
                    />
                </div>

                <div>
                    <label className="block text-sm text-white/70 mb-2">الموقع الجغرافي</label>
                    <input
                        type="text"
                        value={settings.contactLocation}
                        onChange={(e) => setSettings({ ...settings, contactLocation: e.target.value })}
                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 outline-none"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="flex items-center gap-2 bg-cyan-500 text-black font-bold px-6 py-3 rounded-xl hover:bg-cyan-400 transition-colors disabled:opacity-50"
                >
                    {saving ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
                    حفظ الإعدادات
                </button>
                {saved && (
                    <span className="text-green-400 text-sm">تم الحفظ بنجاح ✓</span>
                )}
            </div>

            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 text-yellow-200 text-sm">
                <strong>ملاحظة:</strong> لتفعيل حفظ الإعدادات في Supabase، تحتاج لإنشاء جدول site_settings وتحديث الكود.
            </div>
        </div>
    );
};

export default AdminSettings;
