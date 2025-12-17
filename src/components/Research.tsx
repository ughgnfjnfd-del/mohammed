import { useState, useEffect } from 'react';
import SectionWrapper from './SectionWrapper';
import { BookOpen, ExternalLink, Calendar } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Database } from '../types/database.types';

type ResearchPaper = Database['public']['Tables']['research']['Row'];

const Research = () => {
    const [papers, setPapers] = useState<ResearchPaper[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchResearch = async () => {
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

        fetchResearch();
    }, []);

    return (
        <SectionWrapper id="research">
            <div className="flex flex-col gap-10" dir="rtl">
                <div className="flex flex-col gap-2 items-start">
                    <h2 className="text-4xl md:text-5xl font-bold text-white">البحوث العلمية</h2>
                    <div className="h-1 w-20 bg-cyan-500 rounded-full" />
                </div>

                {loading ? (
                    <div className="text-white/50 text-center py-10">جاري تحميل البحوث...</div>
                ) : (
                    <div className="flex flex-col gap-4">
                        {papers.map((paper) => (
                            <div
                                key={paper.id}
                                className="group relative p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors backdrop-blur-sm overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/0 to-cyan-500/5 group-hover:via-cyan-500/10 transition-all duration-700" />

                                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-right">
                                    <div className="flex-grow">
                                        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">{paper.title}</h3>
                                        <div className="flex items-center gap-4 text-sm text-white/50">
                                            <span className="flex items-center gap-1"><BookOpen size={14} /> {paper.journal}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-6 min-w-fit">
                                        <span className="text-white/30 font-mono text-sm border border-white/10 px-2 py-1 rounded flex items-center gap-2">
                                            <Calendar size={14} /> {paper.date}
                                        </span>
                                        <a href={paper.link || "#"} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-white/5 hover:bg-white/20 text-white transition-colors">
                                            <ExternalLink size={20} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </SectionWrapper>
    );
};

export default Research;
