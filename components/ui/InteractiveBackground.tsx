
import { useEffect, useRef } from 'react';

export default function InteractiveBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        const gap = 50; // Distance between points
        const cols = Math.ceil(width / gap);
        const rows = Math.ceil(height / gap);

        let points: Point[] = [];
        const mouse = { x: -1000, y: -1000 };

        class Point {
            x: number;
            y: number;
            ox: number; // Original X
            oy: number; // Original Y
            vx: number;
            vy: number;
            friction: number;
            springFactor: number;

            constructor(x: number, y: number) {
                this.x = x;
                this.y = y;
                this.ox = x;
                this.oy = y;
                this.vx = 0;
                this.vy = 0;
                this.friction = 0.90; // Dampening
                this.springFactor = 0.1; // Snap back speed
            }

            update() {
                // Return to original position (Spring force)
                const dx = this.ox - this.x;
                const dy = this.oy - this.y;

                this.vx += dx * this.springFactor;
                this.vy += dy * this.springFactor;

                // Mouse Interaction (Variable Repulsion)
                const mdx = mouse.x - this.x;
                const mdy = mouse.y - this.y;
                const dist = Math.sqrt(mdx * mdx + mdy * mdy);
                const maxDist = 250;

                if (dist < maxDist) {
                    const angle = Math.atan2(mdy, mdx);
                    const force = (maxDist - dist) / maxDist;
                    // Push away
                    const push = force * 15;
                    this.vx -= Math.cos(angle) * push;
                    this.vy -= Math.sin(angle) * push;
                }

                // Physics
                this.vx *= this.friction;
                this.vy *= this.friction;

                this.x += this.vx;
                this.y += this.vy;
            }
        }

        function init() {
            points = [];
            for (let i = 0; i <= cols; i++) {
                for (let j = 0; j <= rows; j++) {
                    points.push(new Point(i * gap, j * gap));
                }
            }
        }

        function animate() {
            if (!ctx || !canvas) return;
            ctx.clearRect(0, 0, width, height);

            // Draw connections
            // We'll draw slightly translucent lines to form a mesh
            ctx.beginPath();

            // Draw Horizontal Lines
            for (let i = 0; i <= cols; i++) {
                // Create a path for each column
                // Actually, let's just loop points and connect right/down neighbors
            }

            // More efficient: Loop points, connect to right and bottom neighbor
            for (let i = 0; i < points.length; i++) {
                const p = points[i];
                p.update();

                // Calculate color intensity based on displacement



                // Base faint grid
                // Highlight active areas with Neon Cyan/Purple

                // Connect Right
                if (i % (rows + 1) !== rows) { // Not bottom row actually loop logic depends on order
                    // Grid logic: point[col][row]
                    // Let's rely on simple neighbor math assuming grid order
                }
            }

            // Simpler rendering for "Creative" look:
            // Connect points with curves or just lines
            for (let i = 0; i < points.length; i++) {
                const p = points[i];

                // Neighbors


                // Check bounds for "right" neighbor (next column)
                // Since we fill column by column (i loop outer, j loop inner in init? No j is inner)
                // My init loop: i(cols) -> j(rows). So consecutive points are in SAME COLUMN (vertical).
                // So p[i+1] is neighbor BELOW.
                // p[i + rows + 1] is neighbor to RIGHT.

                const r = Math.floor(i / (rows + 1)); // current col index
                const c = i % (rows + 1); // current row index

                const isLastRow = c === rows;
                const isLastCol = r === cols;

                const displacement = Math.sqrt((p.x - p.ox) ** 2 + (p.y - p.oy) ** 2);

                // Dynamic Color
                // Blue/Zinc for static, Cyan/Purple for moving
                let rC = 39, gC = 39, bC = 42; // Zinc-800
                if (displacement > 2) {
                    rC = 16 + (displacement * 10);
                    gC = 185 + (displacement * 5); // Emerald hint
                    bC = 129 + (displacement * 10);
                }

                const alpha = 0.2 + (displacement / 100);

                // Draw Vertical Line (to bottom)
                if (!isLastRow) {
                    const p2 = points[i + 1];
                    if (p2) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        // Quadratic curve for fluid feel? No, straight lines for mesh is faster/cleaner
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(${rC}, ${gC}, ${bC}, ${alpha})`;
                        ctx.lineWidth = 1 + (displacement / 20);
                        ctx.stroke();
                    }
                }

                // Draw Horizontal Line (to right)
                if (!isLastCol) {
                    const p3 = points[i + (rows + 1)];
                    if (p3) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p3.x, p3.y);
                        // Use max displacement of pair for color
                        const d3 = Math.sqrt((p3.x - p3.ox) ** 2 + (p3.y - p3.oy) ** 2);
                        const maxD = Math.max(displacement, d3);

                        let rC2 = 113, gC2 = 113, bC2 = 122; // Zinc-500
                        if (maxD > 2) {
                            // Purple/Cyan mix
                            rC2 = 59 + (maxD * 5);
                            gC2 = 130 + (maxD * 5);
                            bC2 = 246 + (maxD * 2);
                        }
                        const alpha2 = 0.15 + (maxD / 100);

                        ctx.strokeStyle = `rgba(${rC2}, ${gC2}, ${bC2}, ${alpha2})`;
                        ctx.lineWidth = 1 + (maxD / 20);
                        ctx.stroke();
                    }
                }

                // Draw dots at vertices if moving
                if (displacement > 5) {
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
                    ctx.fillStyle = '#ffffff';
                    ctx.fill();
                }
            }

            requestAnimationFrame(animate);
        }

        init();
        animate();

        const handleResize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            // Re-init with new dimensions
            // Wait for debounce in real app, but direct init is ok here
            init();
        };

        const handleMouseMove = (e: MouseEvent) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        };

        // Touch support
        const handleTouchMove = (e: TouchEvent) => {
            if (e.touches.length > 0) {
                mouse.x = e.touches[0].clientX;
                mouse.y = e.touches[0].clientY;
            }
        }

        window.addEventListener('resize', handleResize);
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('touchmove', handleTouchMove);

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('touchmove', handleTouchMove);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 z-0 pointer-events-none opacity-60 mix-blend-screen"
        />
    );
}
