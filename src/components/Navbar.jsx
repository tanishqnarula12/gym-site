import React, { useState, useEffect } from 'react';
import { Menu, X, Rocket, LogIn, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Programs', href: '#programs' },
        { name: 'Schedule', href: '#schedule' },
        { name: 'Pricing', href: '#pricing' },
        { name: 'Trainers', href: '#trainers' },
        { name: 'Locations', href: '#locations' },
    ];

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-background-dark/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-6'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-3 group cursor-pointer">
                    <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-background-dark shadow-[0_0_15px_var(--primary-glow)] transition-transform group-hover:scale-110 group-hover:rotate-6">
                        <span className="material-symbols-outlined font-black">fitbit</span>
                    </div>
                    <h1 className="text-2xl font-black tracking-tighter text-white uppercase italic group-hover:text-primary transition-colors">
                        FUZZYLOGY
                    </h1>
                </div>

                {/* Desktop Links */}
                <div className="hidden lg:flex items-center gap-10">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-bold uppercase tracking-widest text-slate-400 hover:text-primary transition-colors relative group"
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                        </a>
                    ))}
                    <div className="flex items-center gap-6 ml-4">
                        <button className="text-sm font-black uppercase text-slate-100 hover:text-primary transition-colors flex items-center gap-2">
                            <LogIn size={18} />
                            Login
                        </button>
                        <button className="btn-primary scale-90">
                            JOIN NOW
                        </button>
                    </div>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="lg:hidden text-white p-2"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-background-dark border-b border-white/5 overflow-hidden"
                    >
                        <div className="px-6 py-10 flex flex-col gap-6">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-2xl font-black uppercase tracking-widest text-white hover:text-primary"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </a>
                            ))}
                            <hr className="border-white/5" />
                            <div className="flex flex-col gap-4">
                                <button className="w-full py-4 text-xl font-bold border-2 border-white/10 rounded-xl">LOGIN</button>
                                <button className="btn-primary w-full py-4">JOIN NOW</button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
