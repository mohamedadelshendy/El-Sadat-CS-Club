import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { collection, query, orderBy, limit, onSnapshot, deleteDoc, updateDoc, doc, addDoc, serverTimestamp, getDocs, where, setDoc } from 'firebase/firestore';
import { db, auth } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';
import { signOut, updateProfile } from 'firebase/auth';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import SettingsModal from './SettingsModal';
import { startOfDay, endOfDay, format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, getDay } from 'date-fns';
import { Loader2, LogOut, Pencil, Check, X, User, Settings, Maximize2, Minimize2, Calendar, ChevronLeft, ChevronRight, Lock, Unlock, ArrowDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SignInCard from '../auth/SignInCard';

// Helper to get sophisticated theme classes
const getThemeContainerClasses = (themeId: string) => {
    switch (themeId) {
        case 'ocean': return 'bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black border-blue-900/30';
        case 'sunset': return 'bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-950 via-zinc-950 to-black border-orange-900/30';
        case 'forest': return 'bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-emerald-950 via-zinc-950 to-black border-emerald-900/30';
        case 'cyberpunk': return 'bg-[conic-gradient(at_top_left,_var(--tw-gradient-stops))] from-gray-900 via-purple-900 to-violet-900 border-pink-500/30';
        // New Themes
        case 'midnight': return 'bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-950 via-slate-950 to-black border-violet-900/30';
        case 'coffee': return 'bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-950 via-stone-950 to-black border-amber-900/30';
        case 'rose': return 'bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-rose-950 via-zinc-950 to-black border-rose-900/30';
        case 'arctic': return 'bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-cyan-950 via-slate-950 to-black border-cyan-900/30';
        case 'terminal': return 'bg-black border-green-500/30 font-mono'; // Simple black bg for terminal
        default: return 'bg-zinc-900 border-white/10'; // Zinc (Default)
    }
};

const getThemeHeaderClasses = (themeId: string) => {
    switch (themeId) {
        case 'ocean': return 'bg-slate-900/80 border-blue-900/30 backdrop-blur-md';
        case 'sunset': return 'bg-orange-950/80 border-orange-900/30 backdrop-blur-md';
        case 'forest': return 'bg-emerald-950/80 border-emerald-900/30 backdrop-blur-md';
        case 'cyberpunk': return 'bg-black/80 border-pink-500/30 backdrop-blur-md';
        // New Themes
        case 'midnight': return 'bg-violet-950/80 border-violet-900/30 backdrop-blur-md';
        case 'coffee': return 'bg-amber-950/80 border-amber-900/30 backdrop-blur-md';
        case 'rose': return 'bg-rose-950/80 border-rose-900/30 backdrop-blur-md';
        case 'arctic': return 'bg-cyan-950/80 border-cyan-900/30 backdrop-blur-md';
        case 'terminal': return 'bg-green-950/20 border-green-500/30 backdrop-blur-md';
        default: return 'bg-zinc-900/80 border-white/5 backdrop-blur-md';
    }
};

export default function ChatRoom({
    onOpenMenu,
    isFullScreen,
    setIsFullScreen
}: {
    onOpenMenu?: () => void;
    isFullScreen?: boolean;
    setIsFullScreen?: (value: boolean) => void;
}) {
    const { currentUser: user, loading: authLoading } = useAuth();
    const [messages, setMessages] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [replyingTo, setReplyingTo] = useState<any>(null);
    const [isLocked, setIsLocked] = useState(false);

    // Scroll Behavior
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [showScrollButton, setShowScrollButton] = useState(false);

    const handleScroll = () => {
        if (scrollContainerRef.current) {
            const { scrollTop, scrollHeight, clientHeight } = scrollContainerRef.current;
            const isNearBottom = scrollHeight - scrollTop - clientHeight < 300;
            setShowScrollButton(!isNearBottom);
        }
    };

    const scrollToBottom = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTo({
                top: scrollContainerRef.current.scrollHeight,
                behavior: 'smooth'
            });
        }
    };

    const isAdmin = user?.email === 'stem.sadat.cs@gmail.com';
    // const [isFullScreen, setIsFullScreen] = useState(false); // Lifted to parent



    // Show loader while Auth is initializing
    if (authLoading) {
        return (
            <div className={`flex flex-col h-full w-full rounded-2xl overflow-hidden relative items-center justify-center bg-zinc-900 border border-white/10`}>
                <Loader2 className="animate-spin text-purple-500" size={32} />
            </div>
        );
    }

    // Settings State
    const [showSettings, setShowSettings] = useState(false);
    const [theme, setTheme] = useState('zinc');
    const [soundEnabled, setSoundEnabled] = useState(false);
    const [compactMode, setCompactMode] = useState(false);
    const [fontSize, setFontSize] = useState('text-sm');
    const [bubbleShape, setBubbleShape] = useState('rounded-2xl');

    // Accessibility & Advanced State
    const [highContrast, setHighContrast] = useState(false);
    const [reducedMotion, setReducedMotion] = useState(false);
    const [fontFamily, setFontFamily] = useState('sans');
    const [saturation, setSaturation] = useState(100);
    const [accentColor, setAccentColor] = useState('white');

    // Time Travel State
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [pickerDate, setPickerDate] = useState(new Date());




    // Load Settings from LocalStorage on Login
    useEffect(() => {
        if (user) {
            const savedSettings = localStorage.getItem(`community-settings-${user.uid}`);
            if (savedSettings) {
                try {
                    const settings = JSON.parse(savedSettings);
                    if (settings.theme) setTheme(settings.theme);
                    if (settings.soundEnabled !== undefined) setSoundEnabled(settings.soundEnabled);
                    if (settings.compactMode !== undefined) setCompactMode(settings.compactMode);
                    if (settings.fontSize) setFontSize(settings.fontSize);
                    if (settings.bubbleShape) setBubbleShape(settings.bubbleShape);
                    if (settings.highContrast !== undefined) setHighContrast(settings.highContrast);
                    if (settings.reducedMotion !== undefined) setReducedMotion(settings.reducedMotion);
                    if (settings.fontFamily) setFontFamily(settings.fontFamily);
                    if (settings.saturation !== undefined) setSaturation(settings.saturation);
                    if (settings.accentColor) setAccentColor(settings.accentColor);
                } catch (e) {
                    console.error("Failed to parse settings", e);
                }
            }
        }
    }, [user]);

    // Save Settings to LocalStorage on Change
    useEffect(() => {
        if (user) {
            const settings = {
                theme,
                soundEnabled,
                compactMode,
                fontSize,
                bubbleShape,
                highContrast,
                reducedMotion,
                fontFamily,
                saturation,
                accentColor
            };
            localStorage.setItem(`community-settings-${user.uid}`, JSON.stringify(settings));
        }
    }, [user, theme, soundEnabled, compactMode, fontSize, bubbleShape, highContrast, reducedMotion, fontFamily, saturation, accentColor]);

    useEffect(() => {
        const handleFullScreenChange = () => {
            if (setIsFullScreen) {
                if (!document.fullscreenElement) {
                    setIsFullScreen(false);
                } else {
                    setIsFullScreen(true);
                }
            }
        };

        document.addEventListener('fullscreenchange', handleFullScreenChange);
        return () => document.removeEventListener('fullscreenchange', handleFullScreenChange);
    }, [setIsFullScreen]);

    useEffect(() => {
        // Subscribe to lock state
        const unsubscribe = onSnapshot(doc(db, "system", "chatState"), (doc) => {
            if (doc.exists()) {
                setIsLocked(doc.data().isLocked);
            }
        });
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        // Subscribe to messages
        let q;

        if (selectedDate) {
            // Time Travel Query
            const start = startOfDay(selectedDate);
            const end = endOfDay(selectedDate);

            q = query(
                collection(db, "messages"),
                where("createdAt", ">=", start),
                where("createdAt", "<=", end),
                orderBy("createdAt", "desc") // Still fetch newest first, then reverse for display
            );
        } else {
            // Live Query
            q = query(
                collection(db, "messages"),
                orderBy("createdAt", "desc"),
                limit(200)
            );
        }

        const unsubscribe = onSnapshot(q,
            (snapshot) => {
                let allDocs = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));



                // Always reverse for display (because both queries are now DESC)
                // Default: Newest at bottom.
                // Time Travel: End of selected day at bottom.
                allDocs = allDocs.reverse();


                // Separate Content Messages from Reaction Events and Lock Events
                // Legacy support: assume docs without type are messages
                const contentMessages = allDocs.filter((doc: any) =>
                    (!doc.type || doc.type === 'message')
                    && doc.type !== 'reaction_event'
                );
                const reactionEvents = allDocs.filter((doc: any) => doc.type === 'reaction_event');

                // Aggregate Reactions
                // Map<MessageId, Map<Emoji, Map<UserId, DisplayName>>>
                const reactionMap: Record<string, Record<string, Map<string, { displayName: string, eventId: string | null }>>> = {};

                // Initialize map for visible messages
                contentMessages.forEach((msg: any) => {
                    reactionMap[msg.id] = {};
                    if (msg.reactions) {
                        Object.entries(msg.reactions).forEach(([emoji, reactors]: [string, any]) => {
                            const userMap = new Map<string, { displayName: string, eventId: string | null }>();
                            if (Array.isArray(reactors)) {
                                reactors.forEach((r: any) => {
                                    // Handle legacy string[] or new {uid, displayName}[]
                                    if (typeof r === 'string') userMap.set(r, { displayName: 'Unknown', eventId: null });
                                    else userMap.set(r.uid, { displayName: r.displayName || 'Unknown', eventId: null });
                                });
                            }
                            reactionMap[msg.id][emoji] = userMap;
                        });
                    }
                });

                // Replay Events
                reactionEvents.forEach((event: any) => {
                    const { targetId, emoji, uid, action, displayName } = event;
                    if (!reactionMap[targetId]) reactionMap[targetId] = {};
                    if (!reactionMap[targetId][emoji]) reactionMap[targetId][emoji] = new Map();

                    const userMap = reactionMap[targetId][emoji];

                    if (action === 'add') {
                        userMap.set(uid, { displayName: displayName || 'Anonymous', eventId: event.id });
                    } else if (action === 'remove') {
                        userMap.delete(uid);
                    }
                });

                // Hydrate Messages
                const hydratedMessages = contentMessages.map((msg: any) => {
                    const msgReactions = reactionMap[msg.id] || {};
                    const finalReactions: Record<string, any[]> = {};

                    Object.entries(msgReactions).forEach(([emoji, userMap]) => {
                        finalReactions[emoji] = Array.from(userMap.entries()).map(([uid, data]: [string, any]) => ({
                            uid,
                            displayName: data.displayName,
                            eventId: data.eventId
                        }));
                    });

                    return {
                        ...msg,
                        reactions: finalReactions
                    };
                });

                setMessages(hydratedMessages);
                setLoading(false);
                setError(null);
            },
            (err: any) => {
                console.error("Firestore Error:", err);
                setLoading(false);
                if (err.code === 'permission-denied') {
                    if (!user) {
                        setError(null);
                    } else {
                        setError("Access Denied: Please check your Firestore Security Rules.");
                    }
                } else {
                    setError(err.message);
                }
            }
        );

        return () => unsubscribe();
    }, [user, selectedDate]);

    const [confirmationModal, setConfirmationModal] = useState<{
        title: string;
        message: string;
        onConfirm: () => void;
        type: 'danger' | 'default';
    } | null>(null);

    const handleDelete = async (id: string) => {
        setConfirmationModal({
            title: "Delete Message",
            message: "Are you sure you want to delete this message? This action cannot be undone.",
            type: 'danger',
            onConfirm: async () => {
                try {
                    await deleteDoc(doc(db, "messages", id));
                } catch (error) {
                    console.error("Error deleting message:", error);
                    alert("Failed to delete message");
                }
            }
        });
    };

    const handleEdit = async (id: string, newText: string) => {
        try {
            await updateDoc(doc(db, "messages", id), {
                text: newText,
                isEdited: true,
                editedAt: serverTimestamp()
            });
        } catch (error) {
            console.error("Error updating message:", error);
            alert("Failed to update message");
        }
    };

    const handleSignOut = () => {
        setConfirmationModal({
            title: "Sign Out",
            message: "Are you sure you want to sign out of your account?",
            type: 'danger',
            onConfirm: () => {
                signOut(auth).catch(err => console.error("Sign out error:", err));
            }
        });
    };

    const [isEditingName, setIsEditingName] = useState(false);
    const [newName, setNewName] = useState("");

    const handleUpdateName = async () => {
        if (!user || !newName.trim()) return;
        try {
            await updateProfile(user, { displayName: newName });
            setIsEditingName(false);
        } catch (error) {
            console.error("Error updating profile:", error);
            alert("Failed to update name");
        }
    };

    const startEditing = () => {
        setNewName(user?.displayName || "");
        setIsEditingName(true);
    };

    const handleToggleLock = () => {
        if (!isAdmin) return;

        const toggle = async () => {
            try {
                await setDoc(doc(db, "system", "chatState"), {
                    isLocked: !isLocked,
                    updatedAt: serverTimestamp(),
                    updatedBy: user?.email
                }, { merge: true });
            } catch (error) {
                console.error("Error toggling lock:", error);
                alert("Failed to toggle chat lock");
            }
        };

        if (!isLocked) {
            setConfirmationModal({
                title: "Lock Community Chat",
                message: "Are you sure you want to lock the chat? Regular users will be prevented from sending messages until you unlock it.",
                type: 'danger',
                onConfirm: toggle
            });
        } else {
            toggle();
        }
    };


    const themeClasses = getThemeContainerClasses(theme);
    const headerClasses = getThemeHeaderClasses(theme);

    const getFontFamilyString = (font: string) => {
        switch (font) {
            case 'serif': return 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif';
            case 'mono': return 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace';
            case 'dyslexic': return '"Comic Sans MS", "Chalkboard SE", sans-serif';
            default: return 'inherit'; // sans
        }
    };

    // Dynamic Style Object for advanced filters
    const containerStyle = {
        filter: `${highContrast ? 'contrast(1.5)' : ''} saturate(${saturation}%)`,
        fontFamily: getFontFamilyString(fontFamily),
    };

    const handleReaction = async (messageId: string, emoji: string) => {
        if (!user) return;

        // Optimistic check
        const message = messages.find(m => m.id === messageId);
        const currentReactions = message?.reactions?.[emoji] || [];
        // Check if user has reacted
        const hasReacted = currentReactions.some((r: any) => (typeof r === 'string' ? r === user.uid : r.uid === user.uid));

        if (hasReacted) {
            // REMOVE REACTION
            try {
                // 1. Try to find and delete reaction event documents (Robust clean up)
                const q = query(
                    collection(db, "messages"),
                    where("type", "==", "reaction_event"),
                    where("targetId", "==", messageId),
                    where("uid", "==", user.uid),
                    where("emoji", "==", emoji)
                );

                const snapshot = await getDocs(q);

                if (!snapshot.empty) {
                    // Delete ALL matching events (handles duplicates)
                    const deletePromises = snapshot.docs.map(doc => deleteDoc(doc.ref));
                    await Promise.all(deletePromises);
                } else {
                    // 2. If no events found, it might be a legacy reaction (array on message)
                    try {
                        // Try removing from legacy array
                        // We don't know the exact format (string or object) in the array without reading, 
                        // but arrayRemove needs the exact element. 
                        // Since we can't easily guess the object structure for arrayRemove if it's an object,
                        // and we can't use 'update' if permissions are denied...

                        // Attempt Soft Delete (Tombstone) as a reliable fallback
                        console.warn("Legacy reaction detected. Using soft-delete event.");
                        await addDoc(collection(db, "messages"), {
                            uid: user.uid,
                            targetId: messageId,
                            emoji: emoji,
                            action: 'remove',
                            type: 'reaction_event',
                            createdAt: serverTimestamp(),
                            displayName: user.displayName || 'Anonymous',
                            isSystem: true
                        });

                    } catch (legacyError) {
                        console.error("Failed to remove legacy reaction:", legacyError);
                        alert("Failed to remove reaction");
                    }
                }
            } catch (error) {
                console.error("Failed to remove reaction:", error);
                alert("Failed to remove reaction");
            }
        } else {
            // ADD REACTION
            try {
                await addDoc(collection(db, "messages"), {
                    uid: user.uid,
                    targetId: messageId,
                    emoji: emoji,
                    action: 'add',
                    type: 'reaction_event',
                    createdAt: serverTimestamp(),
                    displayName: user.displayName || 'Anonymous',
                    isSystem: true
                });
            } catch (error) {
                console.error("Reaction failed: ", error);
                alert("Failed to send reaction.");
            }
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.4, ease: [0.2, 0, 0, 1] }}
            className={`flex flex-col h-full w-full overflow-hidden shadow-none ring-white/5 transition-all duration-500 ${themeClasses} ${isFullScreen ? 'rounded-none' : 'rounded-none xl:rounded-2xl xl:shadow-2xl ring-0 xl:ring-1'}`}
            style={containerStyle}
        >

            {/* Header */}
            <div className={`shrink-0 h-16 border-b flex items-center justify-between px-3 xl:px-6 z-[60] transition-colors duration-500 ${headerClasses}`}>
                <div>
                    <h2 className="font-bold text-base xl:text-lg tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent flex items-center gap-2">
                        Community Chat
                        {selectedDate && (
                            <span className="text-[10px] bg-purple-500/20 text-purple-200 px-2 py-0.5 rounded-full border border-purple-500/30">
                                History: {selectedDate.toLocaleDateString()}
                            </span>
                        )}
                    </h2>
                    <p className="text-[10px] text-zinc-500 font-bold tracking-widest uppercase hidden xl:block">
                        {selectedDate ? "Viewing Past Messages" : "Live Discussions"}
                    </p>
                </div>

                {user && (
                    <div className="flex items-center gap-2">
                        {/* Time Travel Controls */}
                        <div className="relative flex items-center gap-2 mr-2 border-r border-white/10 pr-2">
                            <AnimatePresence>
                                {showDatePicker && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9, y: 10 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.9, y: 10 }}
                                        className="absolute top-12 right-0 w-72 bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-[100] p-4"
                                    >
                                        {/* Calendar Header */}
                                        <div className="flex items-center justify-between mb-4">
                                            <button
                                                onClick={() => setPickerDate(subMonths(pickerDate, 1))}
                                                className="p-1 hover:bg-white/10 rounded-full text-zinc-400 hover:text-white transition-colors"
                                            >
                                                <ChevronLeft size={16} />
                                            </button>
                                            <span className="text-sm font-bold text-white capitalize">
                                                {format(pickerDate, 'MMMM yyyy')}
                                            </span>
                                            <button
                                                onClick={() => setPickerDate(addMonths(pickerDate, 1))}
                                                className="p-1 hover:bg-white/10 rounded-full text-zinc-400 hover:text-white transition-colors"
                                            >
                                                <ChevronRight size={16} />
                                            </button>
                                        </div>

                                        {/* Days Grid */}
                                        <div className="grid grid-cols-7 gap-1 mb-2">
                                            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => (
                                                <div key={day} className="text-center text-[10px] font-bold text-zinc-500">
                                                    {day}
                                                </div>
                                            ))}
                                        </div>
                                        <div className="grid grid-cols-7 gap-1">
                                            {/* Empty slots for start of month */}
                                            {Array.from({ length: getDay(startOfMonth(pickerDate)) }).map((_, i) => (
                                                <div key={`empty-${i}`} />
                                            ))}

                                            {/* Days */}
                                            {eachDayOfInterval({
                                                start: startOfMonth(pickerDate),
                                                end: endOfMonth(pickerDate)
                                            }).map((date) => {
                                                const isSelected = selectedDate && isSameDay(date, selectedDate);
                                                const isToday = isSameDay(date, new Date());
                                                return (
                                                    <button
                                                        key={date.toISOString()}
                                                        onClick={() => {
                                                            setSelectedDate(date);
                                                            setShowDatePicker(false);
                                                        }}
                                                        className={`
                                                            h-8 w-8 rounded-full flex items-center justify-center text-xs font-medium transition-all
                                                            ${isSelected ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/25' : 'hover:bg-white/10 text-zinc-300 hover:text-white'}
                                                            ${!isSelected && isToday ? 'text-purple-400 ring-1 ring-purple-500/50' : ''}
                                                        `}
                                                    >
                                                        {format(date, 'd')}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {selectedDate ? (
                                <button
                                    onClick={() => setSelectedDate(null)}
                                    className="text-[10px] font-bold uppercase tracking-wider text-purple-300 hover:text-white transition-colors"
                                >
                                    Back to Live
                                </button>
                            ) : (
                                <button
                                    onClick={() => {
                                        if (!showDatePicker) setPickerDate(new Date());
                                        setShowDatePicker(!showDatePicker);
                                    }}
                                    className={`p-2 rounded-full transition-colors ${showDatePicker ? 'bg-white/20 text-white' : 'hover:bg-white/10 text-zinc-400 hover:text-white'}`}
                                    data-tooltip="Time Travel (History)"
                                >
                                    <Calendar size={18} />
                                </button>
                            )}
                        </div>

                        {/* User Profile / Name Edit */}
                        <div className="flex items-center gap-2 bg-black/40 backdrop-blur-sm rounded-full pl-1 pr-3 py-1 border border-white/10 hover:border-white/20 transition-colors">
                            {user.photoURL ? (
                                <img src={user.photoURL} alt={user.displayName || "User"} className="w-6 h-6 rounded-full" referrerPolicy="no-referrer" />
                            ) : (
                                <div className="w-6 h-6 rounded-full bg-zinc-700 flex items-center justify-center">
                                    <User size={14} className="text-zinc-400" />
                                </div>
                            )}

                            {isEditingName ? (
                                <div className="flex items-center gap-1">
                                    <input
                                        value={newName}
                                        onChange={(e) => setNewName(e.target.value)}
                                        className="bg-transparent border-b border-white/20 w-32 text-xs text-white focus:outline-none focus:border-white px-1"
                                        autoFocus
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') handleUpdateName();
                                            if (e.key === 'Escape') setIsEditingName(false);
                                        }}
                                    />
                                    <button onClick={handleUpdateName} className="p-1 hover:text-green-400 transition-colors">
                                        <Check size={14} />
                                    </button>
                                    <button onClick={() => setIsEditingName(false)} className="p-1 hover:text-red-400 transition-colors">
                                        <X size={14} />
                                    </button>
                                </div>
                            ) : (
                                <div className="flex items-center gap-2 group">
                                    <span className="text-xs font-medium text-zinc-300 truncate max-w-[80px] xl:max-w-none">
                                        {user.displayName || "Anonymous"}
                                    </span>
                                    <button
                                        onClick={startEditing}
                                        className="text-zinc-500 hover:text-white transition-colors"
                                        data-tooltip="Change Display Name"
                                    >
                                        <Pencil size={12} />
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Admin Lock Controls */}


                        <div className="flex items-center gap-1 text-zinc-600">

                            {/* Admin Lock Toggle */}
                            {isAdmin && (
                                <div className="flex items-center gap-2">
                                    {isLocked && (
                                        <span className="text-[10px] font-bold text-red-500 bg-red-500/10 px-2 py-0.5 rounded border border-red-500/20 uppercase tracking-wider animate-pulse">
                                            Chat Closed
                                        </span>
                                    )}
                                    <button
                                        onClick={handleToggleLock}
                                        className={`p-2 rounded-full transition-colors ${isLocked ? 'bg-red-500 text-white shadow-red-500/20 shadow-lg' : 'hover:bg-white/10 text-zinc-400 hover:text-white'}`}
                                        data-tooltip={isLocked ? "Chat is Closed. Click to Open." : "Close Chat"}
                                    >
                                        {isLocked ? <Lock size={18} /> : <Unlock size={18} />}
                                    </button>
                                </div>
                            )}

                            {/* Full Screen Toggle */}
                            <button
                                onClick={() => {
                                    if (setIsFullScreen) {
                                        if (!isFullScreen) {
                                            setIsFullScreen(true);
                                            document.documentElement.requestFullscreen().catch((e) => {
                                                console.error("Failed to enter fullscreen mode:", e);
                                                // Fallback if permission denied etc., just do CSS fullscreen
                                            });
                                        } else {
                                            setIsFullScreen(false);
                                            if (document.fullscreenElement) {
                                                document.exitFullscreen().catch(e => console.error("Failed to exit fullscreen mode:", e));
                                            }
                                        }
                                    }
                                }}
                                className="p-2 hover:bg-white/10 rounded-full transition-colors text-zinc-400 hover:text-white hidden xl:block"
                                data-tooltip={isFullScreen ? "Exit Full Screen" : "Full Screen"}
                            >
                                {isFullScreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
                            </button>

                            {/* Settings Button */}
                            <button
                                onClick={() => setShowSettings(true)}
                                className="p-2 hover:bg-white/10 rounded-full transition-colors text-zinc-400 hover:text-white"
                                data-tooltip="Settings"
                            >
                                <Settings size={18} />
                            </button>

                            {!isFullScreen && (
                                <>
                                    <div className="h-4 w-[1px] bg-white/10 mx-1" />
                                    {/* Logout */}
                                    <button
                                        onClick={handleSignOut}
                                        className="p-2 hover:bg-white/10 rounded-full transition-colors text-zinc-400 hover:text-white"
                                        data-tooltip="Sign Out"
                                    >
                                        <LogOut size={18} />
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* Content Area */}
            <div
                ref={scrollContainerRef}
                className="flex-1 overflow-y-auto min-h-0 relative scrollbar-thin flex flex-col overscroll-contain touch-pan-y"
                onScroll={handleScroll}
                onWheel={(e) => {
                    // Stop propagation to parent (main page)
                    e.stopPropagation();
                }}
            >
                {loading ? (
                    <div className="flex-1 flex items-center justify-center">
                        <Loader2 className="animate-spin text-purple-500" size={32} />
                    </div>
                ) : error ? (
                    <div className="flex-1 flex items-center justify-center p-8 text-center">
                        <div className="max-w-md bg-red-500/10 border border-red-500/20 p-6 rounded-xl">
                            <p className="text-red-400 font-medium mb-2">Connection Error</p>
                            <p className="text-sm text-zinc-400">{error}</p>
                        </div>
                    </div>
                ) : (
                    <MessageList
                        messages={messages}
                        user={user}
                        currentUserId={user?.uid}
                        onDelete={handleDelete}
                        onEdit={handleEdit}
                        onReply={setReplyingTo}
                        onReact={handleReaction}
                        theme={theme}
                        compactMode={compactMode}
                        fontSize={fontSize}
                        bubbleShape={bubbleShape}
                        accentColor={accentColor}
                        isFullScreen={isFullScreen}
                    />
                )}


                {/* Scroll to Bottom Button */}
                <AnimatePresence>
                    {showScrollButton && (
                        <motion.button
                            initial={{ opacity: 0, y: 10, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.9 }}
                            onClick={scrollToBottom}
                            className="fixed bottom-32 right-6 md:right-8 z-50 p-3 bg-black/50 backdrop-blur-md border border-white/10 rounded-full text-white shadow-xl hover:bg-white/10 transition-colors group"
                        >
                            <ArrowDown size={20} className="transition-transform" />
                        </motion.button>
                    )}
                </AnimatePresence>
            </div>

            {/* Guest Overlay / Sign In Card */}
            {/* Guest Overlay / Sign In Card - Moved to Portal */}
            {!loading && !error && !user && createPortal(
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex flex-col items-center justify-center p-4"
                >
                    {/* --- INTERNAL HEADER FOR ACCESSIBILITY --- */}
                    <div className="absolute top-0 left-0 w-full p-4 xl:p-8 flex justify-between items-center z-[110]">
                        <div className="cursor-pointer hover:opacity-80 transition-opacity">
                            <img
                                src="https://res.cloudinary.com/dvc9eiqau/image/upload/v1766428021/SADAT_CS_oidiro.png"
                                alt="SADAT CS"
                                className="h-12 xl:h-20 w-auto object-contain"
                            />
                        </div>

                        {onOpenMenu && (
                            <button
                                onClick={onOpenMenu}
                                className="bg-white/5 border border-white/10 backdrop-blur-md text-white px-4 py-2 xl:px-6 xl:py-3 rounded-full flex items-center gap-2 xl:gap-3 font-black tracking-widest uppercase hover:bg-white/10 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] transition-all group"
                            >
                                <span className="text-[10px] xl:text-sm">MENU</span>
                                <div className="w-5 flex flex-col gap-[3px] items-end">
                                    <div className="w-full h-[2px] bg-white group-hover:w-3/5 transition-all duration-300" />
                                    <div className="w-3/5 h-[2px] bg-white group-hover:w-full transition-all duration-300" />
                                    <div className="w-full h-[2px] bg-white group-hover:w-4/5 transition-all duration-300" />
                                </div>
                            </button>
                        )}
                    </div>

                    <div className="w-full max-w-md relative z-10">
                        <SignInCard />
                    </div>
                </motion.div>,
                document.body
            )}

            {/* Input Area (Only visible when logged in) */}
            {user && (
                <div className={`shrink-0 p-2 xl:p-4 border-t z-50 transition-colors duration-500 ${headerClasses}`}>
                    <MessageInput
                        replyingTo={replyingTo}
                        setReplyingTo={setReplyingTo}
                        soundEnabled={soundEnabled}
                        fontSize={fontSize}
                        isLocked={isLocked}
                        isAdmin={isAdmin}
                    />
                </div>
            )}

            {/* Custom Confirmation Modal */}
            <AnimatePresence>
                {confirmationModal && (
                    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                            onClick={() => setConfirmationModal(null)}
                        />

                        {/* Modal */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 10 }}
                            className="relative bg-zinc-900 border border-white/10 p-6 rounded-2xl max-w-sm w-full shadow-2xl flex flex-col gap-4"
                        >
                            <div className="flex flex-col gap-2">
                                <h3 className="text-lg font-bold text-white tracking-tight">
                                    {confirmationModal.title}
                                </h3>
                                <p className="text-sm text-zinc-400">
                                    {confirmationModal.message}
                                </p>
                            </div>

                            <div className="flex items-center gap-3 mt-2">
                                <button
                                    onClick={() => setConfirmationModal(null)}
                                    className="flex-1 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => {
                                        confirmationModal.onConfirm();
                                        setConfirmationModal(null);
                                    }}
                                    className={`flex-1 px-4 py-2 rounded-xl font-bold transition-colors ${confirmationModal.type === 'danger'
                                        ? 'bg-red-500/10 text-red-400 hover:bg-red-500/20'
                                        : 'bg-white text-black hover:bg-gray-200'
                                        }`}
                                >
                                    Confirm
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Settings Modal */}
            <AnimatePresence>
                {showSettings && (
                    <SettingsModal
                        isOpen={showSettings}
                        onClose={() => setShowSettings(false)}
                        currentTheme={theme}
                        setTheme={setTheme}
                        soundEnabled={soundEnabled}
                        setSoundEnabled={setSoundEnabled}
                        compactMode={compactMode}
                        setCompactMode={setCompactMode}
                        fontSize={fontSize}
                        setFontSize={setFontSize}
                        bubbleShape={bubbleShape}
                        setBubbleShape={setBubbleShape}
                        highContrast={highContrast}
                        setHighContrast={setHighContrast}
                        reducedMotion={reducedMotion}
                        setReducedMotion={setReducedMotion}
                        fontFamily={fontFamily}
                        setFontFamily={setFontFamily}
                        saturation={saturation}
                        setSaturation={setSaturation}
                        accentColor={accentColor}
                        setAccentColor={setAccentColor}
                    />
                )}
            </AnimatePresence>

        </motion.div>
    );
}
