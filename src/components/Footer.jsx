import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-background-dark border-t border-white/5 py-24 px-6 md:px-20">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
                {/* Brand */}
                <div className="space-y-6">
                    <div className="flex items-center gap-3">
                        <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-background-dark">
                            <span className="material-symbols-outlined font-black">fitbit</span>
                        </div>
                        <h2 className="text-2xl font-black tracking-tighter text-white uppercase italic">
                            FUZZYLOGY
                        </h2>
                    </div>
                    <p className="text-slate-400 leading-relaxed text-sm">
                        Redefining fitness through state-of-the-art facilities, elite coaching, and a community focused on high-performance living.
                    </p>
                    <div className="flex gap-4">
                        {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                            <a
                                key={i}
                                href="#"
                                className="size-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary transition-all duration-300"
                            >
                                <Icon size={18} />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Links */}
                <div className="space-y-6">
                    <h3 className="text-lg font-black uppercase tracking-widest text-white">Programs</h3>
                    <ul className="space-y-4">
                        {['HIIT Classes', 'Boxing & Combat', 'Strength Training', 'Yoga & Recovery', 'Personal Coaching'].map((item) => (
                            <li key={item}>
                                <a href="#" className="text-sm text-slate-400 hover:text-primary transition-colors flex items-center gap-2 group">
                                    <span className="size-1.5 rounded-full bg-white/10 group-hover:bg-primary transition-colors"></span>
                                    {item}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Links 2 */}
                <div className="space-y-6">
                    <h3 className="text-lg font-black uppercase tracking-widest text-white">Company</h3>
                    <ul className="space-y-4">
                        {['About Us', 'Our Locations', 'Membership Plans', 'Contact Support', 'Privacy Policy'].map((item) => (
                            <li key={item}>
                                <a href="#" className="text-sm text-slate-400 hover:text-primary transition-colors flex items-center gap-2 group">
                                    <span className="size-1.5 rounded-full bg-white/10 group-hover:bg-primary transition-colors"></span>
                                    {item}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Newsletter */}
                <div className="space-y-6">
                    <h3 className="text-lg font-black uppercase tracking-widest text-white">Newsletter</h3>
                    <p className="text-sm text-slate-400">Join our newsletter to receive the latest updates on workout sessions and fitness tips.</p>
                    <div className="relative group">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-sm text-white focus:outline-none focus:border-primary transition-all pr-12 group-hover:bg-white/10"
                        />
                        <button className="absolute right-3 top-1/2 -translate-y-1/2 text-primary hover:scale-110 transition-transform">
                            <Mail size={22} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-xs text-slate-500 font-medium uppercase tracking-[0.2em]">
                    © 2024 FUZZYLOGY FITNESS CENTER. ALL RIGHTS RESERVED.
                </p>
                <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-slate-500">
                    <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
                    <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-primary transition-colors">Sitemap</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
