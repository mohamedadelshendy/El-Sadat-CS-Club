import { motion } from 'framer-motion';
import { AnimatedWord } from '../components/ui/AnimatedText';
import { useNavigate } from 'react-router-dom';

export default function ComingSoon() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen w-full bg-[#fdfdfd] flex flex-col items-center justify-center p-6 overflow-hidden relative">
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    transition={{ duration: 2 }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-zinc-100 rounded-full blur-[100px]"
                />
            </div>

            {/* Back to Home Button (Creative Slide) */}
            <motion.button
                initial="initial"
                whileHover="hover"
                onClick={() => navigate('/')}
                className="absolute top-8 left-8 md:top-12 md:left-12 z-50 group flex items-center gap-1 cursor-pointer"
            >
                <div className="relative flex items-center justify-center overflow-hidden">
                    <motion.span
                        variants={{
                            initial: { width: 0, opacity: 0, x: -10 },
                            hover: { width: "auto", opacity: 1, x: 0 }
                        }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="text-2xl font-light pb-1 whitespace-nowrap overflow-hidden"
                    >
                        ←
                    </motion.span>
                </div>

                <motion.span
                    variants={{
                        initial: { x: 0 },
                        hover: { x: 5 }
                    }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="text-sm md:text-base font-black tracking-[0.2em] uppercase text-zinc-900 group-hover:text-zinc-500 transition-colors"
                >
                    BACK HOME
                </motion.span>
            </motion.button>

            {/* Main Content */}
            <div className="relative z-10 flex flex-col items-center select-none">
                <div className="flex flex-col items-center gap-4">
                    <AnimatedWord
                        text="COMING"
                        el="h1"
                        className="text-[12vw] leading-[0.8] font-black tracking-tighter uppercase text-foreground"
                    />
                    <AnimatedWord
                        text="SOON"
                        el="h1"
                        className="text-[12vw] leading-[0.8] font-black tracking-tighter uppercase text-foreground"
                    />
                </div>

                {/* Subtle Text */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 0.4, y: 0 }}
                    transition={{ delay: 1.5, duration: 1.5 }}
                    className="mt-16 text-center"
                >
                    <p className="text-sm md:text-base font-medium tracking-[0.4em] uppercase text-foreground/60 font-mono">
                        Innovation is In Progress.
                    </p>
                </motion.div>
            </div>

            {/* Bottom Branding */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-12 left-0 right-0 flex justify-center"
            >
                <div className="flex flex-col items-center gap-4">
                    <img
                        src="https://res.cloudinary.com/dvc9eiqau/image/upload/v1766428021/SADAT_CS_oidiro.png"
                        alt="Sadat CS Club"
                        className="h-32 opacity-10 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                    />
                    <span className="text-[10px] font-bold tracking-widest uppercase font-mono opacity-20">
                        © 2026 Sadat Computer Science Club
                    </span>
                </div>
            </motion.div>
        </div>
    );
}
