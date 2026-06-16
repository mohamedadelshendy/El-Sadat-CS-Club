import { SiLinkedin, SiYoutube, SiInstagram, SiTelegram } from 'react-icons/si';
import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';

const footerLinks = [
    { label: "HOME", href: "/", type: "anchor" },
    { label: "ABOUT", href: "/#about", type: "anchor" },
    { label: "Projects", href: "/projects", type: "anchor" },
    { label: "EVENTS", href: "/events", type: "anchor" },
    { label: "Team", href: "/team", type: "anchor" },
    { label: "Community", href: "/community", type: "anchor" },
    { label: "Contact", href: "/#contact", type: "anchor" },
];

export default function Footer() {
    const location = useLocation();
    const navigate = useNavigate();
    const isHome = location.pathname === "/";

    const handleNavigation = (e: React.MouseEvent, item: typeof footerLinks[0]) => {
        e.preventDefault();

        if (item.type === "placeholder") return;

        if (item.type === "anchor") {
            if (item.href === "/coming-soon") {
                navigate("/coming-soon");
                window.scrollTo({ top: 0, behavior: 'instant' });
                return;
            }

            if (item.href === "/team" || item.href === "/events" || item.href === "/projects" || item.href === "/community") {
                navigate(item.href);
                window.scrollTo({ top: 0, behavior: 'instant' });
                return;
            }

            if (isHome) {
                const id = item.href.replace("/#", "").replace("/", "");
                if (id === "") {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                    const element = document.getElementById(id);
                    if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                    }
                }
            } else {
                const id = item.href.replace("/#", "").replace("/", "");
                if (id === "") {
                    navigate("/");
                    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
                } else {
                    navigate("/", { state: { scrollTo: id } });
                }
            }
        }
    };

    const socialLinks = [
        { Icon: SiLinkedin, href: "https://linkedin.com", color: "#0077B5", label: "LinkedIn" },
        { Icon: SiYoutube, href: "https://youtube.com", color: "#FF0000", label: "YouTube" },
        { Icon: SiInstagram, href: "https://www.instagram.com/sadatcs_club?igsh=MWF4cWZ5b2Vha3Y1OQ==", color: "#E1306C", label: "Instagram" },
        { Icon: SiTelegram, href: "https://telegram.org", color: "#26A5E4", label: "Telegram" },
    ];

    const isSimpleFooter = location.pathname === '/events' || location.pathname === '/projects' || location.pathname === '/team' || location.pathname === '/community';

    if (isSimpleFooter) {
        return (
            <footer className="w-full py-8 bg-black text-white border-t border-white/5">
                <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                    {/* Left: Branding */}
                    <div className="flex flex-col gap-4 text-center md:text-left items-center md:items-start">
                        <motion.img
                            src="https://res.cloudinary.com/dvc9eiqau/image/upload/v1766428021/SADAT_CS_oidiro.png"
                            alt="SCSC Logo"
                            className="h-12 md:h-16 w-auto object-contain opacity-100 hover:opacity-80 transition-opacity"
                            whileHover={{ scale: 1.05 }}
                        />
                        <span className="text-[10px] font-mono tracking-widest text-zinc-600 uppercase">
                            © 2026 SCSC — ALL RIGHTS RESERVED
                        </span>
                    </div>

                    {/* Right: Socials (Minimal) */}
                    <div className="flex items-center gap-4">
                        {socialLinks.map((social, index) => (
                            <motion.a
                                key={index}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-zinc-600 hover:text-white transition-colors"
                                whileHover={{
                                    y: -2,
                                    scale: 1.1,
                                    color: social.color
                                }}
                                transition={{ type: "spring", stiffness: 300, damping: 10 }}
                            >
                                <social.Icon className="w-5 h-5" />
                            </motion.a>
                        ))}
                    </div>
                </div>
            </footer>
        );
    }

    return (
        <footer className="w-full relative pt-12 pb-8 overflow-hidden font-sans bg-zinc-950 text-white">

            {/* Innovative Background - Ambient Aurora & Grid */}
            <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
                {/* Dark Aurora Blobs */}
                <motion.div
                    className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-zinc-800/20 rounded-full blur-[120px]"
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div
                    className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-zinc-900/40 rounded-full blur-[100px]"
                    animate={{
                        scale: [1, 1.3, 1],
                        x: [0, -50, 0],
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />

                {/* Subtle Grid Pattern */}
                <div className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
                        backgroundSize: '40px 40px'
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/80" />
            </div>

            {/* Premium Glass Card - Compact Edition */}
            <div className="container mx-auto px-6 relative z-10">

                {/* Premium Glass Card - Compact Edition */}
                <div className="w-full max-w-4xl mx-auto bg-zinc-900/40 backdrop-blur-2xl border border-white/5 rounded-[2.5rem] p-6 xl:p-10 relative overflow-hidden group">

                    {/* Inner Glow */}
                    <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />

                    <div className="relative z-10 flex flex-col items-center text-center gap-6 xl:gap-8">

                        {/* 1. Logos (Smaller) */}
                        <div className="flex justify-center items-center gap-6 xl:gap-8">
                            <motion.img
                                src="https://res.cloudinary.com/dvc9eiqau/image/upload/v1766428021/SADAT_CS_oidiro.png"
                                alt="SCSC Logo 1"
                                className="h-28 xl:h-44 object-contain drop-shadow-2xl opacity-90 hover:opacity-100 transition-opacity"
                                whileHover={{ scale: 1.05 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            />
                            <div className="w-px h-20 bg-white/10 hidden xl:block" />
                            <motion.img
                                src="https://res.cloudinary.com/dvc9eiqau/image/upload/v1766428765/SADAT_CS_1_hylemf.png"
                                alt="SCSC Logo 2"
                                className="h-28 xl:h-44 object-contain drop-shadow-2xl opacity-90 hover:opacity-100 transition-opacity"
                                whileHover={{ scale: 1.05 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            />
                        </div>

                        {/* 2. Navigation (Compact) */}
                        <div className="flex flex-wrap justify-center gap-y-3 gap-x-6 xl:gap-x-8">
                            {footerLinks.map((link, i) => (
                                <motion.a
                                    key={i}
                                    href={link.href}
                                    onClick={(e) => handleNavigation(e, link)}
                                    className={`relative text-xs xl:text-sm font-medium tracking-widest text-zinc-400 hover:text-white transition-colors uppercase cursor-pointer py-1`}
                                    initial="initial"
                                    whileHover="hover"
                                >
                                    <span>{link.label}</span>
                                    <motion.span
                                        className="absolute bottom-0 left-0 w-full h-px bg-white"
                                        variants={{
                                            initial: { scaleX: 0, originX: 0.5 },
                                            hover: { scaleX: 1, originX: 0.5 }
                                        }}
                                        transition={{ duration: 0.3, ease: "easeOut" }}
                                    />
                                </motion.a>
                            ))}
                        </div>

                        {/* 3. Socials & Meta (Combined Row for Compactness) */}
                        <div className="flex flex-col xl:flex-row items-center gap-6 xl:gap-8 w-full justify-center">
                            {/* Socials */}
                            <div className="flex gap-6 items-center"> {/* Increased gap for labels */}
                                {socialLinks.map((social, index) => (
                                    <motion.a
                                        key={index}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group relative flex flex-col items-center justify-center p-2"
                                        initial="initial"
                                        whileHover="hover"
                                    >
                                        <motion.div
                                            className="p-4 rounded-2xl bg-white/5 border border-white/5 transition-colors duration-300 relative z-10"
                                            variants={{
                                                initial: { rotate: 0, scale: 1, backgroundColor: "rgba(255,255,255,0.05)", borderColor: "rgba(255,255,255,0.05)" },
                                                hover: {
                                                    rotate: 360,
                                                    scale: 1.1,
                                                    backgroundColor: `${social.color}20`,
                                                    borderColor: `${social.color}50`
                                                }
                                            }}
                                            transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
                                        >
                                            <social.Icon
                                                className="w-6 h-6 text-white/70 transition-colors duration-300 group-hover:text-[var(--hover-color)]"
                                                style={{ '--hover-color': social.color } as any}
                                            />
                                        </motion.div>

                                        {/* Hover Label */}
                                        <motion.span
                                            className="absolute -bottom-9 text-[10px] font-bold tracking-widest uppercase text-white/50 whitespace-nowrap pointer-events-none"
                                            variants={{
                                                initial: { opacity: 0, y: -5, scale: 0.8 },
                                                hover: { opacity: 1, y: 0, scale: 1, color: social.color }
                                            }}
                                            transition={{ duration: 0.2, ease: "easeOut" }}
                                        >
                                            {social.label}
                                        </motion.span>
                                    </motion.a>
                                ))}
                            </div>

                            {/* Copyright / Info (Compact) */}
                            <div className="flex flex-col xl:flex-row gap-2 xl:gap-4 opacity-40 text-[10px] font-mono tracking-wider uppercase text-center xl:text-left">
                                <span>counselor@stemelsadat.moe.edu.eg</span>
                                <span className="hidden xl:block">|</span>
                                <span>© 2026 SCSC</span>
                            </div>
                        </div>


                    </div>
                </div>
            </div>
        </footer>
    );
}
