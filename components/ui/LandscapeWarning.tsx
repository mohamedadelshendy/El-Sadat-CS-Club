import { Smartphone } from 'lucide-react';

export default function LandscapeWarning() {
    return (
        <div className="fixed inset-0 z-[1000] bg-black flex flex-col items-center justify-center p-8 text-center landscape:flex portrait:hidden md:landscape:hidden">
            <style>{`
                /* Only show this on mobile devices in landscape (short height) */
                .landscape-warning {
                    display: none;
                }
                
                /* Catch most phones in landscape: Short vertical height + Landscape orientation */
                @media only screen and (max-height: 500px) and (orientation: landscape) {
                    .landscape-warning {
                        display: flex !important;
                    }
                }
                
                /* Fallback for slightly larger phones/phablets */
                @media only screen and (max-width: 950px) and (orientation: landscape) and (max-height: 600px) {
                    .landscape-warning {
                        display: flex !important;
                    }
                }
            `}</style>

            <div className="landscape-warning fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center p-10 text-center">
                <div className="animate-pulse mb-8">
                    <Smartphone size={64} className="text-white rotate-90" />
                </div>

                <h2 className="text-2xl font-bold text-white mb-4 uppercase tracking-wider">
                    Please Rotate Your Device
                </h2>

                <p className="text-zinc-400 max-w-md mx-auto text-sm leading-relaxed">
                    We've designed this experience to look best in Portrait mode. Please rotate your phone back to continue.
                </p>
            </div>
        </div>
    );
}
