import { useRef, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import MessageBubble from './MessageBubble';
import { format, isToday, isYesterday, isSameDay } from 'date-fns';
import { ChevronDown } from 'lucide-react';

interface MessageListProps {
    messages: any[];
    user: any;
    currentUserId?: string;
    onDelete: (id: string) => void;
    onEdit?: (id: string, newText: string) => void;
    onReply?: (message: any) => void;
    onReact?: (messageId: string, emoji: string) => void;
    theme?: string;
    compactMode?: boolean;
    fontSize?: string;
    bubbleShape?: string;
    accentColor?: string;
    isFullScreen?: boolean;
}

export default function MessageList({ messages, user, currentUserId, onDelete, onEdit, onReply, onReact, theme, compactMode, fontSize, bubbleShape, accentColor, isFullScreen }: MessageListProps) {
    const bottomRef = useRef<HTMLDivElement>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [showScrollButton, setShowScrollButton] = useState(false);

    const handleScroll = () => {
        if (scrollContainerRef.current) {
            const { scrollTop, scrollHeight, clientHeight } = scrollContainerRef.current;
            // Show button if we are more than 200px away from the bottom
            const isNearBottom = scrollHeight - scrollTop - clientHeight < 200;
            setShowScrollButton(!isNearBottom);
        }
    };

    const scrollToBottom = () => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    // Auto-scroll to bottom on new messages or when exiting full screen
    // Auto-scroll to bottom on new messages (only if near bottom or it's my own message)
    useEffect(() => {
        const lastMessage = messages[messages.length - 1];
        const isMyMessage = lastMessage?.uid === currentUserId;

        if (isMyMessage || !showScrollButton) {
            bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages, currentUserId]);

    useEffect(() => {
        // Scroll to bottom when exiting full screen (isFullScreen becomes false)
        // We pass isFullScreen as a prop to detect change
        if (isFullScreen === false) {
            // Wait for transition (500ms) to finish
            const timer = setTimeout(() => {
                bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
            }, 550);
            return () => clearTimeout(timer);
        }
    }, [isFullScreen]);

    const scrollToMessage = (messageId: string) => {
        const element = document.getElementById(`message-${messageId}`);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            element.classList.add('bg-white/5');
            setTimeout(() => element.classList.remove('bg-white/5'), 1000);
        }
    };

    return (
        <div
            className={`w-full flex-auto shrink-0 px-2 md:px-4 py-4 ${compactMode ? 'space-y-2' : 'space-y-4'} overflow-y-auto scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-transparent`}
            onScroll={handleScroll}
            ref={scrollContainerRef}
        >
            <div className="flex flex-col justify-end min-h-full">
                {/* Intro / Empty State */}
                {messages.length === 0 && (
                    <div className="text-center text-zinc-600 py-12 flex flex-col items-center gap-4">
                        <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center border border-white/5">
                            <span className="text-2xl">👋</span>
                        </div>
                        <p className="text-sm font-mono uppercase tracking-widest">No messages yet. Start the conversation!</p>
                    </div>
                )}

                <AnimatePresence initial={false}>
                    {messages.map((msg, index) => {
                        const isVIP = user?.email === 'stem.sadat.cs@gmail.com';
                        const isCurrentUser = user?.uid === msg.uid;
                        const isSystem = msg.isSystem || msg.uid === 'SYSTEM';
                        const canDelete = (isCurrentUser || isVIP) && !isSystem;

                        // Date Separator Logic
                        const prevMsg = messages[index - 1];
                        const currentDate = msg.createdAt?.toDate ? msg.createdAt.toDate() : new Date();
                        const prevDate = prevMsg?.createdAt?.toDate ? prevMsg.createdAt.toDate() : null;

                        let showDateSeparator = false;
                        let dateLabel = '';

                        if (!prevDate || !isSameDay(currentDate, prevDate)) {
                            showDateSeparator = true;
                            if (isToday(currentDate)) dateLabel = 'Today';
                            else if (isYesterday(currentDate)) dateLabel = 'Yesterday';
                            else dateLabel = format(currentDate, 'EEEE, MMMM d, yyyy');
                        }

                        return (
                            <div key={msg.id} className="w-full flex flex-col">
                                {showDateSeparator && (
                                    <div className="flex justify-center my-4 sticky top-0 z-10">
                                        <div className="bg-black/40 backdrop-blur-md border border-white/5 flex items-center justify-center px-4 py-1.5 rounded-full shadow-sm">
                                            <span className="text-[10px] font-bold text-zinc-400 tracking-wider uppercase">
                                                {dateLabel}
                                            </span>
                                        </div>
                                    </div>
                                )}
                                <MessageBubble
                                    message={msg}
                                    isCurrentUser={isCurrentUser}
                                    currentUserId={currentUserId}
                                    canDelete={canDelete}
                                    onDelete={onDelete}
                                    onEdit={onEdit}
                                    onReply={onReply}
                                    onReact={onReact}
                                    onReplyClick={scrollToMessage}
                                    theme={theme}
                                    fontSize={fontSize}
                                    bubbleShape={bubbleShape}
                                    accentColor={accentColor}
                                />
                            </div>
                        );
                    })}
                </AnimatePresence>
                <div ref={bottomRef} className="h-4" />
            </div>

            {/* Scroll to Bottom Button */}
            <AnimatePresence>
                {showScrollButton && (
                    <motion.button
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.9 }}
                        onClick={scrollToBottom}
                        className="fixed bottom-24 right-6 md:right-8 z-50 p-3 bg-black/50 backdrop-blur-md border border-white/10 rounded-full text-white shadow-xl hover:bg-white/10 transition-colors group"
                    >
                        <ChevronDown size={20} className="group-hover:translate-y-0.5 transition-transform" />
                        {/* Unread badge logic could go here in future */}
                    </motion.button>
                )}
            </AnimatePresence>
        </div>
    );
}
