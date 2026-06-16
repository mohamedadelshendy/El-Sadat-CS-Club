import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface Event {
    id: string;
    index: string;
    title: string;
    category: string;
    description: string;
    date: string;
}

const events: Event[] = [
    {
        id: "1",
        index: "01",
        title: "System Design Patterns",
        category: "Workshop",
        description: "Mastering scalable architecture decisions for high-load interactions.",
        date: "OCT 12, 2025"
    },
    {
        id: "2",
        index: "02",
        title: "The Neon Hackathon",
        category: "Competition",
        description: "48 hours to build the future of decentralized interfaces.",
        date: "NOV 05, 2025"
    },
    {
        id: "3",
        index: "03",
        title: "Future of React",
        category: "Tech Talk",
        description: "Deep dive into server components and the next era of UI.",
        date: "DEC 10, 2025"
    },
    {
        id: "4",
        index: "04",
        title: "AI Agents Ecosystem",
        category: "Seminar",
        description: "Building autonomous agents that actually work in production.",
        date: "JAN 15, 2026"
    },
    {
        id: "5",
        index: "05",
        title: "Cyber Security Ops",
        category: "Workshop",
        description: "Red team vs Blue team simulation in real-time.",
        date: "FEB 22, 2026"
    }
];

const EventCard = ({ event }: { event: Event }) => {
    return (
        <motion.div
            className="group relative h-[450px] w-[320px] md:w-[400px] shrink-0 bg-white cursor-pointer overflow-hidden border border-zinc-200"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            whileHover={{ y: -10 }}
        >
            {/* Hover Border Effect */}
            <div className="absolute inset-0 border-[3px] border-transparent transition-all duration-300 group-hover:border-black" />

            <div className="relative h-full flex flex-col justify-between p-8 text-black">
                {/* Top: Index & Date */}
                <div className="flex justify-between items-start opacity-50 font-mono text-sm tracking-widest uppercase">
                    <span>{event.index}</span>
                    <span>{event.date}</span>
                </div>

                {/* Middle: Content */}
                <div className="space-y-6">
                    {/* Category Tag */}
                    <div className="inline-block px-3 py-1 bg-black text-white text-xs font-bold tracking-widest uppercase mb-2">
                        {event.category}
                    </div>

                    {/* Title */}
                    <div className="overflow-hidden">
                        <motion.h3
                            className="text-3xl md:text-4xl font-black leading-[0.9] tracking-tighter uppercase group-hover:-translate-y-2 transition-transform duration-300"
                            transition={{ duration: 0.3 }}
                        >
                            {event.title}
                        </motion.h3>
                    </div>

                    {/* Description */}
                    <p className="text-sm font-medium leading-relaxed opacity-70 line-clamp-2 max-w-[90%]">
                        {event.description}
                    </p>
                </div>

                {/* Bottom: Action */}
                <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <span>View Details</span>
                    <ArrowRight className="w-4 h-4" />
                </div>
            </div>
        </motion.div>
    );
};

export default function Events() {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start start", "end end"]
    });

    const x = useTransform(scrollYProgress, [0, 1], ["1%", "-65%"]);

    return (
        <section ref={targetRef} className="relative h-[300vh] bg-black">
            <div className="sticky top-0 flex h-screen flex-col overflow-hidden">

                {/* Header Area */}
                <div className="container mx-auto px-4 md:px-8 pt-12 md:pt-20 mb-8 md:mb-12 pointer-events-none">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-[12vw] md:text-[8vw] font-black tracking-tighter text-white leading-[0.8]">
                            EVENTS
                        </h2>
                        <div className="flex items-center gap-4 mt-4 text-zinc-400 font-mono text-xs md:text-sm tracking-[0.2em] uppercase">
                            <span>Workshops</span>
                            <span className="w-1 h-1 bg-zinc-700 rounded-full" />
                            <span>Hackathons</span>
                            <span className="w-1 h-1 bg-zinc-700 rounded-full" />
                            <span>Competitions</span>
                        </div>
                    </motion.div>
                </div>

                {/* Horizontal Scroll Track */}
                <div className="flex h-full items-center pl-4 md:pl-20">
                    <motion.div style={{ x }} className="flex gap-4 md:gap-8">
                        {events.map((event) => (
                            <EventCard key={event.id} event={event} />
                        ))}
                        {/* End Spacer */}
                        <div className="w-[10vw]" />
                    </motion.div>
                </div>

                {/* Progress Bar */}
                <div className="absolute bottom-10 left-8 md:left-20 right-8 md:right-20 h-[2px] bg-zinc-900 overflow-hidden">
                    <motion.div
                        className="h-full bg-white"
                        style={{ scaleX: scrollYProgress, transformOrigin: "0%" }}
                    />
                </div>
            </div>
        </section>
    );
}
