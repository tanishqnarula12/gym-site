import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import {
    Play,
    ChevronRight,
    Search,
    MapPin,
    Clock,
    Users,
    Zap,
    CheckCircle2,
    Star,
    Quote,
    Instagram,
    Facebook,
    Twitter,
    ArrowRight,
    TrendingUp,
    Award,
    ShieldCheck
} from 'lucide-react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

const App = () => {
    const heroRef = useRef(null);
    const programsRef = useRef(null);
    const pricingRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            // Hero Animation
            gsap.from(".hero-content > *", {
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "power3.out"
            });

            // Sections Reveal
            const sections = document.querySelectorAll('.reveal-section');
            sections.forEach(section => {
                gsap.from(section, {
                    scrollTrigger: {
                        trigger: section,
                        start: "top 90%",
                        toggleActions: "play none none reverse"
                    },
                    y: 40,
                    opacity: 0,
                    duration: 0.7,
                    ease: "power2.out"
                });
            });

            // Cards Stagger
            gsap.from(".program-card", {
                scrollTrigger: {
                    trigger: ".programs-grid",
                    start: "top 85%",
                },
                y: 30,
                opacity: 0,
                duration: 0.6,
                stagger: 0.15,
                ease: "power2.out"
            });
        });

        return () => ctx.revert();
    }, []);

    return (
        <div className="bg-background-dark text-slate-100 selection:bg-primary selection:text-background-dark">
            <Navbar />

            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/60 to-transparent z-10"></div>
                    <div className="absolute inset-0 bg-background-dark/20 backdrop-blur-[2px] z-10"></div>
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                    >
                        <source src="/hero.mp4" type="video/mp4" />
                    </video>
                </div>

                <div className="hero-content relative z-10 container mx-auto px-6 text-center">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-xs font-black uppercase tracking-[0.3em] text-primary mb-8"
                    >
                        Elite Fitness Experience
                    </motion.span>
                    <h1 className="text-5xl md:text-8xl font-black leading-tight md:leading-none tracking-tighter mb-8 uppercase">
                        Level Up <br />
                        <span className="text-primary italic text-glow">Your Life</span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-lg text-slate-300 md:text-xl md:text-slate-400 mb-12 font-medium leading-relaxed drop-shadow-md">
                        Experience world-class trainers, state-of-the-art facilities, and a community that pushes you to your absolute limits.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <button className="btn-primary group">
                            Get Started Today
                            <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button className="btn-outline group">
                            <Play fill="currentColor" size={18} className="text-primary" />
                            Take a Tour
                        </button>
                    </div>
                </div>

            </section>

            {/* Stats Section */}
            <section className="reveal-section relative z-10 -mt-20 px-6 container mx-auto mb-32">
                <div className="glass-card grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 py-10">
                    {[
                        { label: 'Active Members', value: '15k+' },
                        { label: 'Expert Trainers', value: '45+' },
                        { label: 'Workout Programs', value: '120+' },
                        { label: 'Success Stories', value: '98%' },
                    ].map((stat, i) => (
                        <div key={i} className="text-center group">
                            <h4 className="text-4xl md:text-5xl font-black text-white mb-2 group-hover:text-primary transition-colors">{stat.value}</h4>
                            <p className="text-[10px] uppercase font-black tracking-widest text-slate-500">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Disciplines Section */}
            <section id="programs" className="section-padding overflow-hidden">
                <div className="container mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20 reveal-section">
                        <div className="max-w-xl">
                            <span className="text-primary font-black uppercase tracking-widest text-sm mb-4 block">Our Disciplines</span>
                            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
                                Train Like a <span className="text-primary italic">Professional</span>
                            </h2>
                        </div>
                        <p className="text-slate-400 max-w-sm mb-2 font-medium">
                            We offer a wide range of specialized programs designed for all fitness levels and goals.
                        </p>
                    </div>

                    <div className="programs-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { title: 'Boxing', subtitle: 'Power & Technique', img: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&q=60&w=600' },
                            { title: 'HIIT', subtitle: 'High Intensity', img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=60&w=600' },
                            { title: 'Strength', subtitle: 'Push Your Limits', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=60&w=600' },
                            { title: 'Yoga', subtitle: 'Mind & Body', img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=60&w=600' },
                        ].map((program, i) => (
                            <div key={i} className="program-card group relative h-[500px] overflow-hidden rounded-3xl cursor-pointer">
                                <img
                                    src={program.img}
                                    alt={program.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/20 to-transparent"></div>
                                <div className="absolute bottom-10 left-8 right-8 transition-transform duration-500 group-hover:-translate-y-2">
                                    <h4 className="text-3xl font-black text-white uppercase italic mb-1">{program.title}</h4>
                                    <p className="text-primary font-bold uppercase tracking-widest text-xs mb-6">{program.subtitle}</p>
                                    <button className="flex items-center gap-2 text-white font-black text-sm uppercase tracking-widest group/btn">
                                        Learn More
                                        <ArrowRight size={16} className="text-primary transition-transform group-hover/btn:translate-x-2" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="bg-neutral-dark/30 py-32 overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="reveal-section relative">
                            <div className="absolute -top-10 -left-10 size-40 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
                            <h3 className="text-primary font-black uppercase tracking-widest text-sm mb-6">Why Choose Us</h3>
                            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-10 leading-[0.95]">
                                WE ARE THE <br /> <span className="text-primary italic">BEST IN CLASS</span>
                            </h2>
                            <div className="space-y-10">
                                {[
                                    { icon: Zap, title: "Modern Equipment", desc: "Access the latest technology in fitness machines and performance tracking gadgets." },
                                    { icon: Award, title: "Certified Trainers", desc: "Our team consists of elite athletes and certified professionals dedicated to your growth." },
                                    { icon: ShieldCheck, title: "Premium Facilities", desc: "Enjoy luxury locker rooms, recovery zones, and a world-class training environment." },
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-6 group">
                                        <div className="size-14 shrink-0 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform group-hover:bg-primary group-hover:text-background-dark duration-500">
                                            <item.icon size={28} />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-black text-white uppercase italic mb-2 tracking-tighter">{item.title}</h4>
                                            <p className="text-slate-400 leading-relaxed text-sm font-medium">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative group reveal-section">
                            <div className="absolute inset-0 bg-primary/20 rounded-[3rem] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                            <img
                                src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&q=60&w=1200"
                                alt="Gym Interior"
                                className="relative rounded-[3rem] w-full aspect-[4/5] object-cover shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000 cursor-none"
                            />
                            <div className="absolute -bottom-10 -right-10 glass-card p-8 animate-bounce transition-all duration-700 hover:scale-110 cursor-pointer">
                                <div className="flex items-center gap-4">
                                    <div className="size-16 rounded-full bg-primary flex items-center justify-center text-background-dark shadow-[0_0_20px_var(--primary-glow)]">
                                        <Play fill="currentColor" size={24} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-black uppercase tracking-widest text-slate-500">Play Reel</p>
                                        <p className="text-white font-black uppercase italic tracking-tighter">Life at Fuzzylogy</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Trainers */}
            <section id="trainers" className="section-padding bg-background-dark overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20 reveal-section">
                        <div className="max-w-xl">
                            <span className="text-primary font-black uppercase tracking-widest text-sm mb-4 block">Meet the Elite</span>
                            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
                                OUR <span className="text-primary italic">MASTER TRAINERS</span>
                            </h2>
                        </div>
                        <button className="flex items-center gap-3 text-white font-black text-sm uppercase tracking-widest group">
                            View All Coaches
                            <div className="size-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:text-background-dark transition-all duration-300">
                                <ArrowRight size={18} />
                            </div>
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            { name: 'Sarah J.', role: 'Head of Dance', img: 'https://images.unsplash.com/photo-1548690312-e3b507d17a47?auto=format&fit=crop&q=60&w=600', slug: 'sarah' },
                            { name: 'Mike Chen', role: 'MMA Specialist', img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fe?auto=format&fit=crop&q=60&w=600', slug: 'mike' },
                            { name: 'Alex Rivera', role: 'Strength & Conditioning', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=60&w=600', slug: 'alex' },
                        ].map((trainer, i) => (
                            <div key={i} className="group relative h-[600px] rounded-[2rem] overflow-hidden reveal-section">
                                <img
                                    src={trainer.img}
                                    alt={trainer.name}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent opacity-80"></div>

                                <div className="absolute bottom-10 left-10 right-10">
                                    <div className="flex flex-col gap-1 mb-6">
                                        <h4 className="text-3xl font-black text-white uppercase italic tracking-tighter leading-none">{trainer.name}</h4>
                                        <p className="text-primary font-black uppercase tracking-[0.2em] text-[10px]">{trainer.role}</p>
                                    </div>

                                    <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                                        {[Instagram, Facebook, Twitter].map((Icon, j) => (
                                            <a key={j} href="#" className="size-10 bg-white/5 backdrop-blur-md rounded-xl flex items-center justify-center text-white hover:bg-primary hover:text-background-dark transition-all">
                                                <Icon size={18} />
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section-padding bg-neutral-dark/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 size-96 bg-primary/5 rounded-full blur-[120px]"></div>
                <div className="container mx-auto px-6">
                    <div className="flex flex-col items-center text-center mb-24 reveal-section">
                        <Quote className="text-primary mb-8 animate-pulse" size={60} strokeWidth={1} />
                        <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter max-w-4xl leading-[0.9]">
                            REAL STORIES FROM <br /><span className="text-primary italic">REAL MEMBERS</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { name: 'John Doe', role: 'Business Exec', text: '“Fuzzylogy changed my perspective on fitness. The community and trainers actually care about your progress.”' },
                            { name: 'Sarah Williams', role: 'Artist', text: '“The facility is world-class. I love the recovery zones after a heavy lifting session. It’s my second home.”' },
                            { name: 'Mike Johnson', role: 'Professional Athlete', text: '“High energy, high performance. Best gym in the city, hands down. The equipment here is absolute top tier.”' },
                        ].map((item, i) => (
                            <div key={i} className="glass-card p-12 hover:border-primary/40 transition-all duration-500 group reveal-section">
                                <div className="flex gap-1 mb-8">
                                    {[...Array(5)].map((_, j) => <Star key={j} size={16} className="text-primary fill-primary" />)}
                                </div>
                                <p className="text-xl font-medium text-slate-300 italic mb-10 leading-relaxed group-hover:text-white transition-colors">
                                    {item.text}
                                </p>
                                <div className="flex items-center gap-4">
                                    <div className="size-12 rounded-full bg-slate-800 border-2 border-primary/20"></div>
                                    <div>
                                        <h5 className="font-black uppercase italic text-white leading-none mb-1">{item.name}</h5>
                                        <p className="text-[10px] uppercase font-black tracking-widest text-primary">{item.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="section-padding flex flex-col items-center">
                <div className="text-center mb-20 reveal-section">
                    <span className="text-primary font-black uppercase tracking-widest text-sm mb-4 block">Pricing Plans</span>
                    <h2 className="text-5xl md:text-7xl font-black underline decoration-primary/30 decoration-8 underline-offset-8">CHOOSE YOUR PACK</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 container mx-auto">
                    {[
                        { name: 'Starter', price: '1,499', features: ['Access to 1 home center', '2 Group classes per week', 'Standard equipment', 'Access to lockers'] },
                        { name: 'Pro', price: '2,999', features: ['All home centers', 'Unlimited group classes', '2 PT Sessions / Mo', 'Towel service'], popular: true },
                        { name: 'Elite', price: '4,999', features: ['All global centers', 'Unlimited everything', 'Weekly PT Session', 'Nutrition consultancy'] },
                    ].map((plan, i) => (
                        <div
                            key={i}
                            className={`luxury-card p-10 flex flex-col gap-8 group reveal-section ${plan.popular ? 'border-primary/50 bg-primary/5 scale-105' : ''}`}
                        >
                            {plan.popular && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-primary text-background-dark text-[10px] font-black px-4 py-1.5 rounded-b-xl uppercase tracking-[0.2em]">
                                    Most Popular
                                </div>
                            )}
                            <div>
                                <h4 className="text-2xl font-black text-white uppercase italic mb-4">{plan.name}</h4>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-6xl font-black tracking-tighter text-white">₹{plan.price}</span>
                                    <span className="text-slate-500 font-bold uppercase text-xs">/month</span>
                                </div>
                            </div>
                            <ul className="space-y-4">
                                {plan.features.map((feature, j) => (
                                    <li key={j} className="flex items-center gap-3 text-slate-400 text-sm">
                                        <CheckCircle2 size={18} className="text-primary shrink-0" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <button className={`w-full py-4 rounded-xl font-black uppercase tracking-widest transition-all ${plan.popular ? 'bg-primary text-background-dark shadow-[0_0_20px_var(--primary-glow)]' : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
                                }`}>
                                Select Plan
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* Locations */}
            <section id="locations" className="section-padding bg-neutral-dark/50">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="reveal-section">
                            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8 leading-[0.95]">
                                WE ARE <br /> <span className="text-primary italic text-glow">WHEREVER YOU ARE</span>
                            </h2>
                            <div className="relative mb-12">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                <input
                                    type="text"
                                    placeholder="Find a center near you..."
                                    className="w-full bg-background-dark border border-white/5 rounded-2xl py-5 pl-14 pr-6 focus:outline-none focus:border-primary transition-all text-white placeholder:text-slate-600 font-bold uppercase tracking-widest text-sm"
                                />
                            </div>
                            <div className="space-y-4">
                                {['Downtown Elite Center', 'Brooklyn Powerhouse', 'Westside Training Zone'].map((loc, i) => (
                                    <div key={i} className="glass-card hover:bg-white/10 transition-colors cursor-pointer group">
                                        <div className="flex gap-6 items-center">
                                            <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background-dark transition-colors duration-500">
                                                <MapPin size={24} />
                                            </div>
                                            <div>
                                                <h4 className="text-white font-black uppercase italic tracking-widest">{loc}</h4>
                                                <p className="text-slate-500 text-xs font-bold uppercase">Open Daily: 5AM - 11PM</p>
                                            </div>
                                            <ChevronRight className="ml-auto text-slate-700 group-hover:text-primary transition-transform group-hover:translate-x-2" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="reveal-section h-[600px] rounded-[3rem] overflow-hidden relative shadow-2xl border-2 border-white/5">
                            <img
                                src="https://images.unsplash.com/photo-1518611012118-29a8d63ce0c2?auto=format&fit=crop&q=60&w=1200"
                                alt="Location Map"
                                className="w-full h-full object-cover grayscale opacity-50 contrast-[1.2]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background-dark to-transparent"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="size-20 bg-primary/20 backdrop-blur-xl rounded-full flex items-center justify-center animate-ping"></div>
                                <div className="absolute size-6 bg-primary rounded-full shadow-[0_0_20px_var(--primary-glow)]"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding text-center overflow-hidden">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    className="container mx-auto glass-card py-24 relative overflow-hidden group"
                >
                    <div className="absolute -top-40 -right-40 size-80 bg-primary/20 rounded-full blur-[100px] group-hover:bg-primary/30 transition-all duration-1000"></div>
                    <div className="relative z-10">
                        <h2 className="text-5xl md:text-8xl font-black mb-8 uppercase italic leading-none">
                            READY TO <br /> <span className="text-primary text-glow">REWRITE YOUR STORY?</span>
                        </h2>
                        <p className="max-w-xl mx-auto text-slate-400 mb-12 font-medium">
                            Join the Fuzzylogy community today and get a 7-day free trial pass. No commitments, just pure performance.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 md:gap-12 mt-8">
                            <button className="btn-primary px-12 py-5 text-lg">
                                JOIN NOW
                            </button>
                            <button className="btn-outline px-12 py-5 text-lg">
                                CONTACT US
                            </button>
                        </div>
                    </div>
                </motion.div>
            </section>

            <Footer />
        </div>
    );
};

export default App;
