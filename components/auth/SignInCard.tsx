import { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { auth, googleProvider } from '../../lib/firebase';
import { Link } from 'react-router-dom';
import { signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Loader2, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { FaGoogle } from 'react-icons/fa';

interface SignInCardProps {
    onSuccess?: () => void;
}

export default function SignInCard({ onSuccess }: SignInCardProps) {
    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Initialize EmailJS
    useEffect(() => {
        emailjs.init("HlKLux7bBPJt24tUi");
    }, []);

    // OTP State
    const [isVerifying, setIsVerifying] = useState(false);
    const [generatedOTP, setGeneratedOTP] = useState('');
    const [enteredOTP, setEnteredOTP] = useState('');

    const generateOTP = () => {
        return Math.floor(100000 + Math.random() * 900000).toString();
    };

    const sendVerificationEmail = async (userEmail: string, code: string) => {
        try {
            await emailjs.send(
                'service_es3dd75',
                'template_gqd9tqk',
                {
                    email: userEmail,
                    message: code,
                    code: code,
                    reply_to: 'noreply@sadatcs.com'
                },
                'HlKLux7bBPJt24tUi'
            );
            return { success: true };
        } catch (error: any) {
            console.error("Failed to send OTP:", error);
            // Return the specific error text if available
            return {
                success: false,
                error: error?.text || error?.message || "Unknown EmailJS Error"
            };
        }
    };

    const [showBlocked, setShowBlocked] = useState(false);

    const BLOCKED_DOMAINS = [
        'mailinator.com', 'tempmail.com', 'temp-mail.org', '10minutemail.com',
        'guerrillamail.com', 'guerrillamail.net', 'guerrillamail.org',
        'yopmail.com', 'yopmail.fr', 'yopmail.net', 'throwawaymail.com',
        'getnada.com', 'moakt.com', 'dispostable.com', 'maildrop.cc',
        'fakeinbox.com', 'sharklasers.com', 'spamgourmet.com', 'emailondeck.com',
        'mintemail.com', 'burnermail.io', 'webxio.pro', 'mailna.co',
        'mozej.com', 'mailna.in', 'mailna.me', 'mohmal.im', 'mohmal.in',
        'tempverify.com', 'noihse.com', 'ohm.edu.pl', 'imail.edu.vn',
        'gddp2018.edu.vn', 'naka.edu.pl', 'collegewh.edu.pl', 'mailo.edu.pl',
        'nik.edu.pl', 'apple.edu.pl', 'itmo.edu.pl', 'mailer.edu.pl',
        'jakarta.io.vn', 'newdelhi.io.vn', 'mailer.io.vn', 'newyork.io.vn',
        'dulieu.io.vn', 'armyspy.com', 'cuvox.de', 'dayrep.com', 'einrot.com',
        'fleckens.hu', 'gustr.com', 'jourrapide.com', 'superrito.com',
        'teleworm.us', 'nullsto.edu.pl', 'virgilian.com', 'edumail.me',
        'edu-mail.edu.pl', 'ozsaip.com', 'lnovic.com', 'mrotzis.com',
        'daouse.com', 'xkxkud.com', 'illubd.com', 'caosusaoviet.vn',
        'code-gmail.com', 'comprarcapcut.shop', 'tamttts.com', '24mail.top',
        'ses4services.net', 'razeny.com', 'protectsmail.net', 'denipl.com',
        'fxzig.com', 'rulersonline.com', 'googlemail.com', 'justdefinition.com',
        'swagpapa.com', 'pdf-cutter.com', '123mails.org', 'deepmails.org',
        'necub.com', 'account.xn--yaho.com', 'best.xn--yaho-s.com',
        'dev.nondon.store', 'edu.xn--yaho-s.com', 'edu.zikzak.site',
        'nondon.store', 'noriina.shop', 'op.xn--yaho-s.com', 'pro.zikzak.site',
        'student.nondon.store', 'xn--yaho-s.com', 'zigzak.site'
    ];

    const isDisposableEmail = (email: string) => {
        const domain = email.split('@')[1];
        return BLOCKED_DOMAINS.includes(domain);
    };

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        if (isDisposableEmail(email)) {
            setShowBlocked(true);
            setLoading(false);
            return;
        }

        try {
            if (isSignUp) {
                // OTP Flow for Sign Up
                const code = generateOTP();
                const result = await sendVerificationEmail(email, code);

                if (result.success) {
                    setGeneratedOTP(code);
                    setIsVerifying(true);
                    setLoading(false);
                } else {
                    setError(`EmailJS Error: ${result.error}`);
                    setLoading(false);
                }
                return; // Stop here and wait for verification
            } else {
                await signInWithEmailAndPassword(auth, email, password);
                if (onSuccess) onSuccess();
            }
        } catch (err: any) {
            console.error("Auth Error:", err);
            let msg = "Authentication failed";
            if (err.code === 'auth/email-already-in-use') msg = "Email already in use";
            if (err.code === 'auth/wrong-password') msg = "Invalid password";
            if (err.code === 'auth/user-not-found') msg = "User not found";
            if (err.code === 'auth/weak-password') msg = "Password should be at least 6 characters";
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    const handleSocialLogin = async (provider: any) => {
        setLoading(true);
        setError(null);
        try {
            const result = await signInWithPopup(auth, provider);
            const userEmail = result.user.email;

            if (userEmail && isDisposableEmail(userEmail)) {
                await result.user.delete(); // Or signOut(auth)
                setShowBlocked(true);
                return;
            }

            if (onSuccess) onSuccess();
        } catch (err: any) {
            console.error("Social Auth Error:", err);

            if (err.code === 'auth/popup-closed-by-user') {
                setError("Sign-in cancelled");
            } else if (err.code === 'auth/unauthorized-domain') {
                setError("Domain not authorized in Firebase Console");
            } else {
                // Keep raw error for now if it's something else, or revert to generic
                setError(err.message || "Social sign-in failed");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOTP = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        if (enteredOTP !== generatedOTP) {
            setError("Invalid verification code. Please check your email.");
            setLoading(false);
            return;
        }

        try {
            // Create the account
            const result = await createUserWithEmailAndPassword(auth, email, password);
            if (name) {
                await updateProfile(result.user, { displayName: name });
            }
            if (onSuccess) onSuccess();
        } catch (err: any) {
            console.error("Auth Error:", err);
            setError(err.message || "Failed to create account.");
        } finally {
            setLoading(false);
        }
    };

    const containerVariants: Variants = {
        hidden: { opacity: 0, scale: 0.98 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                when: "beforeChildren",
                staggerChildren: 0.08,
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1] as const
            }
        },
        exit: { opacity: 0, scale: 0.98 }
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, x: -10 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.4, ease: "circOut" }
        }
    };

    return (
        <div className="w-full max-w-sm mx-auto relative perspective-1000 z-50">
            <AnimatePresence mode="wait">
                {showBlocked ? (
                    <motion.div
                        key="blocked-card"
                        className="w-full bg-red-950/20 backdrop-blur-md border border-red-500/30 p-8 sm:p-10 relative overflow-hidden ring-1 ring-red-500/20"
                        initial={{ opacity: 0, rotateX: 20 }}
                        animate={{ opacity: 1, rotateX: 0 }}
                        exit={{ opacity: 0, rotateX: -20 }}
                        transition={{ duration: 0.4 }}
                    >
                        <div className="flex flex-col items-center text-center space-y-6">
                            <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center mb-2 ring-1 ring-red-500/30">
                                <AlertCircle className="text-red-500" size={24} />
                            </div>

                            <div>
                                <h3 className="text-xl font-bold text-white uppercase tracking-widest mb-2 font-mono">Access Restricted</h3>

                            </div>

                            <p className="text-sm text-zinc-300 leading-relaxed max-w-[280px]">
                                We noticed you're using a temporary email address. For security reasons, please register using a permanent email provider.
                            </p>

                            <div className="w-full rounded-xl overflow-hidden border border-red-500/20 shadow-2xl shadow-red-900/20">
                                <img
                                    src="https://res.cloudinary.com/dvc9eiqau/image/upload/v1769099978/WhatsApp_Image_2026-01-22_at_6.31.16_PM_tyywfi.png"
                                    alt="Security Block"
                                    className="w-full h-auto object-cover opacity-90 hover:opacity-100 transition-opacity duration-500"
                                />
                            </div>

                            <button
                                onClick={() => {
                                    setShowBlocked(false);
                                    setError(null);
                                    setEmail('');
                                }}
                                className="w-full mt-4 bg-white text-black hover:bg-zinc-200 transition-colors py-3 px-6 uppercase tracking-widest text-xs font-bold font-mono flex items-center justify-center gap-2 group"
                            >
                                <ArrowRight className="rotate-180 group-hover:-translate-x-1 transition-transform" size={14} />
                                Use Another Email
                            </button>
                        </div>
                    </motion.div>
                ) : isVerifying ? (
                    <motion.div
                        key="otp-card"
                        className="w-full bg-zinc-950/95 backdrop-blur-md border border-white/20 p-8 sm:p-10 relative overflow-hidden ring-1 ring-white/5"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                    >
                        <motion.div variants={itemVariants} className="mb-8 text-left">
                            <p className="text-zinc-500 text-[10px] font-bold tracking-[0.2em] uppercase mb-2 font-mono">
                                // Security Verification
                            </p>
                            <h2 className="text-2xl font-black text-white tracking-tighter uppercase font-mono leading-none mb-4">
                                Verify Your Email
                            </h2>
                            <p className="text-xs text-zinc-400 font-mono">
                                We sent a 6-digit code to <span className="text-white">{email}</span>
                            </p>
                        </motion.div>

                        <form onSubmit={handleVerifyOTP} className="space-y-6">
                            <motion.div variants={itemVariants} className="group relative">
                                <input
                                    type="text"
                                    required
                                    maxLength={6}
                                    value={enteredOTP}
                                    onChange={(e) => setEnteredOTP(e.target.value.replace(/\D/g, ''))}
                                    className="peer w-full bg-transparent border-b border-zinc-800 py-2 text-white text-2xl tracking-[0.5em] font-mono text-center placeholder-transparent focus:outline-none focus:border-white transition-colors rounded-none"
                                    placeholder="000000"
                                />
                                <label className="absolute left-0 -top-3 text-[10px] text-zinc-500 transition-all uppercase tracking-widest font-bold font-mono pointer-events-none w-full text-center">
                                    Enter Code
                                </label>
                            </motion.div>

                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-red-950/20 border-l border-red-500 text-red-500 text-[10px] p-3 font-mono flex items-center gap-2"
                                >
                                    <AlertCircle size={12} />
                                    <span className="uppercase tracking-wide">{error}</span>
                                </motion.div>
                            )}

                            <motion.button
                                variants={itemVariants}
                                type="submit"
                                disabled={loading}
                                className="w-full bg-zinc-900 border border-zinc-800 text-white hover:bg-white hover:text-black hover:border-white transition-all duration-300 py-4 px-6 uppercase tracking-widest text-xs font-bold font-mono flex items-center justify-center gap-4 relative group rounded-none overflow-hidden"
                            >
                                <span className="relative z-10">Verify Account</span>
                                {loading ? <Loader2 className="animate-spin" size={14} /> : <CheckCircle2 size={14} />}
                            </motion.button>

                            <button
                                type="button"
                                onClick={() => setIsVerifying(false)}
                                className="w-full text-center text-[10px] uppercase tracking-widest text-zinc-500 hover:text-white transition-colors mt-4 font-mono"
                            >
                                Cancel & Back
                            </button>
                        </form>
                    </motion.div>
                ) : (
                    <motion.div
                        key="signin-card"
                        className="w-full bg-zinc-950/95 backdrop-blur-md border border-white/20 p-8 sm:p-10 relative overflow-hidden ring-1 ring-white/5"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                    >
                        {/* Decorative Sharp Corner Accents */}
                        <div className="absolute top-0 left-0 w-3 h-[1px] bg-white z-20" />
                        <div className="absolute top-0 left-0 h-3 w-[1px] bg-white z-20" />
                        <div className="absolute bottom-0 right-0 w-3 h-[1px] bg-white z-20" />
                        <div className="absolute bottom-0 right-0 h-3 w-[1px] bg-white z-20" />

                        {/* Header */}
                        <motion.div variants={itemVariants} className="mb-10 text-left">
                            <p className="text-zinc-500 text-[10px] font-bold tracking-[0.2em] uppercase mb-2 font-mono">
                                // Account Access
                            </p>
                            <h2 className="text-3xl font-black text-white tracking-tighter uppercase font-mono leading-none">
                                {isSignUp ? "Create Account" : "Sign In"}
                            </h2>
                        </motion.div>

                        {/* Social Buttons */}
                        <motion.div variants={itemVariants} className="mb-8">
                            <button
                                onClick={() => handleSocialLogin(googleProvider)}
                                disabled={loading}
                                className="group w-full relative overflow-hidden bg-white text-black h-12 flex items-center justify-center gap-3 transition-all hover:bg-zinc-200 disabled:opacity-50"
                            >
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                                <FaGoogle size={14} />
                                <span className="font-bold text-[10px] uppercase tracking-widest font-mono">Sign in with Google</span>
                                {loading && <Loader2 className="animate-spin ml-2" size={14} />}
                            </button>

                            <div className="flex items-center gap-3 mt-6 mb-2">
                                <div className="h-[1px] flex-1 bg-zinc-800" />
                                <span className="text-[10px] text-zinc-600 font-mono uppercase">OR</span>
                                <div className="h-[1px] flex-1 bg-zinc-800" />
                            </div>
                        </motion.div>

                        {/* Email Form */}
                        <form onSubmit={handleAuth} className="space-y-5">
                            <AnimatePresence mode="popLayout">
                                {isSignUp && (
                                    <motion.div
                                        layout
                                        initial={{ opacity: 0, height: 0, marginBottom: 0, paddingTop: 0, x: -20 }}
                                        animate={{ opacity: 1, height: 'auto', marginBottom: 20, paddingTop: 16, x: 0, filter: 'blur(0px)' }}
                                        exit={{ opacity: 0, height: 0, marginBottom: 0, paddingTop: 0, x: -20, filter: 'blur(10px)' }}
                                        transition={{ type: "spring", duration: 0.5, bounce: 0, opacity: { duration: 0.3 } }}
                                        className="overflow-hidden"
                                    >
                                        <div className="group relative">
                                            <input
                                                type="text"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                className="peer w-full bg-transparent border-b border-zinc-800 py-2 text-white text-sm placeholder-transparent focus:outline-none focus:border-white transition-colors font-mono rounded-none"
                                                placeholder="Display Name"
                                            />
                                            <label className="absolute left-0 -top-3 text-[10px] text-zinc-500 transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-2 peer-placeholder-shown:text-zinc-600 peer-focus:-top-3 peer-focus:text-[10px] peer-focus:text-white uppercase tracking-widest font-bold font-mono pointer-events-none">
                                                Display Name
                                            </label>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <motion.div layout variants={itemVariants} className="group relative">
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="peer w-full bg-transparent border-b border-zinc-800 py-2 text-white text-sm placeholder-transparent focus:outline-none focus:border-white transition-colors font-mono rounded-none"
                                    placeholder="Email"
                                />
                                <label className="absolute left-0 -top-3 text-[10px] text-zinc-500 transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-2 peer-placeholder-shown:text-zinc-600 peer-focus:-top-3 peer-focus:text-[10px] peer-focus:text-white uppercase tracking-widest font-bold font-mono pointer-events-none">
                                    Email Address
                                </label>
                            </motion.div>

                            <motion.div layout variants={itemVariants} className="group relative">
                                <input
                                    type="password"
                                    required
                                    minLength={6}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="peer w-full bg-transparent border-b border-zinc-800 py-2 text-white text-sm placeholder-transparent focus:outline-none focus:border-white transition-colors font-mono rounded-none"
                                    placeholder="Password"
                                />
                                <label className="absolute left-0 -top-3 text-[10px] text-zinc-500 transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-2 peer-placeholder-shown:text-zinc-600 peer-focus:-top-3 peer-focus:text-[10px] peer-focus:text-white uppercase tracking-widest font-bold font-mono pointer-events-none">
                                    Password
                                </label>
                            </motion.div>

                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-red-950/20 border-l border-red-500 text-red-500 text-[10px] p-3 font-mono flex items-center gap-2"
                                >
                                    <AlertCircle size={12} />
                                    <span className="uppercase tracking-wide">{error}</span>
                                </motion.div>
                            )}

                            <motion.button
                                variants={itemVariants}
                                type="submit"
                                disabled={loading}
                                className="w-full bg-zinc-900 border border-zinc-800 text-white hover:bg-white hover:text-black hover:border-white transition-all duration-300 py-4 px-6 uppercase tracking-widest text-xs font-bold font-mono flex items-center relative group rounded-none mt-8 overflow-hidden"
                            >
                                <div className="flex-1 transition-all duration-300 group-hover:flex-[0]" />
                                <span className="relative z-10 whitespace-nowrap">{isSignUp ? "Create Account" : "Sign In"}</span>
                                <div className="flex-1" />
                                <ArrowRight size={16} className="absolute right-6 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 z-10" />
                            </motion.button>
                        </form>

                        <motion.div variants={itemVariants} className="mt-8 pt-6 border-t border-zinc-900 flex justify-between items-center text-xs uppercase font-mono tracking-widest text-zinc-500">
                            <button
                                onClick={() => setIsSignUp(!isSignUp)}
                                className="hover:text-white transition-colors flex items-center gap-2 group"
                            >
                                <span className="group-hover:text-white transition-colors text-zinc-500">
                                    {isSignUp ? "Login" : "Register"}
                                </span>
                            </button>

                            <Link to="/#contact" className="hover:text-white transition-colors">
                                Contact Support
                            </Link>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
