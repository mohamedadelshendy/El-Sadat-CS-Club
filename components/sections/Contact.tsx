import { motion } from 'framer-motion';
import { AnimatedWord } from '../ui/AnimatedText';
import { ArrowRight, Loader2, CheckCircle2, XCircle, Lock } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { useAuth } from '../../context/AuthContext';

export default function Contact() {
    const form = useRef<HTMLFormElement>(null);
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState("");
    const [isConfirmingLogout, setIsConfirmingLogout] = useState(false);
    const { currentUser, signInWithGoogle, loading, logout } = useAuth();

    // Reset status when user changes
    useEffect(() => {
        setStatus('idle');
        setErrorMessage("");
        setIsConfirmingLogout(false);
    }, [currentUser]);

    const sendEmail = (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.current) return;

        setStatus('submitting');
        setErrorMessage("");

        emailjs.sendForm('service_ahle84r', 'template_eyu6sbh', form.current, '3hoFCnOE6Y5RfJu6b')
            .then(() => {
                setStatus('success');
                form.current?.reset();
                setTimeout(() => setStatus('idle'), 5000);
            }, (error) => {
                console.error('FAILED...', error);
                setErrorMessage(error.text || "Failed to send.");
                setStatus('error');
            });
    };

    return (
        <section className="py-24 px-6 bg-background relative overflow-hidden">
            <div className="container mx-auto max-w-2xl">
                <AnimatedWord
                    text="Get in Touch"
                    el="h2"
                    className="text-4xl md:text-6xl font-bold uppercase tracking-tighter mb-12 text-center"
                />

                {loading ? (
                    <div className="flex justify-center py-20">
                        <Loader2 className="w-8 h-8 animate-spin text-white/50" />
                    </div>
                ) : !currentUser ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="relative flex flex-col items-center justify-center p-12 md:p-16 border border-black rounded-none bg-white/5 backdrop-blur-2xl shadow-2xl text-center overflow-hidden group"
                    >
                        {/* Background Glow */}
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/5 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

                        <div className="relative z-10 flex flex-col items-center">
                            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-8 border border-black/10 shadow-inner group-hover:rotate-12 group-hover:scale-110 transition-transform duration-500">
                                <Lock className="w-8 h-8 text-black" />
                            </div>

                            <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tight mb-4 text-black">
                                Authentication Required
                            </h3>

                            <p className="text-lg text-zinc-600 mb-10 max-w-md leading-relaxed">
                                Please sign in with Google to verify your identity and send us a secure message.
                            </p>

                            <button
                                onClick={signInWithGoogle}
                                className="relative px-8 py-4 bg-white text-black rounded-full font-bold uppercase tracking-widest hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] transition-all duration-300 flex items-center gap-3 overflow-hidden"
                            >
                                <span className="relative z-10 flex items-center gap-3">
                                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                        <path d="M5.84 14.11c-.22-.66-.35-1.36-.35-2.11s.13-1.45.35-2.11V7.05H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.95l3.66-2.84z" fill="#FBBC05" />
                                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.05l3.66 2.84c.87-2.6 3.3-4.51 6.16-4.51z" fill="#EA4335" />
                                    </svg>
                                    Sign in with Google
                                </span>
                            </button>
                        </div>
                    </motion.div>
                ) : (
                    <motion.form
                        ref={form}
                        onSubmit={sendEmail}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={{
                            visible: { transition: { staggerChildren: 0.1 } }
                        }}
                        className="space-y-12"
                    >
                        {/* User Identity Header */}
                        <div className="flex items-center justify-between border-b border-white/10 pb-8">
                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                                    {currentUser.email?.charAt(0).toUpperCase()}
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase">Logged in as</span>
                                    <span className="text-sm font-medium text-zinc-200">{currentUser.email}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                {isConfirmingLogout ? (
                                    <motion.div
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="flex items-center gap-3"
                                    >
                                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Are you sure?</span>
                                        <button
                                            type="button"
                                            onClick={() => logout()}
                                            className="text-[10px] font-bold tracking-widest text-red-500 hover:text-red-400 uppercase transition-colors border border-red-500/20 hover:bg-red-500/10 px-3 py-1.5 rounded-full"
                                        >
                                            Yes
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setIsConfirmingLogout(false)}
                                            className="text-[10px] font-bold tracking-widest text-zinc-400 hover:text-zinc-200 uppercase transition-colors border border-zinc-700 hover:border-zinc-500 px-3 py-1.5 rounded-full"
                                        >
                                            No
                                        </button>
                                    </motion.div>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => setIsConfirmingLogout(true)}
                                        className="text-[10px] font-bold tracking-widest text-red-500 hover:text-red-400 uppercase transition-colors border border-red-500/20 hover:border-red-500/50 px-4 py-2 rounded-full hover:bg-red-500/10"
                                    >
                                        Sign Out
                                    </button>
                                )}
                            </div>
                        </div>
                        {[
                            { id: "name", label: "NAME", type: "text" },
                            { id: "email", label: "EMAIL", type: "email" },
                            { id: "message", label: "MESSAGE", type: "textarea" }
                        ].map((field) => (
                            <motion.div
                                key={field.id}
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: { opacity: 1, y: 0 }
                                }}
                                className="group relative"
                            >
                                <label className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 absolute -top-4 left-0">
                                    {field.label}
                                </label>
                                {field.type === "textarea" ? (
                                    <textarea
                                        name={field.id}
                                        required
                                        rows={4}
                                        placeholder={field.label}
                                        disabled={status === 'submitting'}
                                        className="w-full bg-transparent border-b border-border py-4 text-xl font-medium focus:outline-none focus:border-foreground transition-all placeholder:text-muted-foreground/40 font-mono resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                                    />
                                ) : (
                                    <input
                                        type={field.type}
                                        name={field.id}
                                        required
                                        placeholder={field.label}
                                        value={field.id === 'email' ? (currentUser.email || '') : undefined}
                                        defaultValue={field.id !== 'email' ? '' : undefined}
                                        readOnly={field.id === 'email'}
                                        disabled={status === 'submitting'}
                                        className={`w-full bg-transparent border-b border-border py-4 text-xl font-medium focus:outline-none focus:border-foreground transition-all placeholder:text-muted-foreground/40 font-mono disabled:opacity-50 disabled:cursor-not-allowed ${field.id === 'email' ? 'text-zinc-600 cursor-default' : ''}`}
                                    />
                                )}
                                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-foreground transition-all duration-500 group-focus-within:w-full" />
                            </motion.div>
                        ))}


                        <motion.div
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0 }
                            }}
                            className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8"
                        >
                            {/* Status Message */}
                            <div className="flex-1 min-h-[24px]">
                                {status === 'success' && (
                                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2 text-green-500 font-mono text-sm uppercase tracking-widest">
                                        <CheckCircle2 className="w-4 h-4" /> Message Sent Successfully
                                    </motion.div>
                                )}
                                {status === 'error' && (
                                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2 text-red-500 font-mono text-sm uppercase tracking-widest">
                                        <XCircle className="w-4 h-4" /> {errorMessage || "Failed to Send. Try Again."}
                                    </motion.div>
                                )}
                            </div>

                            <motion.button
                                type="submit"
                                disabled={status === 'submitting'}
                                className="group relative px-8 py-4 bg-white text-black font-bold uppercase tracking-widest overflow-hidden flex items-center gap-4 transition-colors hover:text-white disabled:bg-zinc-800 disabled:text-zinc-500 cursor-pointer disabled:cursor-not-allowed"
                                whileHover={status !== 'submitting' ? "hover" : undefined}
                                whileTap={status !== 'submitting' ? { scale: 0.95 } : undefined}
                            >
                                <span className="relative z-10">
                                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                                </span>

                                {status === 'submitting' ? (
                                    <Loader2 className="w-5 h-5 animate-spin relative z-10" />
                                ) : (
                                    <motion.span
                                        className="relative z-10"
                                        variants={{
                                            hover: { x: 6 }
                                        }}
                                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                                    >
                                        <ArrowRight className="w-5 h-5" />
                                    </motion.span>
                                )}

                                <motion.div
                                    className="absolute inset-0 bg-zinc-900"
                                    initial={{ x: "-100%" }}
                                    variants={{
                                        hover: { x: 0 }
                                    }}
                                    transition={{ type: "tween", ease: "circOut", duration: 0.4 }}
                                />
                            </motion.button>
                        </motion.div>
                    </motion.form>
                )}
            </div>
        </section>
    )
}
