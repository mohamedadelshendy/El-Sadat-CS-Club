import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, ShieldCheck, BadgeCheck, Reply, Copy, Check, Pencil, X } from 'lucide-react';
import { format } from 'date-fns';



const REACT_EMOJIS = ['👍', '❤️', '😂', '😮', '😢', '😡'];

interface MessageBubbleProps {
    message: {
        id: string;
        text: string;
        uid: string;
        email?: string;
        photoURL: string;
        displayName: string;
        createdAt: any;
        isSystem?: boolean;
        isEdited?: boolean;
        editedAt?: any;
        replyTo?: {
            id: string;
            displayName: string;
            text: string;
        };
        reactions?: { [key: string]: string[] };
    };
    isCurrentUser: boolean;
    currentUserId?: string;
    canDelete?: boolean;
    onDelete: (id: string) => void;
    onEdit?: (id: string, newText: string) => void;
    onReply?: (message: any) => void;
    onReact?: (messageId: string, emoji: string) => void;
    onReplyClick?: (id: string) => void;
    theme?: string;
    fontSize?: string;
    bubbleShape?: string;
    accentColor?: string;
}

// @ts-ignore
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
// @ts-ignore
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

const CodeBlock = ({ code, language }: { code: string; language?: string }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="relative group my-2 rounded-lg overflow-hidden bg-[#1e1e1e] border border-white/10 text-left font-mono min-w-0 max-w-full">
            <div className="flex items-center justify-end px-4 py-2 bg-[#252526] border-b border-white/5">
                <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] text-zinc-400 hover:text-white bg-white/5 hover:bg-white/10 transition-colors"
                >
                    {copied ? (
                        <>
                            <Check size={10} className="text-green-400" />
                            <span className="text-green-400">Copied</span>
                        </>
                    ) : (
                        <>
                            <Copy size={10} />
                            <span>Copy</span>
                        </>
                    )}
                </button>
            </div>

            <div className="overflow-x-auto">
                <SyntaxHighlighter
                    language={language || 'text'}
                    style={vscDarkPlus}
                    customStyle={{
                        margin: 0,
                        padding: '1rem',
                        background: 'transparent',
                        fontSize: '0.875rem',
                        lineHeight: '1.5',
                    }}
                    wrapLines={true}
                    wrapLongLines={true}
                >
                    {code}
                </SyntaxHighlighter>
            </div>
        </div>
    );
};

const getAccentClasses = (color: string) => {
    switch (color) {
        case 'blue': return 'bg-blue-600 text-white border-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.2)]';
        case 'emerald': return 'bg-emerald-600 text-white border-emerald-500 shadow-[0_0_15px_rgba(5,150,105,0.2)]';
        case 'rose': return 'bg-rose-600 text-white border-rose-500 shadow-[0_0_15px_rgba(225,29,72,0.2)]';
        case 'amber': return 'bg-amber-600 text-white border-amber-500 shadow-[0_0_15px_rgba(217,119,6,0.2)]';
        case 'cyan': return 'bg-cyan-600 text-white border-cyan-500 shadow-[0_0_15px_rgba(8,145,178,0.2)]';
        case 'white': return 'bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.2)]';
        case 'purple':
        default: return 'bg-purple-600 text-white border-purple-500 shadow-[0_0_15px_rgba(147,51,234,0.2)]';
    }
};

const getBubbleThemeClasses = (theme: string = 'zinc', isCurrentUser: boolean, isVIP: boolean, bubbleShape: string = 'rounded-2xl', accentColor: string = 'purple') => {
    const baseShape = isCurrentUser ? `rounded-tr-sm` : `rounded-tl-sm`;
    const shape = bubbleShape === 'rounded-none' ? 'rounded-none' : (bubbleShape || 'rounded-2xl');

    // Override shape for bubble corners
    const finalShape = `${shape} ${baseShape}`;

    if (isVIP) return `bg-amber-500/10 text-amber-50 border-amber-500/30 shadow-[0_0_15px_rgba(251,191,36,0.1)] ${finalShape}`;

    // CURRENT USER: Use Dynamic Accent Color with White Text
    if (isCurrentUser) {
        return `${getAccentClasses(accentColor)} ${finalShape}`;
    }

    switch (theme) {
        case 'ocean': return `bg-slate-800/80 text-blue-50 border-blue-500/10 hover:bg-slate-800 hover:border-blue-500/30 ${finalShape}`;
        case 'sunset': return `bg-orange-950/60 text-orange-50 border-orange-500/10 hover:bg-orange-950/80 hover:border-orange-500/30 ${finalShape}`;
        case 'forest': return `bg-emerald-950/60 text-emerald-50 border-emerald-500/10 hover:bg-emerald-950/80 hover:border-emerald-500/30 ${finalShape}`;
        case 'cyberpunk': return `bg-pink-950/20 text-pink-50 border-pink-500/20 hover:bg-pink-900/40 hover:border-pink-500/40 shadow-[0_0_10px_rgba(236,72,153,0.1)] ${finalShape}`;
        default: return `bg-zinc-800/60 text-indigo-50 border-white/5 hover:bg-zinc-800/80 hover:border-white/10 ${finalShape}`; // Zinc
    }
};

export default function MessageBubble({ message, isCurrentUser, currentUserId, canDelete, onDelete, onEdit, onReply, onReact, onReplyClick, theme = 'zinc', fontSize = 'text-sm', bubbleShape, accentColor = 'purple' }: MessageBubbleProps) {
    const [menuPosition, setMenuPosition] = useState<{ x: number, y: number } | null>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editedText, setEditedText] = useState(message.text);

    useEffect(() => {
        setEditedText(message.text);
    }, [message.text]);

    const handleSaveEdit = () => {
        if (editedText.trim() !== message.text) {
            onEdit?.(message.id, editedText);
        }
        setIsEditing(false);
    };

    // Close menu on scroll
    useEffect(() => {
        const handleScroll = () => {
            if (menuPosition) setMenuPosition(null);
        };
        window.addEventListener('scroll', handleScroll, true);
        return () => window.removeEventListener('scroll', handleScroll, true);
    }, [menuPosition]);

    // System Message Handling
    const isSystemMessage = message.isSystem || message.uid === 'SYSTEM';

    if (isSystemMessage) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-center my-6"
            >
                <div className="bg-white/5 border border-white/5 px-4 py-1.5 rounded-full backdrop-blur-sm">
                    <p className="text-xs font-bold text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent uppercase tracking-wider">
                        {message.text}
                    </p>
                </div>
            </motion.div>
        );
    }

    const timeString = message.createdAt?.toDate ? format(message.createdAt.toDate(), 'hh:mm a') : '';
    const isVIP = message.email === 'stem.sadat.cs@gmail.com';
    const bubbleClasses = getBubbleThemeClasses(theme, isCurrentUser, isVIP, bubbleShape, accentColor);

    const handleBubbleClick = (e: React.MouseEvent) => {
        // Prevent menu if text is being selected
        if (window.getSelection()?.toString()) return;

        e.stopPropagation();
        setMenuPosition({ x: e.clientX, y: e.clientY });
    };

    return (
        <>
            <motion.div
                layout
                initial={{ opacity: 0, y: 20, scale: 0.9, rotateX: -90 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 30
                }}
                className={`flex items-end gap-3 mb-4 group ${isCurrentUser ? 'flex-row-reverse' : 'flex-row'}`}
                id={`message-${message.id}`}
            >
                {/* Avatar */}
                <div className="flex-shrink-0 relative">
                    {message.photoURL ? (
                        <img
                            src={message.photoURL}
                            alt={message.displayName}
                            referrerPolicy="no-referrer"
                            className={`w-8 h-8 rounded-full object-cover shadow-lg ${isVIP ? 'ring-2 ring-amber-400' : 'border border-white/10'}`}
                        />
                    ) : (
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg ${isVIP ? 'bg-gradient-to-br from-amber-400 to-orange-600 ring-2 ring-amber-400' : 'bg-gradient-to-br from-zinc-700 to-zinc-900 border border-white/10'}`}>
                            <span className={`text-xs font-bold ${isVIP ? 'text-black' : 'text-zinc-400'}`}>
                                {message.displayName?.charAt(0)?.toUpperCase() || '?'}
                            </span>
                        </div>
                    )}
                    {isVIP && (
                        <div className="absolute -bottom-1 -right-1 bg-black rounded-full p-[1px]">
                            <ShieldCheck size={12} className="text-amber-400 fill-amber-400/20" />
                        </div>
                    )}
                </div>

                {/* Message Content */}
                <div className={`relative flex flex-col min-w-0 max-w-[85%] xl:max-w-[70%] ${isCurrentUser ? 'items-end' : 'items-start'}`}>

                    {/* Reply Context */}
                    {message.replyTo && (
                        <div
                            onClick={() => message.replyTo?.id && onReplyClick?.(message.replyTo.id)}
                            className={`mb-1 px-3 py-1 rounded-lg border border-white/5 bg-white/5 text-xs text-zinc-400 flex items-center gap-2 max-w-full truncate ${isCurrentUser ? 'mr-1' : 'ml-1'} ${onReplyClick ? 'cursor-pointer hover:bg-white/10 transition-colors' : ''}`}
                        >
                            <div className="w-0.5 h-3 bg-zinc-500 rounded-full" />
                            <span className="font-bold text-zinc-300">{message.replyTo.displayName}:</span>
                            <span className="truncate max-w-[150px]">{message.replyTo.text}</span>
                        </div>
                    )}

                    <div className="flex items-center gap-2 mb-1.5 px-1 opacity-60 hover:opacity-100 transition-opacity">
                        <span className={`text-[10px] font-bold tracking-wider flex items-center gap-1 ${isVIP ? 'text-amber-400' : (isCurrentUser ? 'text-zinc-300' : 'text-zinc-400')}`}>
                            {message.displayName}
                            {isVIP && <BadgeCheck size={12} className="text-amber-400" />}
                        </span>
                        <span className="text-[9px] text-white/70 font-mono">
                            {timeString}
                        </span>
                    </div>

                    <div
                        onClick={handleBubbleClick}
                        className={`relative px-5 py-3 ${fontSize} leading-relaxed border backdrop-blur-md shadow-sm transition-all duration-200 group cursor-pointer ${bubbleClasses} flex flex-col gap-2 min-w-0 max-w-full`}
                    >
                        {isEditing ? (
                            <div className="flex flex-col gap-2 min-w-[200px]">
                                <textarea
                                    value={editedText}
                                    onChange={(e) => setEditedText(e.target.value)}
                                    className="w-full bg-black/20 text-white p-2 rounded text-sm focus:outline-none focus:ring-1 focus:ring-white/30 resize-none"
                                    rows={Math.max(2, editedText.split('\n').length)}
                                    autoFocus
                                    onClick={(e) => e.stopPropagation()}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' && !e.shiftKey) {
                                            e.preventDefault();
                                            handleSaveEdit();
                                        }
                                        if (e.key === 'Escape') {
                                            setIsEditing(false);
                                            setEditedText(message.text);
                                        }
                                    }}
                                />
                                <div className="flex justify-end gap-2">
                                    <button
                                        onClick={(e) => { e.stopPropagation(); setIsEditing(false); setEditedText(message.text); }}
                                        className="p-1 hover:bg-white/10 rounded text-zinc-400 hover:text-white"
                                    >
                                        <X size={14} />
                                    </button>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); handleSaveEdit(); }}
                                        className="p-1 hover:bg-white/10 rounded text-green-400 hover:text-green-300"
                                    >
                                        <Check size={14} />
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="break-words whitespace-pre-wrap min-w-0">
                                {/* Message Text Parsing */}
                                {message.text.split(/(```[\s\S]*?```)/g).map((part, index) => {
                                    if (part.startsWith('```') && part.endsWith('```')) {
                                        // Extract Language and Code
                                        // Format: ```language\nCode...```
                                        const firstLineIndex = part.indexOf('\n');
                                        let language = 'text';
                                        let code = '';

                                        if (firstLineIndex !== -1) {
                                            language = part.slice(3, firstLineIndex).trim();
                                            code = part.slice(firstLineIndex + 1, -3).trim();
                                        } else {
                                            // No newline (single line code block?)
                                            code = part.slice(3, -3).trim();
                                        }

                                        // Handle empty language (auto-detect)
                                        if (!language || language === 'text') {
                                            const trimmed = code.trim();
                                            if (trimmed.startsWith('<')) {
                                                language = 'xml'; // HTML/XML
                                            } else if (
                                                trimmed.includes('import ') ||
                                                trimmed.includes('export ') ||
                                                trimmed.includes('const ') ||
                                                trimmed.includes('function ') ||
                                                trimmed.includes('=>')
                                            ) {
                                                language = 'typescript';
                                            } else {
                                                language = 'javascript'; // Default fancy fallback
                                            }
                                        }

                                        return <CodeBlock key={index} code={code} language={language} />;
                                    }
                                    if (!part) return null;
                                    return <span key={index}>{part}</span>;
                                })}
                                {message.isEdited && (
                                    <span className="text-[10px] text-zinc-400 ml-1" title={message.editedAt?.toDate ? format(message.editedAt.toDate(), 'PPP p') : ''}>
                                        (edited {message.editedAt?.toDate ? format(message.editedAt.toDate(), 'MMM d, yyyy, hh:mm a') : ''})
                                    </span>
                                )}
                            </div>
                        )}

                        {/* Reactions Display */}
                        {message.reactions && Object.keys(message.reactions).length > 0 && (
                            <div className={`flex flex-wrap gap-1 mt-1 ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
                                <AnimatePresence mode='popLayout'>
                                    {Object.entries(message.reactions).map(([emoji, reactors]: [string, any]) => {
                                        // Handle both legacy string[] and new {uid, displayName}[] formats
                                        const reactorList = Array.isArray(reactors) ? reactors : [];
                                        const count = reactorList.length;

                                        const isReacted = reactorList.some((r: any) =>
                                            (typeof r === 'string' ? r === currentUserId : r.uid === currentUserId)
                                        );

                                        const tooltipText = reactorList.map((r: any) =>
                                            typeof r === 'string' ? 'User' : (r.displayName || 'Anonymous')
                                        ).join(', ');

                                        if (count === 0) return null;

                                        return (
                                            <motion.button
                                                layout
                                                initial={{ scale: 0, opacity: 0 }}
                                                animate={{ scale: 1, opacity: 1 }}
                                                exit={{ scale: 0, opacity: 0 }}
                                                whileHover={{ scale: 1.1 }}
                                                whileTap={{ scale: 0.9 }}
                                                key={emoji}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    onReact?.(message.id, emoji);
                                                }}
                                                title={tooltipText}
                                                className={`text-[10px] md:text-xs px-2 py-1 rounded-full border flex items-center gap-1.5 transition-colors ${isReacted
                                                    ? 'bg-blue-500/20 border-blue-500/50 text-blue-100 shadow-[0_0_10px_rgba(59,130,246,0.2)]'
                                                    : 'bg-black/20 border-white/5 text-zinc-400 hover:bg-black/40 hover:border-white/10'}`}
                                            >
                                                <span className="text-sm">{emoji}</span>
                                                <span className={`font-bold ${isReacted ? 'text-blue-200' : 'text-zinc-500'}`}>
                                                    {count}
                                                </span>
                                            </motion.button>
                                        );
                                    })}
                                </AnimatePresence>
                            </div>
                        )}
                    </div>
                </div>
            </motion.div>

            {/* Context Menu Portal */}
            {menuPosition && createPortal(
                <div className="fixed inset-0 z-[9999] isolate pointer-events-auto">
                    {/* Backdrop */}
                    <div className="absolute inset-0 bg-transparent" onClick={() => setMenuPosition(null)} />

                    {/* Menu */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.1 }}
                        className="absolute flex flex-col gap-1 p-1 bg-zinc-900/90 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl min-w-[140px] overflow-hidden"
                        style={{
                            ...(menuPosition.y > window.innerHeight - 300
                                ? { bottom: window.innerHeight - menuPosition.y, top: 'auto' }
                                : { top: menuPosition.y, bottom: 'auto' }),
                            left: Math.min(menuPosition.x, window.innerWidth - 320)
                        }}
                    >
                        {/* Emoji Picker */}
                        {onReact && (
                            <div className="flex items-center gap-1 p-2 border-b border-white/10 overflow-x-auto scrollbar-hide">
                                {REACT_EMOJIS.map(emoji => (
                                    <button
                                        key={emoji}
                                        onClick={() => {
                                            onReact(message.id, emoji);
                                            setMenuPosition(null);
                                        }}
                                        className="text-lg hover:scale-125 transition-transform p-1 hover:bg-white/10 rounded"
                                    >
                                        {emoji}
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Reply Button */}
                        {onReply && (
                            <button
                                onClick={() => {
                                    onReply(message);
                                    setMenuPosition(null);
                                }}
                                className="flex items-center gap-3 px-3 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors w-full text-left"
                            >
                                <Reply size={14} />
                                Reply
                            </button>
                        )}

                        {/* Edit Button */}
                        {isCurrentUser && onEdit && (
                            <button
                                onClick={() => {
                                    setIsEditing(true);
                                    setMenuPosition(null);
                                }}
                                className="flex items-center gap-3 px-3 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors w-full text-left"
                            >
                                <Pencil size={14} />
                                Edit
                            </button>
                        )}


                        {/* Copy Text Button */}
                        <button
                            onClick={() => {
                                navigator.clipboard.writeText(message.text);
                                setMenuPosition(null);
                            }}
                            className="flex items-center gap-3 px-3 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors w-full text-left"
                        >
                            <Copy size={14} />
                            Copy Text
                        </button>

                        {/* Delete Button */}
                        {(canDelete ?? isCurrentUser) && (
                            <button
                                onClick={() => {
                                    onDelete(message.id);
                                    setMenuPosition(null);
                                }}
                                className="flex items-center gap-3 px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors w-full text-left"
                            >
                                <Trash2 size={14} />
                                Delete
                            </button>
                        )}
                    </motion.div>
                </div>,
                document.body
            )}
        </>
    );
}
