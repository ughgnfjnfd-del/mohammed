import { useRef, useState, useEffect } from 'react';
import SectionWrapper from './SectionWrapper';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Database } from '../types/database.types';

type Project = Database['public']['Tables']['projects']['Row'];

const ProjectCard = ({ project }: { project: Project }) => {
    const divRef = useRef<HTMLDivElement>(null);
    const [isFocused, setIsFocused] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!divRef.current || isFocused) return;

        const div = divRef.current;
        const rect = div.getBoundingClientRect();

        setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    const handleFocus = () => {
        setIsFocused(true);
    };

    const handleBlur = () => {
        setIsFocused(false);
    };

    // Construct color gradient from stored string or default
    const gradientClass = project.color || "from-cyan-500 to-blue-500";

    return (
        <div
            ref={divRef}
            onMouseMove={handleMouseMove}
            onFocus={handleFocus}
            onBlur={handleBlur}
            className="relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 px-8 py-10 shadow-2xl backdrop-blur-md transition-all duration-500 hover:scale-[1.02] hover:border-white/30 hover:shadow-cyan-500/10 group"
        >
            <div
                className="pointer-events-none absolute -inset-px opacity-0 transition duration-500 group-hover:opacity-100"
                style={{
                    background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(255,255,255,0.1), transparent 40%)`,
                }}
            />

            <div className="relative z-10 flex flex-col h-full items-end text-right">
                <div className={`mb-4 w-12 h-12 rounded-full bg-gradient-to-br ${gradientClass} opacity-80 blur-lg absolute -top-2 -right-2 transition-transform duration-500 group-hover:scale-150 group-hover:opacity-100`} />

                <h3 className="text-2xl font-bold text-white mb-2 mt-4 relative z-10 drop-shadow-md">{project.title}</h3>
                <p className="text-slate-300 mb-6 flex-grow relative z-10" dir="rtl">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6 relative z-10 justify-end">
                    {project.tags?.map((tag, i) => (
                        <span key={i} className="px-3 py-1 rounded-full text-xs font-medium bg-black/30 text-white/80 border border-white/10 shadow-sm backdrop-blur-sm">
                            {tag}
                        </span>
                    ))}
                </div>

                <button className="flex items-center gap-2 text-sm font-bold text-white hover:text-cyan-300 group/btn transition-colors w-fit relative z-10 flex-row-reverse">
                    <a href={project.link || "#"} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                        عرض المشروع <ArrowUpRight size={16} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </a>
                </button>
            </div>
        </div>
    );
};

const Projects = () => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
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

        fetchProjects();
    }, []);

    return (
        <SectionWrapper id="projects">
            <div className="flex flex-col gap-10 relative" dir="rtl">
                {/* Glow blob backend */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-900/20 blur-[100px] rounded-full pointer-events-none -z-10" />

                <div className="flex flex-col gap-2 items-start">
                    <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-l from-white to-white/50 w-fit pb-2">
                        أبرز المشاريع
                    </h2>
                    <div className="h-1 w-20 bg-gradient-to-l from-pink-500 to-purple-500 rounded-full" />
                </div>

                {loading ? (
                    <div className="text-white text-center py-20">جاري تحميل المشاريع...</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <ProjectCard project={project} />
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </SectionWrapper>
    );
};

export default Projects;
