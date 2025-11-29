import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Silk from './Silk';

const allProjects = {
    animation: [
        { id: 1, title: "Neon Genesis", category: "Motion Design", color: "bg-purple-600" },
        { id: 2, title: "Abstract Flow", category: "3D Animation", color: "bg-blue-600" },
        { id: 7, title: "Character Walk", category: "2D Animation", color: "bg-indigo-600" },
        { id: 8, title: "Logo Reveal", category: "Motion Graphics", color: "bg-violet-600" },
    ],
    'video-editing': [
        { id: 3, title: "Urban Rhythm", category: "Video Editing", color: "bg-orange-600" },
        { id: 4, title: "Cinematic Cuts", category: "Commercial", color: "bg-red-600" },
        { id: 9, title: "Travel Vlog", category: "Social Media", color: "bg-amber-600" },
        { id: 10, title: "Music Video", category: "Production", color: "bg-rose-600" },
    ],
    'graphic-design': [
        { id: 5, title: "Digital Horizon", category: "UI/UX Design", color: "bg-emerald-600" },
        { id: 6, title: "Brand Identity", category: "Branding", color: "bg-pink-600" },
        { id: 11, title: "Poster Series", category: "Print Design", color: "bg-teal-600" },
        { id: 12, title: "App Interface", category: "Product Design", color: "bg-cyan-600" },
    ]
};

const titles = {
    animation: "Animation",
    'video-editing': "Video Editing",
    'graphic-design': "Graphic Design"
};

const silkColors = {
    animation: "#7c3aed", // Violet
    'video-editing': "#ea580c", // Orange
    'graphic-design': "#059669" // Emerald
};

const CategoryPage = () => {
    const { id } = useParams();
    const projects = allProjects[id] || [];
    const title = titles[id] || "Work";
    const silkColor = silkColors[id] || "#ffffff";

    return (
        <div className="relative min-h-screen w-full overflow-hidden">
            <div className="absolute inset-0 z-0 opacity-30">
                <Silk color={silkColor} />
            </div>

            <section className="relative z-10 pt-32 pb-20 px-6 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-12"
                >
                    <h1 className="text-5xl md:text-7xl font-heading font-bold text-white mb-4 uppercase tracking-tighter">
                        {title}
                    </h1>
                    <p className="text-textSecondary text-lg max-w-2xl">
                        Explore my latest work in {title.toLowerCase()}.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group relative aspect-video rounded-2xl overflow-hidden cursor-pointer"
                        >
                            <div className={`absolute inset-0 ${project.color} transition-transform duration-500 group-hover:scale-110`} />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                            <div className="absolute bottom-0 left-0 p-6 w-full">
                                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <span className="text-primary text-sm font-medium mb-1 block opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                        {project.category}
                                    </span>
                                    <div className="flex justify-between items-center">
                                        <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                                        <div className="bg-white text-black p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            <ArrowUpRight size={20} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default CategoryPage;
