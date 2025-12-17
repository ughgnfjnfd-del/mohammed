import { useState, useEffect } from 'react';
import SectionWrapper from './SectionWrapper';
import { motion } from 'motion/react';
import { supabase } from '../lib/supabase';
import type { Database } from '../types/database.types';

type Skill = Database['public']['Tables']['skills']['Row'];

const Skills = () => {
    const [skills, setSkills] = useState<Skill[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSkills = async () => {
            try {
                // Fetch all skills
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

        fetchSkills();
    }, []);

    return (
        <SectionWrapper id="skills">
            <div className="flex flex-col gap-10 items-center relative" dir="rtl">
                {/* Glow blob */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-900/20 blur-[100px] rounded-full pointer-events-none -z-10" />

                <div className="text-center relative z-10">
                    <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 mb-2 pb-2">
                        المهارات والتقنيات
                    </h2>
                    <p className="text-white/50">التقنيات التي أستخدمها لبناء المنتجات الرقمية</p>
                </div>

                {loading ? (
                    <div className="text-white/50 py-10">جاري تحميل المهارات...</div>
                ) : (
                    <div className="flex flex-wrap justify-center gap-3 max-w-4xl relative z-10">
                        {skills.map((skill, index) => (
                            <motion.div
                                key={skill.id}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                whileHover={{ scale: 1.1, rotate: 2, backgroundColor: "rgba(255,255,255,0.15)" }}
                                animate={{
                                    y: [0, -5, 0],
                                }}
                                transition={{
                                    y: {
                                        duration: 2 + Math.random(),
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                        delay: Math.random() * 2
                                    },
                                    opacity: { duration: 0.3, delay: index * 0.05 },
                                    scale: { duration: 0.3 }
                                }}
                                viewport={{ once: true }}
                                className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white font-medium hover:border-cyan-400/30 hover:shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-colors cursor-default backdrop-blur-sm"
                            >
                                {skill.name}
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </SectionWrapper>
    );
};

export default Skills;
