import React from 'react';
import { Link } from 'react-router-dom';
import { roadmaps } from '../data/roadmaps';
import { BrainCircuit, BarChart3, ArrowRight, Bot, Globe, Cpu, Shield, Smartphone, Gamepad2, CheckCircle2, Palette, Briefcase, Search } from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap = {
    BrainCircuit: BrainCircuit,
    BarChart3: BarChart3,
    Bot: Bot,
    Globe: Globe,
    Cpu: Cpu,
    Shield: Shield,
    Square: Smartphone,
    Gamepad2: Gamepad2,
    CheckCircle2: CheckCircle2,
    Palette: Palette,
    Briefcase: Briefcase
};

const Home = () => {
    const [searchQuery, setSearchQuery] = React.useState('');

    const filteredRoadmaps = roadmaps.filter(roadmap =>
        roadmap.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        roadmap.role.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="text-center mb-16">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6"
                >
                    Master Your <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">Tech Journey</span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-lg text-slate-400 max-w-2xl mx-auto mb-10"
                >
                    Select a roadmap to start your path. From Data Science to Cyber Security, we guide you every step of the way.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="relative max-w-md mx-auto"
                >
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-slate-500" />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-4 py-3 border border-slate-700 rounded-xl leading-5 bg-slate-800/50 text-slate-100 placeholder-slate-500 focus:outline-none focus:bg-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all shadow-lg"
                        placeholder="Search for a career..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </motion.div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {filteredRoadmaps.length > 0 ? (
                    filteredRoadmaps.map((roadmap, index) => {
                        const Icon = iconMap[roadmap.icon] || BrainCircuit;
                        return (
                            <motion.div
                                key={roadmap.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
                            >
                                <Link to={`/roadmap/${roadmap.id}`} className="group block h-full">
                                    <div className={`h-full relative overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 p-8 transition-all duration-300 hover:border-slate-600 hover:shadow-2xl ${roadmap.shadowColor}`}>
                                        <div className={`absolute inset-0 bg-gradient-to-br ${roadmap.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                                        <div className={`mb-6 inline-flex p-4 rounded-2xl bg-slate-800/50 text-white group-hover:scale-110 transition-transform duration-300`}>
                                            <Icon size={40} className={roadmap.accentColor} />
                                        </div>

                                        <h2 className="text-2xl font-bold mb-3 group-hover:text-white transition-colors">
                                            {roadmap.title}
                                        </h2>
                                        <p className="text-slate-400 mb-6 text-sm leading-relaxed">
                                            {roadmap.description}
                                        </p>

                                        <div className="flex items-center text-xs font-medium text-slate-300 mt-auto">
                                            <span className="bg-slate-800 px-3 py-1 rounded-full border border-slate-700 truncate max-w-[120px]">
                                                {roadmap.level}
                                            </span>
                                            <span className="mx-auto"></span>
                                            <span className="flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                                                Explore <ArrowRight size={14} />
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })
                ) : (
                    <div className="col-span-full text-center py-20">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-slate-500 text-lg"
                        >
                            No roadmaps found for "{searchQuery}"
                        </motion.div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
