import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const Slideshow = ({ projects }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % projects.length);
        }, 3000);
        return () => clearInterval(timer);
    }, [projects.length]);

    const getProject = (offset) => {
        const index = (currentIndex + offset + projects.length) % projects.length;
        return projects[index];
    };

    const visibleProjects = [
        { ...getProject(-1), position: 'left' },
        { ...getProject(0), position: 'center' },
        { ...getProject(1), position: 'right' },
    ];

    return (
        <div className="relative w-full h-[500px] flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="popLayout">
                {visibleProjects.map((project) => {
                    const isCenter = project.position === 'center';
                    return (
                        <motion.div
                            key={project.id}
                            initial={{
                                scale: 0.8,
                                opacity: 0,
                                x: project.position === 'left' ? '-50%' : project.position === 'right' ? '50%' : 0
                            }}
                            animate={{
                                scale: isCenter ? 1 : 0.85,
                                opacity: isCenter ? 1 : 0.5,
                                x: project.position === 'left' ? '-55%' : project.position === 'right' ? '55%' : 0,
                                zIndex: isCenter ? 10 : 0,
                                filter: isCenter ? 'blur(0px)' : 'blur(2px)'
                            }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className={`absolute w-[70%] aspect-video rounded-2xl overflow-hidden shadow-2xl ${project.color}`}
                        >
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                            {/* Content - Only show for center card */}
                            {isCenter && (
                                <div className="absolute bottom-0 left-0 p-8 w-full z-10">
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.3 }}
                                    >
                                        <span className="text-primary text-sm font-medium mb-2 block tracking-wider uppercase">
                                            {project.category}
                                        </span>
                                        <div className="flex justify-between items-end">
                                            <h3 className="text-3xl md:text-5xl font-heading font-bold text-white tracking-tight">
                                                {project.title}
                                            </h3>
                                            <div className="bg-white/10 backdrop-blur-md text-white p-4 rounded-full hover:bg-white hover:text-black transition-all duration-300 cursor-pointer border border-white/20">
                                                <ArrowUpRight size={24} />
                                            </div>
                                        </div>
                                    </motion.div>
                                </div>
                            )}
                        </motion.div>
                    );
                })}
            </AnimatePresence>

            {/* Progress Indicators */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
                {projects.map((_, idx) => (
                    <div
                        key={idx}
                        className={`h-1.5 rounded-full transition-all duration-500 ${idx === currentIndex ? 'w-8 bg-white' : 'w-2 bg-white/30'}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default Slideshow;
