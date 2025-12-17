import SectionWrapper from './SectionWrapper';
import { Library, Database, Globe } from 'lucide-react';
import TiltCard from './TiltCard';

const AboutLibrary = () => {
    return (
        <SectionWrapper id="library">
            <div className="flex flex-col gap-16 relative py-12" dir="rtl">
                {/* Title */}
                <div className="text-center mx-auto relative z-10 space-y-4">
                    <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 pb-2">
                        عن المكتبة
                    </h2>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
                        نوفر موارد رقمية متقدمة ووصولاً سريعاً لقواعد البيانات للباحثين والمطورين.
                    </p>
                </div>

                {/* 3-Column Holographic Layout */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 h-auto md:h-[450px]">
                    {/* Card 1: Archive */}
                    <TiltCard className="h-full" tiltStrength={5}>
                        <div className="h-full relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-8 backdrop-blur-2xl transition-all duration-500 hover:border-pink-500/30 group">
                            {/* Hover Glow */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10 flex flex-col h-full items-center text-center">
                                <div className="mb-6 p-4 rounded-full bg-white/5 border border-white/10 shadow-[0_0_20px_rgba(236,72,153,0.3)]">
                                    <Library size={48} className="text-pink-400" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4">أرشيف ضخم</h3>
                                <p className="text-slate-400 leading-relaxed">
                                    أكثر من ٥٠,٠٠٠ أصل رقمي بما في ذلك الكتب والأوراق البحثية والأكواد البرمجية المدعومة بالبحث الذكي.
                                </p>
                                <div className="mt-auto w-full h-1 bg-gradient-to-r from-transparent via-pink-500/50 to-transparent opacity-50" />
                            </div>
                        </div>
                    </TiltCard>

                    {/* Card 2: Database */}
                    <TiltCard className="h-full" tiltStrength={8}>
                        <div className="h-full relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-8 backdrop-blur-2xl transition-all duration-500 hover:border-cyan-500/30 group">
                            {/* Hover Glow */}
                            <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10 flex flex-col h-full items-center text-center">
                                <div className="mb-6 p-4 rounded-full bg-white/5 border border-white/10 shadow-[0_0_20px_rgba(34,211,238,0.3)]">
                                    <Database size={48} className="text-cyan-400" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4">قاعدة بيانات سحابية</h3>
                                <p className="text-slate-400 leading-relaxed">
                                    وصول فائق السرعة مع وقت تشغيل ٩٩.٩٪ ونقاط توزيع متعددة حول العالم لضمان الاستقرار.
                                </p>
                                <div className="mt-auto pt-6 w-full">
                                    <div className="flex items-center justify-center gap-2 text-cyan-300 font-mono text-lg bg-cyan-900/20 py-2 px-4 rounded-lg border border-cyan-500/20">
                                        <span>UPTIME</span>
                                        <span className="font-bold">99.9%</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </TiltCard>

                    {/* Card 3: Global Access */}
                    <TiltCard className="h-full" tiltStrength={5}>
                        <div className="h-full relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-8 backdrop-blur-2xl transition-all duration-500 hover:border-green-500/30 group">
                            {/* Hover Glow */}
                            <div className="absolute inset-0 bg-gradient-to-bl from-green-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10 flex flex-col h-full items-center text-center">
                                <div className="mb-6 p-4 rounded-full bg-white/5 border border-white/10 shadow-[0_0_20px_rgba(74,222,128,0.3)]">
                                    <Globe size={48} className="text-green-400" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4">وصول عالمي</h3>
                                <p className="text-slate-400 leading-relaxed">
                                    يتم الوصول إليها من قبل مستخدمين من أكثر من ١٠٠ دولة مع مزامنة فورية للبيانات.
                                </p>
                                <div className="mt-auto w-full h-1 bg-gradient-to-r from-transparent via-green-500/50 to-transparent opacity-50" />
                            </div>
                        </div>
                    </TiltCard>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default AboutLibrary;
