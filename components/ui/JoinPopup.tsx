import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { createPortal } from 'react-dom';
import { X, Check, ArrowRight } from 'lucide-react';

interface JoinPopupProps {
    isOpen: boolean;
    onClose: () => void;
}

const contentVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { type: "spring", stiffness: 300, damping: 24 }
    }
};

export default function JoinPopup({ isOpen, onClose }: JoinPopupProps) {

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Container for centering */}
                    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={onClose}
                            className="absolute inset-0 bg-black/40 backdrop-blur-sm cursor-pointer"
                        />

                        {/* Modal Wrapper for Layout */}
                        <div className="relative">

                            {/* Rotating Shadow Effect (Soft, not thick) */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="absolute -inset-[3px] z-0 rounded-2xl overflow-hidden pointer-events-none mix-blend-multiply"
                            >
                                {/* Single Color Rotating Shadow (Black/Theme) */}
                                <motion.div
                                    className="absolute inset-[-50%]"
                                    style={{
                                        // Radiant Pink/Purple Shine
                                        backgroundImage: 'conic-gradient(from 0deg, transparent 0%, transparent 60%, #a855f7 80%, #ec4899 100%)',
                                        // Radiant blur
                                        filter: 'blur(20px)'
                                    }}
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                />
                                {/* Rainbow Border (Sharper) */}
                                <motion.div
                                    className="absolute inset-[-50%]"
                                    style={{
                                        backgroundImage: 'conic-gradient(from 0deg, transparent 0%, transparent 60%, #a855f7 80%, #ec4899 100%)',
                                    }}
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                />
                            </motion.div>

                            {/* Main Card */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ type: "spring", duration: 0.5 }}
                                // White Theme Card, z-10 to stay above shadow
                                className="relative z-10 w-full max-w-md bg-white rounded-xl p-8 shadow-2xl flex flex-col items-center overflow-hidden border border-zinc-100"
                                onClick={(e) => e.stopPropagation()}
                            >
                                {/* Close Button */}
                                <button
                                    onClick={onClose}
                                    className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-black transition-colors z-20"
                                >
                                    <X className="w-5 h-5" />
                                </button>

                                {/* Staggered Content Container */}
                                <motion.div
                                    className="w-full flex flex-col items-center relative z-10"
                                    variants={contentVariants}
                                    initial="hidden"
                                    animate="visible"
                                >
                                    {/* Logo Container */}
                                    <motion.div variants={itemVariants} className="mb-6 p-4">
                                        <img
                                            src="https://res.cloudinary.com/dvc9eiqau/image/upload/v1766428021/SADAT_CS_oidiro.png"
                                            alt="SCSC Logo"
                                            className="h-16 w-auto object-contain drop-shadow-md"
                                        />
                                    </motion.div>

                                    {/* Header */}
                                    <motion.div variants={itemVariants} className="text-center mb-6">
                                        <h2 className="text-3xl font-black uppercase tracking-tight text-black mb-2">
                                            Join The Club
                                        </h2>
                                        <p className="text-zinc-500 text-sm max-w-xs mx-auto font-medium">
                                            Start your journey in technology and innovation.
                                        </p>
                                    </motion.div>

                                    {/* Animated Feature List - White Variation */}
                                    <div className="w-full space-y-3 mb-8">
                                        {[
                                            "Exclusive Technical Workshops",
                                            "Hackathons & Competitions",
                                            "Peer Network"
                                        ].map((item, index) => (
                                            <motion.div
                                                key={index}
                                                variants={itemVariants}
                                                className="flex items-center gap-4 text-sm font-bold text-zinc-800 bg-zinc-50 p-3 rounded-lg border border-zinc-100"
                                            >
                                                <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center shrink-0">
                                                    <Check className="w-3 h-3 text-white" />
                                                </div>
                                                {item}
                                            </motion.div>
                                        ))}
                                    </div>

                                    {/* Buttons */}
                                    <motion.div variants={itemVariants} className="flex flex-col w-full gap-3">
                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            className="group w-full py-4 bg-black text-white font-black uppercase tracking-wider text-sm rounded-lg hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2"
                                            onClick={() => {
                                                window.open("https://forms.gle/LwbE6q2XZXr5sAXD7", "_blank");
                                                onClose();
                                            }}
                                        >
                                            Apply Now
                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </motion.button>
                                    </motion.div>
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>
                </>
            )}
        </AnimatePresence>,
        document.body
    );
}
