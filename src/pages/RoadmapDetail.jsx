import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { roadmaps } from '../data/roadmaps';
import { ArrowLeft, BookOpen, ChevronDown, ChevronUp, Layers, GraduationCap, Video, FileText, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const RoadmapDetail = () => {
    const { id } = useParams();
    const roadmap = roadmaps.find((r) => r.id === id);
    const [expandedSection, setExpandedSection] = useState(null);

    if (!roadmap) {
        return <div className="text-center py-20 text-2xl">Roadmap not found</div>;
    }

    const toggleSection = (sectionId) => {
        setExpandedSection(expandedSection === sectionId ? null : sectionId);
    };

    const { theme } = roadmap;

    return (
        <div className="max-w-5xl mx-auto px-6 py-12">
            <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors">
                <ArrowLeft size={20} /> Back to Roadmaps
            </Link>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-16"
            >
                <div className={`inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4 ${theme.bg} ${theme.text} border ${theme.border}`}>
                    {roadmap.role}
                </div>
                <h1 className="text-4xl md:text-6xl font-bold mb-6">{roadmap.title}</h1>
                <p className="text-xl text-slate-400 max-w-3xl">{roadmap.description}</p>
            </motion.div>

            <div className="relative">
                <div className={`absolute left-4 md:left-8 top-4 bottom-0 w-px bg-gradient-to-b ${theme.gradient} to-transparent`} />

                <div className="space-y-8">
                    {roadmap.sections.map((section, index) => (
                        <motion.div
                            key={section.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="relative pl-12 md:pl-24"
                        >
                            {/* Timeline Node */}
                            <div
                                className={`absolute left-[11px] md:left-[27px] top-6 w-4 h-4 rounded-full border-4 border-slate-950 ${theme.dot} z-10`}
                            />

                            <div
                                onClick={() => toggleSection(section.id)}
                                className={`cursor-pointer group rounded-2xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:border-slate-600 ${expandedSection === section.id ? `ring-1 ${theme.ring} ${theme.borderFocus}` : ''}`}
                            >
                                <div className="p-6 md:p-8 flex items-start gap-4 justify-between">
                                    <div>
                                        <h3 className={`text-xl md:text-2xl font-bold mb-2 group-hover:${theme.text} transition-colors`}>
                                            {section.title}
                                        </h3>
                                        <p className="text-slate-400">{section.description}</p>
                                    </div>
                                    <div className={`p-2 rounded-full bg-slate-800 text-slate-400 group-hover:bg-slate-700 group-hover:text-white transition-colors`}>
                                        {expandedSection === section.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                    </div>
                                </div>

                                <AnimatePresence>
                                    {expandedSection === section.id && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="border-t border-slate-800/50 bg-slate-900/30"
                                        >
                                            <div className="p-6 md:p-8 space-y-8">
                                                {/* Topics */}
                                                <div>
                                                    <div className="flex items-center gap-2 mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">
                                                        <Layers size={16} /> Topics to Cover
                                                    </div>
                                                    <div className="grid md:grid-cols-2 gap-3">
                                                        {section.topics.map((topic, i) => (
                                                            <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-slate-950/50 border border-slate-800/50">
                                                                <div className={`mt-1.5 w-1.5 h-1.5 rounded-full ${theme.dot}`} />
                                                                <span className="text-slate-300">{topic}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Resources */}
                                                {section.resources.length > 0 && (
                                                    <div>
                                                        <div className="flex items-center gap-2 mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">
                                                            <GraduationCap size={16} /> Learning Resources
                                                        </div>
                                                        <div className="grid md:grid-cols-2 gap-4">
                                                            {section.resources.map((res, i) => (
                                                                <a
                                                                    key={i}
                                                                    href={res.link}
                                                                    className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/30 border border-slate-800 hover:bg-slate-800 transition-colors group/res"
                                                                >
                                                                    <div className={`p-2.5 rounded-lg ${theme.bg} ${theme.text}`}>
                                                                        {res.type.includes('YouTube') ? <Video size={20} /> : <FileText size={20} />}
                                                                    </div>
                                                                    <div>
                                                                        <div className="font-semibold text-slate-200 group-hover/res:text-white">{res.name}</div>
                                                                        <div className="text-xs text-slate-500">{res.type}</div>
                                                                    </div>
                                                                    <ArrowRight size={16} className="ml-auto opacity-0 group-hover/res:opacity-100 -translate-x-2 group-hover/res:translate-x-0 transition-all text-slate-400" />
                                                                </a>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RoadmapDetail;
