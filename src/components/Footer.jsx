import React from 'react';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-surface py-12 px-6 mt-20">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="text-center md:text-left">
                    <Link to="/" className="text-2xl font-heading font-bold text-white mb-2 block">GAURANG</Link>
                    <p className="text-textSecondary text-sm">© 2024 All rights reserved.</p>
                </div>

                <div className="flex gap-6">
                    {[Github, Twitter, Linkedin, Mail].map((Icon, index) => (
                        <a
                            key={index}
                            href="#"
                            className="text-textSecondary hover:text-primary transition-colors p-2 hover:bg-white/5 rounded-full"
                        >
                            <Icon size={24} />
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
