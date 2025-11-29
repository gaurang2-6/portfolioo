import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import Slideshow from './Slideshow';

const categories = [
    {
        id: 'animation',
        title: 'Animation',
        projects: [
            { id: 1, title: "Neon Genesis", category: "Motion Design", color: "bg-purple-600" },
            { id: 2, title: "Abstract Flow", category: "3D Animation", color: "bg-blue-600" },
            { id: 7, title: "Character Walk", category: "2D Animation", color: "bg-indigo-600" },
        ]
    },
    {
        id: 'video-editing',
        title: 'Video Editing',
        projects: [
            { id: 3, title: "Urban Rhythm", category: "Video Editing", color: "bg-orange-600" },
            { id: 4, title: "Cinematic Cuts", category: "Commercial", color: "bg-red-600" },
            { id: 9, title: "Travel Vlog", category: "Social Media", color: "bg-amber-600" },
        ]
    },
    {
        id: 'graphic-design',
        title: 'Graphic Design',
        projects: [
            { id: 5, title: "Digital Horizon", category: "UI/UX Design", color: "bg-emerald-600" },
            { id: 6, title: "Brand Identity", category: "Branding", color: "bg-pink-600" },
            { id: 11, title: "Poster Series", category: "Print Design", color: "bg-teal-600" },
        ]
    }
];

const WorkGrid = () => {
    return (
        <section id="work" className="py-20 px-6 max-w-7xl mx-auto space-y-32">
            {categories.map((category) => (
                <div key={category.id}>
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="mb-12 flex items-end justify-between border-b border-white/10 pb-6"
                    >
                        <div>
                            <Link to={`/work/${category.id}`} className="group">
                                <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-2 uppercase tracking-wider group-hover:text-primary transition-colors">
                                    {category.title}
                                </h2>
                            </Link>
                        </div>
                        <Link
                            to={`/work/${category.id}`}
                            className="hidden md:flex items-center gap-2 text-primary hover:text-white transition-colors"
                        >
                            View All <ArrowUpRight size={20} />
                        </Link>
                    </motion.div>

                    <div className="grid grid-cols-1 gap-8">
                        <Slideshow projects={category.projects} />
                    </div>
                </div>
            ))}
        </section>
    );
};

export default WorkGrid;
