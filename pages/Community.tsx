import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import ChatRoom from '../components/community/ChatRoom';
import Footer from '../components/layout/Footer';

export default function CommunityPage() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isFullScreen, setIsFullScreen] = useState(false);
    const navigate = useNavigate();

    // Menu logic
    useEffect(() => {
        if (isMenuOpen || isFullScreen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMenuOpen, isFullScreen]);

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
        { name: "TEAM", href: "/team" },
        { name: "CONTACT", href: "/#contact" }
    ];

    return (
        // APP SHELL: Scrollable Page Container
        <div className={`${isFullScreen ? 'h-screen overflow-hidden' : 'min-h-[115vh] overflow-x-hidden'} w-full bg-black text-white selection:bg-white/20 selection:text-white font-sans flex flex-col`}>

            {/* --- 1. HEADER AREA --- */}
            <div className="relative z-[200] p-4 xl:p-8 flex justify-between items-center w-full bg-black border-b border-white/5 shrink-0">
                <div onClick={() => navigate('/')} className="cursor-pointer hover:opacity-80 transition-opacity">
                    <img
                        src="https://res.cloudinary.com/dvc9eiqau/image/upload/v1766428021/SADAT_CS_oidiro.png"
                        alt="SADAT CS"
                        className="h-12 xl:h-20 w-auto object-contain"
                    />
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setIsMenuOpen(true)}
                        className="pointer-events-auto bg-white/5 border border-white/10 backdrop-blur-md text-white px-4 py-2 xl:px-6 xl:py-3 rounded-full flex items-center gap-2 xl:gap-3 font-black tracking-widest uppercase hover:bg-white/10 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] transition-all group"
                    >
                        <span className="text-[10px] xl:text-sm">MENU</span>
                        <div className="w-5 flex flex-col gap-[3px] items-end">
                            <div className="w-full h-[2px] bg-white group-hover:w-3/5 transition-all duration-300" />
                            <div className="w-3/5 h-[2px] bg-white group-hover:w-full transition-all duration-300" />
                            <div className="w-full h-[2px] bg-white group-hover:w-4/5 transition-all duration-300" />
                        </div>
                    </button>
                </div>
            </div>

            {/* --- 2. MAIN CONTENT AREA --- */}
            {/* Force height to be almost full screen so footer is pushed down */}
            {/* --- 2. MAIN CONTENT AREA --- */}
            <main className="relative w-full flex flex-col flex-1 min-h-0">
                {/* Background Ambient */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px]" />
                </div>

                {/* Chat Container - Fills available vertical space */}
                {/* Chat Container - Fixed Height for Internal Scrolling */}
                <div className={`${isFullScreen ? 'fixed inset-0 z-[9999] h-screen w-screen bg-black overscroll-none touch-none' : 'h-[calc(100vh-80px)] xl:h-[calc(100vh-100px)] w-full max-w-6xl mx-auto px-0 pb-0 pt-0 xl:pt-0 xl:px-6 xl:pb-0 relative z-20'} flex flex-col transition-all duration-300`}>
                    <ChatRoom
                        onOpenMenu={() => setIsMenuOpen(true)}
                        isFullScreen={isFullScreen}
                        setIsFullScreen={setIsFullScreen}
                    />
                </div>
            </main>

            {/* --- 3. FOOTER AREA (Scroll to see) --- */}
            <div className="shrink-0 z-40 bg-black">
                <Footer />
            </div>

            {/* --- OVERLAYS --- */}

            {/* Menu Overlay */}
            {createPortal(
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[300] bg-black flex flex-col items-center justify-center overflow-hidden"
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
        </div>
    );
}
