import { motion } from 'framer-motion';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { useState } from 'react';

interface IntroVideoProps {
    onComplete: () => void;
}

export default function IntroVideo({ onComplete }: IntroVideoProps) {
    const [isExiting, setIsExiting] = useState(false);

    // Using the dotLottieRefCallback to attach event listeners is the reliable way
    const dotLottieRefCallback = (dotLottie: any) => {
        if (dotLottie) {
            dotLottie.addEventListener('complete', () => {
                setIsExiting(true);
                setTimeout(onComplete, 800);
            });
            // Force play just in case auto-play fails
            dotLottie.play();
        }
    };

    // Backup safety timeout: If animation fails to load or fire complete, force exit after 6 seconds
    // This prevents the "nothing happened" black screen state.
    useState(() => {
        const timer = setTimeout(() => {
            setIsExiting(true);
            setTimeout(onComplete, 800);
        }, 6000);
        return () => clearTimeout(timer);
    });

    return (
        <motion.div
            className="fixed inset-0 z-[9999] bg-black flex items-center justify-center overflow-hidden"
            initial={{ opacity: 1 }}
            animate={{ opacity: isExiting ? 0 : 1 }}
            transition={{ duration: 0.8 }}
        >
            <div className="w-[70%] h-[70%] flex items-center justify-center">
                <DotLottieReact
                    src="https://lottie.host/39039bb5-6617-4343-8072-b115065b0280/kOrqIXBYyI.lottie"
                    loop={false}
                    autoplay={true}
                    dotLottieRefCallback={dotLottieRefCallback}
                    className="w-full h-full object-contain"
                    renderConfig={{
                        autoResize: true,
                        devicePixelRatio: 2
                    }}
                />
            </div>
        </motion.div>
    );
}
