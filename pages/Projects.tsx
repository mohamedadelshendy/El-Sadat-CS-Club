import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, X, ArrowRight } from 'lucide-react';
import Footer from '../components/layout/Footer';

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.3
        }
    }
};

const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
};

const dividerVariants: Variants = {
    hidden: { scaleX: 0, opacity: 0 },
    visible: {
        scaleX: 1,
        opacity: 1,
        transition: { duration: 1.5, ease: [0.22, 1, 0.36, 1] }
    }
};

export default function ProjectsPage() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();

    const menuVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: { delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }
        })
    };

    const LINKS = [
        { name: "HOME", href: "/" },
        { name: "ABOUT", href: "/#about" },
        { name: "EVENTS", href: "/events" },
        { name: "TEAM", href: "/team" },
        { name: "COMMUNITY", href: "/community" },
        { name: "CONTACT", href: "/#contact" }
    ];

    // Lock Body Scroll when Menu is Open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isMenuOpen]);

    return (
        <div className="bg-black min-h-screen text-white selection:bg-white selection:text-black font-sans">
            {/* Custom Header / Menu Button */}
            <div className="fixed top-0 left-0 w-full z-50 p-6 xl:p-8 flex justify-between items-center pointer-events-none">
                <div onClick={() => navigate('/')} className="cursor-pointer pointer-events-auto mix-blend-difference">
                    <img
                        src="https://res.cloudinary.com/dvc9eiqau/image/upload/v1766428021/SADAT_CS_oidiro.png"
                        alt="SADAT CS"
                        className="h-16 xl:h-24 w-auto object-contain hover:scale-105 transition-transform"
                    />
                </div>

                <button
                    onClick={() => setIsMenuOpen(true)}
                    className="pointer-events-auto bg-white text-black px-6 py-3 rounded-full flex items-center gap-3 font-black tracking-widest uppercase hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all group"
                >
                    <span className="text-xs xl:text-sm">MENU</span>
                    <div className="w-5 flex flex-col gap-[3px] items-end">
                        <div className="w-full h-[2px] bg-black group-hover:w-3/5 transition-all duration-300" />
                        <div className="w-3/5 h-[2px] bg-black group-hover:w-full transition-all duration-300" />
                        <div className="w-full h-[2px] bg-black group-hover:w-4/5 transition-all duration-300" />
                    </div>
                </button>
            </div>

            {/* Menu Overlay (Portalled) */}
            {createPortal(
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden"
                        >
                            <button
                                onClick={() => setIsMenuOpen(false)}
                                className="absolute top-6 right-6 xl:top-8 xl:right-8 p-4 hover:scale-110 hover:rotate-180 transition-all duration-300"
                            >
                                <X className="w-8 h-8 text-white" />
                            </button>

                            <div className="flex flex-col items-center gap-4 xl:gap-6">
                                {LINKS.map((link, i) => (
                                    <motion.a
                                        key={link.name}
                                        href={link.href}
                                        className="group relative flex items-center justify-center text-4xl xl:text-7xl font-black tracking-tighter cursor-pointer uppercase transition-transform hover:scale-105"
                                        custom={i}
                                        variants={menuVariants}
                                        initial="hidden"
                                        animate="visible"
                                        exit="hidden"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            setIsMenuOpen(false);
                                            if (link.href.startsWith('/#')) {
                                                const id = link.href.replace('/#', '');
                                                navigate('/', { state: { scrollTo: id } });
                                            } else {
                                                navigate(link.href);
                                            }
                                        }}
                                    >
                                        <span className="absolute right-full mr-4 xl:mr-8 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-white select-none">
                                            →
                                        </span>
                                        <span className="text-transparent bg-clip-text bg-white/50 group-hover:bg-white transition-colors duration-300">
                                            {link.name}
                                        </span>
                                        <span className="absolute left-full ml-4 xl:ml-8 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-white select-none">
                                            ←
                                        </span>
                                    </motion.a>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>,
                document.body
            )}

            {/* Hero Section */}
            <section className="min-h-screen flex flex-col justify-center px-6 xl:px-12 relative overflow-hidden">
                {/* Background Grid - Very Subtle */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

                <div className="container mx-auto max-w-5xl z-10">
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        {/* Page Title */}
                        <motion.h4 variants={itemVariants} className="font-mono text-xs xl:text-sm text-zinc-500 uppercase tracking-[0.3em] mb-12">
                            Build With Us
                        </motion.h4>

                        {/* Headline */}
                        <motion.h1 variants={itemVariants} className="text-5xl xl:text-8xl font-bold tracking-tighter leading-[0.9] text-white mb-12">
                            We’re Waiting for You<br />
                            <span className="text-zinc-500">to Build Projects Together</span>
                        </motion.h1>

                        {/* Animated Divider */}
                        <motion.div variants={dividerVariants} className="h-px bg-white/20 w-full mb-12 origin-left" />

                        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12">
                            {/* Supporting Text */}
                            <motion.div variants={itemVariants} className="xl:col-span-6">
                                <p className="text-xl xl:text-2xl text-zinc-400 font-light leading-relaxed">
                                    This is where ideas turn into systems — with people who care about learning and building.
                                </p>
                            </motion.div>

                            {/* CTAs */}
                            <motion.div variants={itemVariants} className="xl:col-span-6 flex flex-col xl:flex-row gap-6 items-start xl:justify-end">
                                <a
                                    href="https://forms.gle/LwbE6q2XZXr5sAXD7"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="group relative px-8 py-4 bg-white text-black font-bold uppercase tracking-widest overflow-hidden"
                                >
                                    <span className="relative z-10 flex items-center gap-2">
                                        Join the Club
                                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                                    </span>
                                    <div className="absolute inset-0 bg-zinc-200 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                                </a>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Secondary Section: How We Build */}
            <section className="py-32 px-6 xl:px-12 border-t border-white/10">
                <div className="container mx-auto max-w-5xl">
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-mono text-xs text-zinc-500 uppercase tracking-[0.3em] mb-16"
                    >
                        How We Build Together
                    </motion.h3>

                    <div className="grid grid-cols-1 xl:grid-cols-1 gap-0">
                        {[
                            { id: "01", text: "Learn by doing" },
                            { id: "02", text: "Build in teams" },
                            { id: "03", text: "Share knowledge" },
                            { id: "04", text: "Experiment freely" },
                            { id: "05", text: "Ship real ideas" }
                        ].map((item, i) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="group relative py-8 xl:py-12 transition-colors duration-500 cursor-default"
                            >
                                <div className="flex flex-col gap-4">
                                    <div className="flex items-center gap-4 xl:gap-8">
                                        <span className="opacity-0 -translate-x-8 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 text-white">
                                            <ArrowRight className="w-6 h-6 xl:w-8 xl:h-8" />
                                        </span>
                                        <h2 className="text-3xl xl:text-6xl font-bold uppercase tracking-tighter text-zinc-500 group-hover:text-white transition-colors duration-500 group-hover:translate-x-4 transform ease-out">
                                            {item.text}
                                        </h2>
                                    </div>
                                    <div className="h-[1px] bg-zinc-800 w-full group-hover:w-full transition-all duration-500 relative overflow-hidden">
                                        <div className="absolute inset-0 bg-white -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-out" />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final Statement */}
            <section className="py-48 px-6 text-center">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="space-y-4"
                >
                    <p className="text-zinc-500 font-mono text-xs uppercase tracking-[0.2em]">
                        Final Identity Statement
                    </p>
                    <h3 className="text-2xl md:text-4xl font-bold text-white tracking-tight">
                        The next project doesn’t exist yet.<br />
                        <span className="text-zinc-500">It starts with you.</span>
                    </h3>
                </motion.div>
            </section>

            <Footer />
        </div>
    );
}
