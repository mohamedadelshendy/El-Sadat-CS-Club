import { useState, useEffect, lazy, Suspense } from 'react';
import { createPortal } from 'react-dom';
import { AnimatedWord } from '../components/ui/AnimatedText';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import Footer from '../components/layout/Footer';

const Spline = lazy(() => import('@splinetool/react-spline'));

const TEAM_MEMBERS = [
    { name: "Mohamed Adel", role: "Web Developer", image: "https://res.cloudinary.com/dvc9eiqau/image/upload/v1768816547/Untitled_design_1_tkk5qo.png" },
    { name: "Ali Yousef", role: "Web Developer", image: "https://res.cloudinary.com/dvc9eiqau/image/upload/v1767053279/WhatsApp_Image_2025-12-30_at_2.06.38_AM_q1cnpx.jpg" }
];

export default function TeamPage() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();

    // Lock Body Scroll when Menu is Open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isMenuOpen]);

    // Menu Variants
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
        { name: "PROJECTS", href: "/projects" },
        { name: "EVENTS", href: "/events" },
        { name: "COMMUNITY", href: "/community" },
        { name: "CONTACT", href: "/#contact" }
    ];

    // Scroll Animations for Hero
    const { scrollY } = useScroll();
    const scale = useTransform(scrollY, [0, 300], [1, 0.9]);
    const borderRadius = useTransform(scrollY, [0, 300], [0, 40]);
    const opacity = useTransform(scrollY, [0, 500], [1, 0.5]);

    return (
        <div className="bg-black text-white min-h-screen selection:bg-purple-500/30 selection:text-purple-200 overflow-x-hidden">

            {/* Custom Header / Menu Button */}
            <div className="fixed top-0 left-0 w-full z-50 p-4 md:p-8 flex justify-between items-center pointer-events-none">
                <div onClick={() => navigate('/')} className="cursor-pointer pointer-events-auto mix-blend-difference">
                    <img
                        src="https://res.cloudinary.com/dvc9eiqau/image/upload/v1766428021/SADAT_CS_oidiro.png"
                        alt="SADAT CS"
                        className="h-16 md:h-24 w-auto object-contain hover:scale-105 transition-transform"
                    />
                </div>

                <button
                    onClick={() => setIsMenuOpen(true)}
                    className="pointer-events-auto bg-white text-black px-6 py-3 rounded-full flex items-center gap-3 font-black tracking-widest uppercase hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all group"
                >
                    <span className="text-xs md:text-sm">MENU</span>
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
                                className="absolute top-6 right-6 md:top-8 md:right-8 p-4 hover:scale-110 hover:rotate-180 transition-all duration-300"
                            >
                                <X className="w-8 h-8 text-white" />
                            </button>

                            <div className="flex flex-col items-center gap-4 md:gap-6">
                                {LINKS.map((link, i) => (
                                    <motion.a
                                        key={link.name}
                                        href={link.href}
                                        className="group relative flex items-center justify-center text-4xl md:text-7xl font-black tracking-tighter cursor-pointer uppercase transition-transform hover:scale-105"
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
                                        <span className="absolute right-full mr-4 md:mr-8 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-white select-none">
                                            →
                                        </span>
                                        <span className="text-transparent bg-clip-text bg-white/50 group-hover:bg-white transition-colors duration-300">
                                            {link.name}
                                        </span>
                                        <span className="absolute left-full ml-4 md:ml-8 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-white select-none">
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

            {/* Main Content Area - Spline Model + Text */}
            <motion.div
                style={{ scale, borderRadius, opacity }}
                className="w-full h-screen flex items-center justify-center overflow-hidden border border-transparent sticky top-0"
            >

                {/* 3D Model Background */}
                <div className="absolute inset-0 w-full h-full z-0 hidden md:block">
                    <Suspense fallback={null}>
                        <Spline scene="https://prod.spline.design/R2fQ69dC6Q-8YK5f/scene.splinecode" className="w-full h-full" />
                    </Suspense>
                    {/* Watermark Cover */}
                    <div className="absolute bottom-0 right-0 w-48 h-12 bg-black z-10 pointer-events-none" />
                    {/* Overlay to darken model slightly for text readability if needed */}
                    <div className="absolute inset-0 bg-black/20 pointer-events-none" />
                </div>

                {/* Text Overlay */}
                <div className="relative z-10 text-center pointer-events-none flex flex-col items-center justify-center">
                    <AnimatedWord
                        text="OUR TEAM"
                        el="h1"
                        className="text-4xl sm:text-5xl md:text-9xl font-black tracking-tighter uppercase text-white leading-none"
                        delay={0.5}
                    />
                </div>

                {/* Minimal Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="absolute bottom-12 left-1/2 -translate-x-1/2 text-[10px] font-mono tracking-[0.2em] text-white/50 animate-pulse pointer-events-none"
                >
                    SCROLL DOWN
                </motion.div>
            </motion.div>

            {/* Team Members Grid */}
            <section className="container mx-auto px-4 md:px-6 py-24 min-h-screen relative z-10">
                <div className="flex flex-wrap justify-center gap-8 max-w-5xl mx-auto">
                    {TEAM_MEMBERS.map((member, i) => (
                        <motion.div
                            key={member.name}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-10%" }}
                            transition={{ delay: i * 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                            className="group w-full max-w-md"
                        >
                            {/* Card Container */}
                            <div className="bg-zinc-900/30 border border-white/10 p-6 md:p-8 rounded-3xl backdrop-blur-sm hover:bg-zinc-900/50 hover:border-white/20 transition-all duration-500">

                                {/* Image Area */}
                                <div className="aspect-[4/5] w-full bg-zinc-800 rounded-2xl mb-8 overflow-hidden relative group-hover:shadow-2xl transition-all duration-500">
                                    {member.image ? (
                                        <img
                                            src={member.image}
                                            alt={member.name}
                                            className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
                                        />
                                    ) : (
                                        /* Placeholder */
                                        <div className="absolute inset-0 flex items-center justify-center text-zinc-600 font-mono text-xs uppercase tracking-widest">
                                            [Image_Slot]
                                        </div>
                                    )}

                                    {/* Scanline Effect */}
                                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out pointer-events-none" />
                                </div>

                                {/* Content */}
                                <div className="flex flex-col gap-2">
                                    <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-white group-hover:text-purple-200 transition-colors">
                                        {member.name}
                                    </h3>
                                    <div className="flex items-center gap-3">
                                        <div className="h-[1px] w-8 bg-zinc-600 group-hover:w-12 group-hover:bg-purple-500 transition-all duration-300" />
                                        <span className="font-mono text-xs text-zinc-400 uppercase tracking-widest">
                                            {member.role}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <Footer />
        </div>
    );
}
