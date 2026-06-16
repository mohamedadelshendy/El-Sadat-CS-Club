import { useEffect, useRef } from "react";
import Matter from "matter-js";

interface BallpitProps {
    count?: number;
    gravity?: number;
    friction?: number;
    wallBounce?: number;
    followCursor?: boolean;
    colors?: string[];
    maxSize?: number;
    minSize?: number;
}

export const Ballpit = ({
    count = 50,
    gravity = 0.5,
    friction = 0.9975,
    wallBounce = 0.95,
    followCursor = true,
    colors = ["#ff0000", "#00ff00", "#0000ff"],
    maxSize = 30,
    minSize = 10,
}: BallpitProps) => {
    const sceneRef = useRef<HTMLDivElement>(null);
    const engineRef = useRef<Matter.Engine>(null);
    const renderRef = useRef<Matter.Render>(null);
    const runnerRef = useRef<Matter.Runner>(null);
    const mouseConstraintRef = useRef<Matter.MouseConstraint>(null);

    useEffect(() => {
        if (!sceneRef.current) return;

        // Dimensions
        const width = sceneRef.current.clientWidth;
        const height = sceneRef.current.clientHeight;

        // Module aliases
        const Engine = Matter.Engine,
            Render = Matter.Render,
            Runner = Matter.Runner,
            Bodies = Matter.Bodies,
            Composite = Matter.Composite,
            Mouse = Matter.Mouse,
            MouseConstraint = Matter.MouseConstraint;


        // Create engine
        const engine = Engine.create();
        engineRef.current = engine;

        // Set gravity
        engine.gravity.y = gravity;

        // Create renderer
        const render = Render.create({
            element: sceneRef.current,
            engine: engine,
            options: {
                width,
                height,
                background: "transparent",
                wireframes: false,
                pixelRatio: window.devicePixelRatio,
            },
        });
        renderRef.current = render;

        // Create walls
        const wallOptions = {
            isStatic: true,
            render: { visible: false },
            restitution: wallBounce,
        };

        const floor = Bodies.rectangle(width / 2, height + 25, width, 50, wallOptions);
        const leftWall = Bodies.rectangle(-25, height / 2, 50, height, wallOptions);
        const rightWall = Bodies.rectangle(width + 25, height / 2, 50, height, wallOptions);
        // Ceiling is optional, usually open for a "pit" feel, but let's add one far up if needed or keep open.
        // Let's keep it open or add a very high ceiling so balls don't fly out forever.
        // Actually, for a visual effect, keeping them in view is good.
        // const ceiling = Bodies.rectangle(width / 2, -1000, width, 50, wallOptions);

        Composite.add(engine.world, [floor, leftWall, rightWall]);

        // Create balls
        const balls: Matter.Body[] = [];
        for (let i = 0; i < count; i++) {
            const radius = minSize + Math.random() * (maxSize - minSize);
            const x = Math.random() * width;
            const y = Math.random() * -height; // Start above

            const color = colors[Math.floor(Math.random() * colors.length)];

            const ball = Bodies.circle(x, y, radius, {
                restitution: 0.9,
                friction: 0.001,
                frictionAir: (1 - friction) * 0.1, // Approximate mapping
                render: {
                    fillStyle: color,
                }
            });
            balls.push(ball);
        }

        Composite.add(engine.world, balls);

        // Mouse control
        if (followCursor) {
            const mouse = Mouse.create(render.canvas);
            const mouseConstraint = MouseConstraint.create(engine, {
                mouse: mouse,
                constraint: {
                    stiffness: 0.2,
                    render: {
                        visible: false,
                    },
                },
            });
            mouseConstraintRef.current = mouseConstraint;
            Composite.add(engine.world, mouseConstraint);

            // Allow scrolling without capturing mouse completely (optional, depends on use case)
            // mouse.element.removeEventListener("wheel", mouse.mousewheel);
            // mouse.element.removeEventListener("DOMMouseScroll", mouse.mousewheel);
        }

        // Run the engine
        Render.run(render);

        // Create runner
        const runner = Runner.create();
        runnerRef.current = runner;
        Runner.run(runner, engine);

        // Resize handler
        const handleResize = () => {
            if (!sceneRef.current || !renderRef.current) return;

            const newWidth = sceneRef.current.clientWidth;
            const newHeight = sceneRef.current.clientHeight;

            renderRef.current.canvas.width = newWidth;
            renderRef.current.canvas.height = newHeight;

            // Reposition walls
            Matter.Body.setPosition(floor, { x: newWidth / 2, y: newHeight + 25 });
            Matter.Body.setPosition(leftWall, { x: -25, y: newHeight / 2 });
            Matter.Body.setPosition(rightWall, { x: newWidth + 25, y: newHeight / 2 });

            // Update vertices for walls if dimensions change significantly (rectangles need recreating or scaling)
            // For simple resizing, just recreating bodies or scaling might be needed.
            // Easiest is to set position and vertices.
            Matter.Body.setVertices(floor, Matter.Bodies.rectangle(newWidth / 2, newHeight + 25, newWidth, 50).vertices);
            Matter.Body.setVertices(leftWall, Matter.Bodies.rectangle(-25, newHeight / 2, 50, newHeight).vertices);
            Matter.Body.setVertices(rightWall, Matter.Bodies.rectangle(newWidth + 25, newHeight / 2, 50, newHeight).vertices);
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);

            Render.stop(render);
            Runner.stop(runner);
            if (engineRef.current) {
                Composite.clear(engineRef.current.world, false);
                Engine.clear(engineRef.current);
            }
            if (renderRef.current) {
                renderRef.current.canvas.remove();
                renderRef.current.textures = {};
            }
        };
    }, [count, gravity, friction, wallBounce, followCursor, colors, maxSize, minSize]);

    return <div ref={sceneRef} className="w-full h-full" />;
};
