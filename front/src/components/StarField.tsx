import { useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  depth: number;
  radius: number;
  phase: number;
  speed: number;
}

const STAR_COUNT = 200;
const PARALLAX_PX = 24;
const EASING = 0.05;

export function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context || reduce) return;

    let stars: Star[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    const pointer = { x: 0, y: 0 };
    const offset = { x: 0, y: 0 };

    function createStars(): Star[] {
      return Array.from({ length: STAR_COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        depth: 0.2 + Math.random() * 0.8,
        radius: 0.4 + Math.random() * 1.2,
        phase: Math.random() * Math.PI * 2,
        speed: 0.0008 + Math.random() * 0.0022,
      }));
    }

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = width * ratio;
      canvas!.height = height * ratio;
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      stars = createStars();
    }

    function draw(time: number) {
      offset.x += (pointer.x * PARALLAX_PX - offset.x) * EASING;
      offset.y += (pointer.y * PARALLAX_PX - offset.y) * EASING;
      context!.clearRect(0, 0, width, height);

      for (const star of stars) {
        const x = (star.x + offset.x * star.depth + width) % width;
        const y = (star.y + offset.y * star.depth + height) % height;
        const alpha = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(time * star.speed + star.phase));
        context!.beginPath();
        context!.fillStyle = `rgba(232, 241, 251, ${alpha})`;
        context!.arc(x, y, star.radius * star.depth + 0.3, 0, Math.PI * 2);
        context!.fill();
      }

      frame = requestAnimationFrame(draw);
    }

    function handlePointerMove(event: PointerEvent) {
      pointer.x = event.clientX / width - 0.5;
      pointer.y = event.clientY / height - 0.5;
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove);
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [reduce]);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
