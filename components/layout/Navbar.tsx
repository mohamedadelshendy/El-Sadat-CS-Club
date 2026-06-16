import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function Navbar() {
    const { scrollY } = useScroll();

    // Scroll-linked width transformation (Keep this for the "floating deck" feel)
    const width = useTransform(scrollY, [0, 200], ["95%", "70%"]);

    const [isOpen, setIsOpen] = useState(false);
    const [hoveredTab, setHoveredTab] = useState<string | null>(null);
    const [isLearningMode, setIsLearningMode] = useState(false);

    const location = useLocation();
    const navigate = useNavigate();

    const isHome = location.pathname === "/";

    useEffect(() => {
        const handleModeChange = (e: CustomEvent) => {
            if (e.detail?.mode === 'learning') {
                setIsLearningMode(true);
            } else {
                setIsLearningMode(false);
            }
        };

        window.addEventListener('navbar-mode-change', handleModeChange as EventListener);
        return () => window.removeEventListener('navbar-mode-change', handleModeChange as EventListener);
    }, []);

    const menuItems = [
        { name: 'About', path: '/#about', type: "anchor" },
        { name: 'Events', path: '/events', type: "anchor" },
        { name: "Projects", path: "/projects", type: "anchor" },
        { name: "Team", path: "/team", type: "anchor" },
        { name: "Community", path: "/community", type: "anchor" },
        { name: "Contact", path: "/#contact", type: "anchor" }
    ];

    const handleNavigation = (e: React.MouseEvent, item: typeof menuItems[0]) => {
        e.preventDefault();

        if (item.type === "anchor") {
            if (item.path === "/coming-soon") { navigate("/coming-soon"); window.scrollTo({ top: 0, behavior: 'instant' }); return; }
            if (item.path === "/events") { navigate("/events"); window.scrollTo({ top: 0, behavior: 'instant' }); return; }
            if (item.path === "/projects") { navigate("/projects"); window.scrollTo({ top: 0, behavior: 'instant' }); return; }
            if (item.path === "/team") { navigate("/team"); window.scrollTo({ top: 0, behavior: 'instant' }); return; }
            if (item.path === "/community") { navigate("/community"); window.scrollTo({ top: 0, behavior: 'instant' }); return; }

            if (isHome) {
                const id = item.path.replace("/#", "");
                const element = document.getElementById(id);
                if (element) { element.scrollIntoView({ behavior: 'smooth' }); }
            } else {
                const id = item.path.replace("/#", "");
                navigate("/", { state: { scrollTo: id } });
            }
        }
    };

    // Dynamic Styles based on Mode
    // We define this OUTSIDE the return statement to fix syntax errors
    const navVariants = {
        default: {
            backgroundColor: "rgba(225, 225, 230, 0.25)",
            backdropFilter: "blur(12px)",
            borderColor: "rgba(255, 255, 255, 0.3)",
            boxShadow: "0 15px 40px -10px rgba(0,0,0,0.1)",
            color: "#000"
        },
        learning: {
            backgroundColor: "rgba(20, 20, 20, 0.6)", // Dark Glass
            backdropFilter: "blur(16px)",
            borderColor: "rgba(255, 255, 255, 0.1)",
            boxShadow: "0 15px 40px -10px rgba(0,0,0,0.5)",
            color: "#fff"
        }
    };

    return (
        <>
            <motion.nav
                key="full-navbar"
                initial={false}
                animate={isLearningMode ? "learning" : "default"}
                variants={navVariants}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                style={{ width }} // Width still scales with scroll
                className={cn(
                    "fixed top-4 xl:top-6 left-0 right-0 mx-auto z-[200] flex items-center justify-between",
                    // Creative: Floating Glass Deck
                    "rounded-full px-2 py-2 xl:min-w-[600px] border ring-1 ring-black/5 overflow-hidden"
                )}
            >
                {/* Logo Section */}
                <div className={cn("pl-4 pr-6 border-r transition-colors duration-300", isLearningMode ? "border-white/10" : "border-black/10")}>
                    <Link to="/" className="flex items-center" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                        <img
                            src="https://res.cloudinary.com/dvc9eiqau/image/upload/v1766428021/SADAT_CS_oidiro.png"
                            alt="Sadat CS Club Logo"
                            // Invert logo color or brightness for dark mode if needed, or rely on it being visible
                            className={cn("h-12 xl:h-16 w-auto object-contain hover:scale-110 transition-transform duration-300", isLearningMode && "brightness-0 invert")}
                        />
                    </Link>
                </div>

                {/* Desktop Menu */}
                <div
                    className="hidden xl:flex items-center gap-1 px-2"
                    onMouseLeave={() => setHoveredTab(null)}
                >
                    {menuItems.map((item) => (
                        <Link
                            key={item.name}
                            to={item.path}
                            className="relative"
                        >
                            <motion.div
                                initial="initial"
                                whileHover="hover"
                                className={cn(
                                    "relative px-4 py-2 text-base font-bold transition-colors rounded-full z-10 block overflow-hidden cursor-pointer",
                                    // Text Color Logic
                                    isLearningMode
                                        ? (hoveredTab === item.name ? "text-white" : "text-white/60 hover:text-white")
                                        : (hoveredTab === item.name ? "text-black" : "text-zinc-800 hover:text-black")
                                )}
                                onMouseEnter={() => setHoveredTab(item.name)}
                                onClick={(e) => handleNavigation(e, item)}
                            >
                                <div className="relative z-10 flex flex-col items-center">
                                    <motion.span
                                        variants={{ initial: { y: 0 }, hover: { y: "-150%" } }}
                                        transition={{ duration: 0.2, ease: "easeInOut" }} // Faster
                                    >
                                        {item.name}
                                    </motion.span>
                                    <motion.span
                                        className="absolute inset-0"
                                        variants={{ initial: { y: "150%" }, hover: { y: 0 } }}
                                        transition={{ duration: 0.2, ease: "easeInOut" }} // Faster
                                    >
                                        {item.name}
                                    </motion.span>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>

                {/* Right Action Button (Desktop) */}
                <div className={cn("hidden xl:block pl-6 pr-2 border-l transition-colors duration-300", isLearningMode ? "border-white/10" : "border-black/10")}>
                    <motion.button
                        onClick={() => {
                            window.open("https://forms.gle/LwbE6q2XZXr5sAXD7", "_blank");
                        }}
                        initial="initial"
                        whileHover="hover"
                        className={cn(
                            "group relative px-8 py-2.5 rounded-full text-sm font-black uppercase tracking-wider overflow-hidden transition-colors duration-300",
                            isLearningMode ? "bg-white text-black" : "bg-black text-white"
                        )}
                    >
                        <div className="relative z-10 flex items-center justify-center overflow-hidden">
                            <motion.span
                                variants={{
                                    initial: { y: 0 },
                                    hover: { y: "-150%" }
                                }}
                                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                className="block"
                            >
                                Join
                            </motion.span>
                            <motion.span
                                variants={{
                                    initial: { y: "150%" },
                                    hover: { y: 0 }
                                }}
                                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                className="absolute inset-0 flex items-center justify-center"
                            >
                                <ArrowRight className="w-4 h-4" />
                            </motion.span>
                        </div>
                    </motion.button>
                </div>

                {/* Mobile Hamburger */}
                <div className="xl:hidden pr-4 flex items-center">
                    <button
                        className={cn("p-2 transition-colors", isLearningMode ? "text-white" : "text-black")}
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 bg-black/90 backdrop-blur-2xl z-[250] flex flex-col items-center justify-center"
                    >
                        <div className="absolute top-8 right-8">
                            <button
                                onClick={() => setIsOpen(false)}
                                className="text-white/50 hover:text-white transition-colors p-2"
                            >
                                <X className="w-8 h-8" />
                            </button>
                        </div>

                        {menuItems.map((item, i) => (
                            <motion.div
                                key={item.name}
                                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{ delay: 0.1 + i * 0.1, type: "spring" }}
                            >
                                <a
                                    href={item.path}
                                    className="text-4xl font-black uppercase tracking-tighter my-6 block text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 hover:to-white transition-all"
                                    onClick={(e) => {
                                        handleNavigation(e, item);
                                        setIsOpen(false);
                                    }}
                                >
                                    {item.name}
                                </a>
                            </motion.div>
                        ))}

                        <motion.button
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            onClick={() => {
                                setIsOpen(false);
                                const event = new CustomEvent('openJoinPopup');
                                window.dispatchEvent(event);
                            }}
                            className="mt-8 px-8 py-3 bg-white text-black rounded-full font-bold uppercase tracking-widest text-sm"
                        >
                            Join The Club
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
