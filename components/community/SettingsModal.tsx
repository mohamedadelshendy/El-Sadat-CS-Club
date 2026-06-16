import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Volume2, Monitor, Palette, Layout, Type, Circle, Square, MousePointer2, Eye, Zap, Activity, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SettingsModalProps {
    isOpen: boolean;
    onClose: () => void;
    currentTheme: string;
    setTheme: (theme: string) => void;
    soundEnabled: boolean;
    setSoundEnabled: (enabled: boolean) => void;
    compactMode: boolean;
    setCompactMode: (enabled: boolean) => void;
    fontSize: string;
    setFontSize: (size: string) => void;
    bubbleShape: string;
    setBubbleShape: (shape: string) => void;
    // New Props
    highContrast: boolean;
    setHighContrast: (enabled: boolean) => void;
    reducedMotion: boolean;
    setReducedMotion: (enabled: boolean) => void;
    fontFamily: string;
    setFontFamily: (font: string) => void;
    saturation: number;
    setSaturation: (value: number) => void;
    accentColor: string;
    setAccentColor: (color: string) => void;
}

const ACCENT_COLORS = [
    { id: 'white', label: 'Pure White', color: 'bg-white', text: 'text-white', border: 'border-white', ring: 'ring-white', glow: 'shadow-white/50' },
    { id: 'purple', label: 'Royal Purple', color: 'bg-purple-500', text: 'text-purple-500', border: 'border-purple-500', ring: 'ring-purple-500', glow: 'shadow-purple-500/50' },
    { id: 'blue', label: 'Ocean Blue', color: 'bg-blue-500', text: 'text-blue-500', border: 'border-blue-500', ring: 'ring-blue-500', glow: 'shadow-blue-500/50' },
    { id: 'emerald', label: 'Emerald Green', color: 'bg-emerald-500', text: 'text-emerald-500', border: 'border-emerald-500', ring: 'ring-emerald-500', glow: 'shadow-emerald-500/50' },
    { id: 'rose', label: 'Rose Pink', color: 'bg-rose-500', text: 'text-rose-500', border: 'border-rose-500', ring: 'ring-rose-500', glow: 'shadow-rose-500/50' },
    { id: 'amber', label: 'Golden Amber', color: 'bg-amber-500', text: 'text-amber-500', border: 'border-amber-500', ring: 'ring-amber-500', glow: 'shadow-amber-500/50' },
    { id: 'cyan', label: 'Neon Cyan', color: 'bg-cyan-500', text: 'text-cyan-500', border: 'border-cyan-500', ring: 'ring-cyan-500', glow: 'shadow-cyan-500/50' },
];

const THEMES = [
    { id: 'zinc', name: 'Default Zinc', color: 'bg-zinc-900', border: 'border-zinc-700', description: 'Clean and minimal.' },
    { id: 'ocean', name: 'Ocean Blue', color: 'bg-blue-950', border: 'border-blue-500', description: 'Deep sea vibes.' },
    { id: 'forest', name: 'Deep Forest', color: 'bg-emerald-950', border: 'border-emerald-500', description: 'Calm and natural.' },
    { id: 'sunset', name: 'Sunset Glow', color: 'bg-orange-950', border: 'border-orange-500', description: 'Warm and energetic.' },
    { id: 'cyberpunk', name: 'Cyberpunk', color: 'bg-black', border: 'border-pink-500', description: 'Neon navigation.' },
    { id: 'midnight', name: 'Midnight', color: 'bg-violet-950', border: 'border-violet-500', description: 'Mysterious purple.' },
    { id: 'coffee', name: 'Coffee House', color: 'bg-amber-950', border: 'border-amber-600', description: 'Cozy and warm.' },
    { id: 'rose', name: 'Rose Gold', color: 'bg-rose-950', border: 'border-rose-400', description: 'Soft and elegant.' },
    { id: 'arctic', name: 'Arctic Ice', color: 'bg-cyan-950', border: 'border-cyan-400', description: 'Cool and crisp.' },
    { id: 'terminal', name: 'Matrix', color: 'bg-green-950', border: 'border-green-500', description: 'Hacker console.' },
];

const FONT_SIZES = [
    { id: 'text-xs', label: 'Tiny' },
    { id: 'text-sm', label: 'Normal' },
    { id: 'text-base', label: 'Large' },
    { id: 'text-lg', label: 'Huge' },
];

const BUBBLE_SHAPES = [
    { id: 'rounded-2xl', label: 'Round', icon: Circle },
    { id: 'rounded-lg', label: 'Boxy', icon: Square },
    { id: 'rounded-none', label: 'Sharp', icon: MousePointer2 },
];

const FONT_FAMILIES = [
    { id: 'sans', label: 'Default', font: 'font-sans' },
    { id: 'serif', label: 'Serif', font: 'font-serif' },
    { id: 'mono', label: 'Mono', font: 'font-mono' },
    { id: 'dyslexic', label: 'Dyslexic', font: 'font-[Comic_Sans_MS]' },
];

// Helper Component for consistent toggles
function ToggleCard({ title, description, icon: Icon, value, onChange, accentColor }: any) {
    const accent = ACCENT_COLORS.find(c => c.id === accentColor) || ACCENT_COLORS[0];

    return (
        <div
            onClick={onChange}
            className="flex items-center justify-between p-4 rounded-xl bg-black/20 border border-white/5 hover:bg-white/5 cursor-pointer transition-all group"
        >
            <div className="flex items-center gap-4">
                <div className={`p-3 rounded-full transition-colors ${value ? `bg-current/20 ${accent.text}` : 'bg-zinc-800 text-zinc-500'}`}>
                    <Icon size={24} />
                </div>
                <div>
                    <h4 className="font-medium text-white">{title}</h4>
                    <p className="text-sm text-zinc-500">{description}</p>
                </div>
            </div>
            <div className={`w-12 h-7 rounded-full relative transition-colors ${value ? accent.color : 'bg-zinc-700'}`}>
                <div className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform shadow-md ${value ? 'translate-x-5' : 'translate-x-0'}`} />
            </div>
        </div>
    );
}

// Optimized Saturation Slider
function SaturationSlider({ value, onChange, accentColor }: { value: number, onChange: (val: number) => void, accentColor: string }) {
    const [localValue, setLocalValue] = useState(value);
    const accent = ACCENT_COLORS.find(c => c.id === accentColor) || ACCENT_COLORS[0];

    // Sync if external value changes
    useEffect(() => {
        setLocalValue(value);
    }, [value]);

    return (
        <div className="flex items-center gap-4 bg-black/20 p-4 rounded-xl border border-white/5">
            <span className="text-xs text-zinc-500">B&W</span>
            <input
                type="range"
                min="0"
                max="200"
                value={localValue}
                onChange={(e) => setLocalValue(Number(e.target.value))}
                onMouseUp={() => onChange(localValue)}
                onTouchEnd={() => onChange(localValue)}
                className={`flex-1 h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-[${accent.color.replace('bg-', '')}]`}
                style={{ accentColor: accent.id === 'purple' ? '#a855f7' : accent.id === 'blue' ? '#3b82f6' : accent.id === 'emerald' ? '#10b981' : accent.id === 'rose' ? '#f43f5e' : accent.id === 'amber' ? '#f59e0b' : '#06b6d4' }}
            />
            <span className="text-xs text-zinc-500">Vibrant</span>
            <span className="text-sm font-mono text-white w-12 text-right">{localValue}%</span>
        </div>
    );
}

export default function SettingsModal({
    isOpen,
    onClose,
    currentTheme,
    setTheme,
    soundEnabled,
    setSoundEnabled,
    compactMode,
    setCompactMode,
    fontSize,
    setFontSize,
    bubbleShape,
    setBubbleShape,
    highContrast,
    setHighContrast,
    reducedMotion,
    setReducedMotion,
    fontFamily,
    setFontFamily,
    saturation,
    setSaturation,
    accentColor,
    setAccentColor
}: SettingsModalProps) {
    const [activeTab, setActiveTab] = useState<'appearance' | 'display' | 'accessibility' | 'advanced'>('appearance');

    const currentAccent = ACCENT_COLORS.find(c => c.id === accentColor) || ACCENT_COLORS[0];

    if (!isOpen) return null;

    return createPortal(
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal */}
            <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{
                    layout: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 },
                    scale: { duration: 0.2 }
                }}
                className="relative w-full max-w-3xl bg-zinc-900/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
                style={{ willChange: "transform, height" }}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-white/5">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Palette size={20} className={currentAccent.text} />
                        Studio Settings
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex px-4 border-b border-white/5 overflow-x-auto flex-shrink-0">
                    {[
                        { id: 'appearance', label: 'Theme', icon: Palette },
                        { id: 'display', label: 'Display', icon: Monitor },
                        { id: 'accessibility', label: 'Accessibility', icon: Eye },
                        { id: 'advanced', label: 'Advanced', icon: Layout },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={`flex items-center gap-2 px-4 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id
                                ? `${currentAccent.border} text-white`
                                : 'border-transparent text-zinc-400 hover:text-zinc-200'
                                }`}
                        >
                            <tab.icon size={16} />
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div
                    className={`p-6 overflow-y-auto flex-1 min-h-0 overscroll-contain touch-pan-y 
                    scrollbar-thin 
                    [&::-webkit-scrollbar-thumb]:bg-white/10 
                    [&::-webkit-scrollbar-thumb]:hover:bg-white/20
                    [&::-webkit-scrollbar-track]:bg-transparent`}
                    onWheel={(e) => {
                        e.stopPropagation();
                    }}
                >
                    <AnimatePresence mode="popLayout">

                        {/* APPEARANCE TAB */}
                        {activeTab === 'appearance' && (
                            <motion.div
                                key="appearance"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 10 }}
                                className="space-y-8"
                            >
                                {/* Accent Color Selection */}
                                <div>
                                    <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                                        <Zap size={16} /> Accent Color
                                    </h3>
                                    <div className="flex flex-wrap gap-3">
                                        {ACCENT_COLORS.map((accent) => (
                                            <button
                                                key={accent.id}
                                                onClick={() => setAccentColor(accent.id)}
                                                className={`group relative w-12 h-12 rounded-full flex items-center justify-center transition-all ${accent.color} ${accentColor === accent.id ? 'ring-4 ring-white/20 scale-110 shadow-lg' : 'hover:scale-105 opacity-80 hover:opacity-100'}`}
                                                title={accent.label}
                                            >
                                                {accentColor === accent.id && (
                                                    <Check size={20} className="text-white drop-shadow-md" />
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="h-px bg-white/10" />

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {THEMES.map((theme) => (
                                        <button
                                            key={theme.id}
                                            onClick={() => setTheme(theme.id)}
                                            className={`group relative overflow-hidden rounded-xl border p-4 text-left transition-all ${currentTheme === theme.id
                                                ? `${currentAccent.border} bg-white/5 ring-1 ${currentAccent.ring.replace('ring-', 'ring-')}/50`
                                                : 'border-white/10 bg-black/20 hover:border-white/20 hover:bg-white/5'
                                                }`}
                                        >
                                            <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-white/5 to-transparent pointer-events-none`} />

                                            <div className="flex items-center gap-4 mb-3">
                                                <div className={`w-12 h-12 rounded-full ${theme.color} border ${theme.border} shadow-lg`} />
                                                <div>
                                                    <h3 className={`font-bold ${currentTheme === theme.id ? 'text-white' : 'text-zinc-300'}`}>{theme.name}</h3>
                                                    <p className="text-xs text-zinc-500">{theme.description}</p>
                                                </div>
                                            </div>

                                            <div className="space-y-2 opacity-50 group-hover:opacity-80 transition-opacity transform scale-95 group-hover:scale-100 duration-300 origin-left">
                                                <div className="h-2 w-3/4 rounded-full bg-white/10" />
                                                <div className="h-2 w-1/2 rounded-full bg-white/10" />
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {/* DISPLAY TAB */}
                        {activeTab === 'display' && (
                            <motion.div
                                key="display"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 10 }}
                                className="space-y-8"
                            >
                                {/* Font Size */}
                                <div>
                                    <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                                        <Type size={16} /> Font Size
                                    </h3>
                                    <div className="bg-black/20 p-1 rounded-xl flex">
                                        {FONT_SIZES.map((size) => (
                                            <button
                                                key={size.id}
                                                onClick={() => setFontSize(size.id)}
                                                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${fontSize === size.id
                                                    ? 'bg-white/10 text-white shadow-sm'
                                                    : 'text-zinc-500 hover:text-zinc-300'
                                                    }`}
                                            >
                                                {size.label}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="mt-4 p-4 bg-black/20 rounded-xl border border-white/5 text-center">
                                        <p className={`${fontSize} text-zinc-300 transition-all font-medium`}>
                                            The quick brown fox jumps over the lazy dog.
                                        </p>
                                    </div>
                                </div>

                                {/* Font Family */}
                                <div>
                                    <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                                        <Type size={16} /> Font Style
                                    </h3>
                                    <div className="grid grid-cols-2 gap-3">
                                        {FONT_FAMILIES.map((font) => (
                                            <button
                                                key={font.id}
                                                onClick={() => setFontFamily(font.id)}
                                                className={`flex items-center justify-between p-3 rounded-lg border transition-all ${fontFamily === font.id
                                                    ? `bg-white/5 ${currentAccent.border} text-white`
                                                    : 'bg-black/20 border-white/5 text-zinc-400 hover:bg-white/5'
                                                    }`}
                                            >
                                                <span className={`text-sm ${font.font}`}>{font.label}</span>
                                                {fontFamily === font.id && <div className={`w-2 h-2 rounded-full ${currentAccent.color}`} />}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Bubble Shape */}
                                <div>
                                    <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                                        <Square size={16} /> Bubble Shape
                                    </h3>
                                    <div className="grid grid-cols-3 gap-4">
                                        {BUBBLE_SHAPES.map((shape) => (
                                            <button
                                                key={shape.id}
                                                onClick={() => setBubbleShape(shape.id)}
                                                className={`flex flex-col items-center gap-3 p-4 rounded-xl border transition-all ${bubbleShape === shape.id
                                                    ? `bg-white/5 ${currentAccent.border} text-white`
                                                    : 'bg-black/20 border-white/5 text-zinc-500 hover:bg-white/5'
                                                    }`}
                                            >
                                                <div className={`w-8 h-8 bg-current opacity-20 ${shape.id === 'rounded-none' ? 'rounded-none' : shape.id}`} />
                                                <span className="text-sm font-medium">{shape.label}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Saturation Slider Optimized */}
                                <div>
                                    <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                                        <Activity size={16} /> Screen Saturation
                                    </h3>
                                    <SaturationSlider
                                        value={saturation}
                                        onChange={setSaturation}
                                        accentColor={accentColor}
                                    />
                                    <p className="text-[10px] text-zinc-500 mt-2 text-right">Adjusts global color intensity.</p>
                                </div>
                            </motion.div>
                        )}

                        {/* ACCESSIBILITY TAB */}
                        {activeTab === 'accessibility' && (
                            <motion.div
                                key="accessibility"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 10 }}
                                className="space-y-4"
                            >
                                <div className="grid grid-cols-1 gap-3">
                                    <ToggleCard
                                        title="High Contrast"
                                        description="Increase colors distinction"
                                        icon={Eye}
                                        value={highContrast}
                                        onChange={() => setHighContrast(!highContrast)}
                                        accentColor={accentColor}
                                    />
                                    <ToggleCard
                                        title="Reduced Motion"
                                        description="Minimize animations"
                                        icon={Zap} // Using Zap as 'motion/energy' icon
                                        value={reducedMotion}
                                        onChange={() => setReducedMotion(!reducedMotion)}
                                        accentColor={accentColor}
                                    />

                                </div>
                            </motion.div>
                        )}

                        {/* ADVANCED TAB */}
                        {activeTab === 'advanced' && (
                            <motion.div
                                key="advanced"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 10 }}
                                className="space-y-6"
                            >
                                <div className="space-y-3">
                                    <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-2">General</h3>
                                    <ToggleCard
                                        title="Sound Effects"
                                        description="Audio cues for interactions"
                                        icon={Volume2}
                                        value={soundEnabled}
                                        onChange={() => setSoundEnabled(!soundEnabled)}
                                        accentColor={accentColor}
                                    />
                                    <ToggleCard
                                        title="Compact Mode"
                                        description="Maximize information density"
                                        icon={Layout}
                                        value={compactMode}
                                        onChange={() => setCompactMode(!compactMode)}
                                        accentColor={accentColor}
                                    />
                                </div>
                            </motion.div>
                        )}

                    </AnimatePresence>
                </div>
            </motion.div>
        </div>,
        document.body
    );
}
