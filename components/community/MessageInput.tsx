import { useState, useRef, useEffect } from 'react';
import { ArrowRight, Loader2, X, Code, Lock } from 'lucide-react';

import { signInWithPopup } from 'firebase/auth';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { auth, googleProvider, db } from '../../lib/firebase';
import { useAuthState } from 'react-firebase-hooks/auth';

const PROFANITY_LIST = ['badword', 'offensive', 'spam']; // Expand as needed

interface MessageInputProps {
    replyingTo?: any;
    setReplyingTo?: (message: any) => void;
    soundEnabled?: boolean;
    fontSize?: string;
    isLocked?: boolean;
    isAdmin?: boolean;
}

export default function MessageInput({
    replyingTo,
    setReplyingTo,
    soundEnabled,
    fontSize = 'text-base',
    isLocked = false,
    isAdmin = false
}: MessageInputProps) {
    const [user, loading] = useAuthState(auth);
    const [message, setMessage] = useState("");
    const [isSending, setIsSending] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
        }
    }, [message]);

    const playSentSound = () => {
        if (!soundEnabled) return;
        try {
            const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
            if (!AudioContext) return;

            const ctx = new AudioContext();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.type = 'sine';
            osc.frequency.setValueAtTime(800, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.1);

            gain.gain.setValueAtTime(0.1, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);

            osc.start();
            osc.stop(ctx.currentTime + 0.1);
        } catch (e) {
            console.error("Audio play failed", e);
        }
    };



    const handleSignIn = async () => {
        try {
            await signInWithPopup(auth, googleProvider);
        } catch (err: any) {
            console.error("Sign in error:", err);
            setError("Failed to sign in. Please try again.");
        }
    };

    const containsProfanity = (text: string) => {
        return PROFANITY_LIST.some(word => text.toLowerCase().includes(word));
    };

    const toggleCodeBlock = (e: React.MouseEvent) => {
        e.preventDefault();
        const textarea = textareaRef.current;
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const selectedText = message.substring(start, end);
        const before = message.substring(0, start);
        const after = message.substring(end);

        const newText = `${before}\`\`\`\n${selectedText}\n\`\`\`${after}`;
        setMessage(newText);

        // Restore focus and cursor
        setTimeout(() => {
            textarea.focus();
            textarea.setSelectionRange(start + 4, end + 4);
        }, 0);
    };

    const handleSendMessage = async (e?: React.FormEvent) => {
        e?.preventDefault();





        if (!message.trim() || !user) return;

        if (containsProfanity(message)) {
            setError("Please keep the community clean. Profanity is not allowed.");
            return;
        }

        if (message.length > 3000) {
            setError("Message is too long (max 3000 characters).");
            return;
        }

        setIsSending(true);
        setError(null);

        try {
            await addDoc(collection(db, "messages"), {
                text: message.trim(),
                type: 'message',
                createdAt: serverTimestamp(),
                uid: user.uid,
                email: user.email,
                displayName: user.displayName || "Anonymous",
                photoURL: user.photoURL || "",
                replyTo: replyingTo ? {
                    id: replyingTo.id,
                    displayName: replyingTo.displayName,
                    text: replyingTo.text
                } : null
            });
            playSentSound();
            setMessage("");
            if (setReplyingTo) setReplyingTo(null);

            // Refocus text area
            textareaRef.current?.focus();
        } catch (error) {
            console.error("Error sending message:", error);
            setError("Failed to send message. Please try again.");
        } finally {
            setIsSending(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage(e);
        }
    };

    if (loading) {
        return (
            <div className="w-full max-w-4xl mx-auto flex justify-center py-4">
                <Loader2 size={24} className="animate-spin text-zinc-500" />
            </div>
        );
    }



    return (
        <div className="w-full max-w-4xl mx-auto">
            {error && (
                <div className="mb-2 text-red-500 text-xs text-center font-medium bg-red-500/10 py-2 rounded-lg border border-red-500/20">
                    {error}
                </div>
            )}

            {!user ? (
                <div className="flex bg-white/5 border border-white/5 rounded-[2rem] backdrop-blur-md p-2">
                    <button
                        onClick={handleSignIn}
                        className="w-full py-4 text-zinc-400 hover:text-white hover:bg-white/5 transition-all rounded-[1.5rem] font-medium flex items-center justify-center gap-2 group"
                    >
                        Sign in to join the conversation
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            ) : (
                <>
                    {/* Reply Banner */}
                    {replyingTo && (
                        <div className="flex items-center justify-between bg-white/10 border border-white/10 rounded-t-xl px-4 py-2 mb-[-1px] relative z-10 backdrop-blur-md">
                            <div className="text-xs text-zinc-300 flex items-center gap-2 overflow-hidden">
                                <span className="font-bold text-white whitespace-nowrap">Replying to {replyingTo.displayName}:</span>
                                <span className="truncate text-zinc-400 italic max-w-[200px]">{replyingTo.text}</span>
                            </div>
                            <button
                                onClick={() => setReplyingTo && setReplyingTo(null)}
                                className="p-1 hover:bg-white/10 rounded-full transition-colors text-zinc-400 hover:text-white"
                            >
                                <X size={14} />
                            </button>
                        </div>
                    )}

                    {/* Lock State for Non-Admins */}
                    {isLocked && !isAdmin ? (
                        <div className="w-full bg-white/5 border border-white/10 rounded-[2rem] p-4 flex items-center justify-center gap-3 text-zinc-400 backdrop-blur-md">
                            <Lock size={20} className="text-red-400" />
                            <span className="font-medium">Chat is currently locked by administrators.</span>
                        </div>
                    ) : (
                        <form
                            onSubmit={handleSendMessage}
                            className={`relative flex items-end gap-2 bg-white/5 p-2 transition-all focus-within:bg-white/10 focus-within:border-white/10 hover:border-white/10 backdrop-blur-md shadow-lg ${replyingTo ? 'rounded-b-[2rem] rounded-t-none border-t-0' : 'rounded-[2rem]'}`}
                        >
                            <textarea
                                ref={textareaRef}
                                value={message}
                                onChange={(e) => {
                                    setMessage(e.target.value);
                                    if (error) setError(null);
                                }}
                                onKeyDown={handleKeyDown}
                                placeholder={replyingTo ? "Type your reply..." : "Type a message..."}
                                className={`flex-1 w-full bg-transparent border-none outline-none focus:ring-0 text-white placeholder-zinc-500 resize-none min-h-[56px] max-h-[300px] overflow-y-auto py-4 pl-4 md:pl-6 pr-12 leading-relaxed scrollbar-thin font-medium min-w-0 ${fontSize}`}
                                rows={1}
                                maxLength={3000}
                            />

                            <div className="pb-2 pr-1 flex items-center gap-1 shrink-0">
                                <button
                                    type="button"
                                    onClick={toggleCodeBlock}
                                    className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-full transition-colors hidden md:block" // Hide code button on tiny screens if needed, or keep it
                                    title="Add Code Block"
                                >
                                    <Code size={18} />
                                </button>
                                <button
                                    type="button" // Mobile-only code button if we want, but let's keep it visible for now just compact
                                    onClick={toggleCodeBlock}
                                    className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-full transition-colors md:hidden"
                                >
                                    <Code size={16} />
                                </button>

                                <button
                                    type="submit"
                                    disabled={!message.trim() || isSending}
                                    className="p-3 bg-white text-black rounded-full hover:bg-zinc-200 disabled:opacity-30 disabled:hover:bg-white disabled:cursor-not-allowed transition-all transform hover:scale-105 active:scale-95 shadow-lg shrink-0"
                                >
                                    {isSending ? <Loader2 size={18} className="animate-spin" /> : <ArrowRight size={18} className={message.trim() ? "translate-x-0.5" : ""} />}
                                </button>
                            </div>

                            <span className={`absolute bottom-2 left-6 text-[9px] font-mono transition-opacity pointer-events-none ${message.length > 0 ? 'opacity-40 text-zinc-400' : 'opacity-0'}`}>
                                {message.length}/3000
                            </span>
                        </form>
                    )}
                </>
            )}
        </div>
    );
}
