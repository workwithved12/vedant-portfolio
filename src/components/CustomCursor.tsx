import { useEffect, useRef, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';
import { useCursor } from '../context/CursorContext';

interface SpiderNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

export const CustomCursor = () => {
  const { cursorText, cursorVariant } = useCursor();
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerPos = useRef({ x: -999, y: -999, active: false });

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 26, stiffness: 360, mass: 0.45 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setIsTouchDevice(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      pointerPos.current = { x: e.clientX, y: e.clientY, active: true };
      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(target?.closest('a, button, [role="button"], input, textarea'));
      setIsHovering(isInteractive);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      pointerPos.current.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mouseX, mouseY, isVisible]);

  // Spider-Web Canvas Animation
  useEffect(() => {
    if (isTouchDevice) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const nodeCount = Math.min(65, Math.max(32, Math.floor((w * h) / 26000)));
    const nodes: SpiderNode[] = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      r: Math.random() * 1.4 + 0.8,
    }));

    const linkDist = 135;
    const cursorDist = 185;

    const tick = () => {
      ctx.clearRect(0, 0, w, h);

      const px = pointerPos.current.x;
      const py = pointerPos.current.y;
      const active = pointerPos.current.active;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;

        // Gentle attraction/repulsion web feel near cursor
        if (active) {
          const dx = px - n.x;
          const dy = py - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist < cursorDist && dist > 18) {
            n.x += (dx / dist) * 0.25;
            n.y += (dy / dist) * 0.25;
          }
        }

        // Draw node dot
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(242, 242, 242, 0.25)';
        ctx.fill();

        // Connect node-to-node spider threads
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < linkDist) {
            const alpha = (1 - d / linkDist) * 0.12;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(212, 212, 212, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Connect cursor-to-node spider-web strands
        if (active) {
          const dc = Math.hypot(px - n.x, py - n.y);
          if (dc < cursorDist) {
            const alpha = (1 - dc / cursorDist) * 0.4;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(n.x, n.y);
            ctx.strokeStyle = `rgba(242, 242, 242, ${alpha})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isTouchDevice]);

  if (isTouchDevice) return null;

  const hasText = cursorText.length > 0;

  return (
    <>
      {/* Spider-web network canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-40"
        aria-hidden="true"
      />

      {/* Precision Matte White Cursor */}
      {isVisible && (
        <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
          {!hasText && (
            <motion.div
              className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#F2F2F2] pointer-events-none -translate-x-1/2 -translate-y-1/2 shadow-[0_0_8px_rgba(255,255,255,0.45)]"
              style={{ x: mouseX, y: mouseY }}
            />
          )}

          <motion.div
            className={`fixed top-0 left-0 flex items-center justify-center pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-colors duration-200 ${
              hasText
                ? 'px-3 py-1.5 bg-[#F2F2F2] text-[#0D0D0D] shadow-xl border border-black/15'
                : cursorVariant === 'hover' || isHovering
                ? 'w-10 h-10 rounded-full border border-[#F2F2F2] bg-white/10'
                : 'w-7 h-7 rounded-full border border-white/45'
            }`}
            style={{ x: smoothX, y: smoothY }}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
          >
            {hasText && (
              <span className="text-[10px] font-mono font-bold tracking-wider uppercase whitespace-nowrap">
                {cursorText}
              </span>
            )}
          </motion.div>
        </div>
      )}
    </>
  );
};
