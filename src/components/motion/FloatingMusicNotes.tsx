"use client";

import React, { useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type NoteShape = "single" | "beamed" | "double" | "clef";

interface AmbientNote {
  id: number;
  shape: NoteShape;
  left: string;
  top: string;
  size: number;
  color: string;
  glow: string;
  driftX: number;
  riseY: number;
  rotateFrom: number;
  rotateTo: number;
  duration: number;
  delay: number;
}

interface BurstNote {
  id: number;
  shape: NoteShape;
  x: number;
  y: number;
  driftX: number;
  riseY: number;
  size: number;
  color: string;
  glow: string;
  rotate: number;
}

const AMBIENT_NOTES: AmbientNote[] = [
  {
    id: 1,
    shape: "beamed",
    left: "8%",
    top: "68%",
    size: 20,
    color: "#FFC400",
    glow: "rgba(255,196,0,0.65)",
    driftX: -24,
    riseY: -120,
    rotateFrom: -12,
    rotateTo: 14,
    duration: 5.4,
    delay: 0,
  },
  {
    id: 2,
    shape: "single",
    left: "24%",
    top: "42%",
    size: 16,
    color: "#00E5FF",
    glow: "rgba(0,229,255,0.65)",
    driftX: 28,
    riseY: -135,
    rotateFrom: 10,
    rotateTo: -16,
    duration: 6.1,
    delay: 0.9,
  },
  {
    id: 3,
    shape: "double",
    left: "44%",
    top: "52%",
    size: 22,
    color: "#FFD700",
    glow: "rgba(255,215,0,0.6)",
    driftX: 18,
    riseY: -145,
    rotateFrom: -8,
    rotateTo: 18,
    duration: 5.8,
    delay: 1.7,
  },
  {
    id: 4,
    shape: "single",
    left: "61%",
    top: "38%",
    size: 17,
    color: "#FFFFFF",
    glow: "rgba(255,255,255,0.45)",
    driftX: -20,
    riseY: -125,
    rotateFrom: 14,
    rotateTo: -10,
    duration: 6.4,
    delay: 2.3,
  },
  {
    id: 5,
    shape: "beamed",
    left: "76%",
    top: "62%",
    size: 21,
    color: "#00E5FF",
    glow: "rgba(0,229,255,0.65)",
    driftX: 32,
    riseY: -150,
    rotateFrom: -14,
    rotateTo: 16,
    duration: 5.6,
    delay: 0.5,
  },
  {
    id: 6,
    shape: "clef",
    left: "88%",
    top: "48%",
    size: 24,
    color: "#FFC400",
    glow: "rgba(255,196,0,0.6)",
    driftX: -18,
    riseY: -135,
    rotateFrom: -10,
    rotateTo: 12,
    duration: 6.8,
    delay: 1.4,
  },
  {
    id: 7,
    shape: "single",
    left: "34%",
    top: "74%",
    size: 15,
    color: "#FFC400",
    glow: "rgba(255,196,0,0.55)",
    driftX: -16,
    riseY: -115,
    rotateFrom: 8,
    rotateTo: -14,
    duration: 5.2,
    delay: 2.9,
  },
  {
    id: 8,
    shape: "beamed",
    left: "53%",
    top: "76%",
    size: 19,
    color: "#00CFFF",
    glow: "rgba(0,207,255,0.6)",
    driftX: 22,
    riseY: -140,
    rotateFrom: -10,
    rotateTo: 15,
    duration: 6.0,
    delay: 3.4,
  },
  {
    id: 9,
    shape: "double",
    left: "16%",
    top: "26%",
    size: 16,
    color: "#FFFFFF",
    glow: "rgba(255,255,255,0.4)",
    driftX: 20,
    riseY: -105,
    rotateFrom: -6,
    rotateTo: 12,
    duration: 6.6,
    delay: 2.0,
  },
  {
    id: 10,
    shape: "single",
    left: "94%",
    top: "72%",
    size: 18,
    color: "#FFD700",
    glow: "rgba(255,215,0,0.55)",
    driftX: 24,
    riseY: -130,
    rotateFrom: 12,
    rotateTo: -16,
    duration: 5.9,
    delay: 1.1,
  },
];

function MusicNoteSvg({
  shape,
  size,
  color,
}: {
  shape: NoteShape;
  size: number;
  color: string;
}) {
  switch (shape) {
    case "single":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M11 17.5a3 3 0 1 1-2.5-2.96V5.5l8-2v3.2l-5.5 1.38V17.5Z"
            fill={color}
          />
        </svg>
      );
    case "beamed":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M9 18.2a2.6 2.6 0 1 1-1.9-2.5V6.6l11-2.6v9.7a2.6 2.6 0 1 1-1.9-2.5V6.6l-7.2 1.7v9.9Z"
            fill={color}
          />
        </svg>
      );
    case "double":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M8.5 18.4a2.4 2.4 0 1 1-1.7-2.3V6.2l11.4-2.4v10a2.4 2.4 0 1 1-1.7-2.3V8.7l-8 1.7v8Zm0-9.6 8-1.7V5.8l-8 1.7v1.3Z"
            fill={color}
          />
        </svg>
      );
    case "clef":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12.6 3.2c1.8 0 2.9 1.3 2.9 3.1 0 2.1-1.6 3.9-3.6 5.2l.4 2.2c.4-.1.8-.1 1.2-.1 2.2 0 3.9 1.6 3.9 3.7 0 2-1.5 3.6-3.6 3.8l.4 1.9h-1.6l-.4-1.9c-2.2-.2-3.9-1.9-3.9-4.1 0-1.9 1.2-3.4 2.9-4.3l-.5-2.7C9.4 9 8.7 7.6 8.7 6.2c0-1.8 1.7-3 3.9-3Zm-.1 12.1c-1.1.5-1.9 1.5-1.9 2.7 0 1.4 1 2.4 2.3 2.5l-.4-5.2Zm1.4 5.2c1.2-.2 2.1-1.1 2.1-2.3 0-1.3-.9-2.2-2.2-2.2-.2 0-.4 0-.6.1l.7 4.4ZM12.5 4.8c-1.1 0-2 .6-2 1.6 0 .8.4 1.7 1.1 2.4 1.3-1 2.2-2.1 2.2-3.1 0-.6-.5-.9-1.3-.9Z"
            fill={color}
          />
        </svg>
      );
  }
}

interface FloatingMusicNotesProps {
  className?: string;
}

/**
 * Notas musicais luminosas flutuando suavemente para fora da headline do Hero.
 */
export function FloatingMusicNotes({ className = "" }: FloatingMusicNotesProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-visible ${className}`}
    >
      {AMBIENT_NOTES.map((note) => (
        <motion.span
          key={note.id}
          initial={{
            opacity: 0,
            x: 0,
            y: 12,
            scale: 0.65,
            rotate: note.rotateFrom,
          }}
          animate={{
            opacity: [0, 0.9, 0.78, 0],
            x: [0, note.driftX * 0.45, note.driftX * -0.2, note.driftX],
            y: [12, note.riseY * 0.35, note.riseY * 0.75, note.riseY],
            scale: [0.65, 1.05, 0.96, 0.72],
            rotate: [note.rotateFrom, note.rotateTo, note.rotateFrom * 0.5, note.rotateTo],
          }}
          transition={{
            duration: note.duration,
            delay: note.delay,
            repeat: Infinity,
            ease: "easeOut",
          }}
          style={{
            left: note.left,
            top: note.top,
            filter: `drop-shadow(0 0 10px ${note.glow})`,
          }}
          className="absolute will-change-transform"
        >
          <MusicNoteSvg
            shape={note.shape}
            size={note.size}
            color={note.color}
          />
        </motion.span>
      ))}
    </div>
  );
}

/**
 * Wrapper interativo para a headline: ao passar o mouse sobre o título,
 * solta delicadas notas musicais douradas e azul neon sob demanda.
 */
export function InteractiveMusicalHeadline({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [bursts, setBursts] = useState<BurstNote[]>([]);
  const lastEmitRef = React.useRef<number>(0);
  const counterRef = React.useRef<number>(0);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const now = Date.now();
      if (now - lastEmitRef.current < 190) return;
      lastEmitRef.current = now;

      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const shapes: NoteShape[] = ["single", "beamed", "double"];
      const palette = [
        { color: "#FFC400", glow: "rgba(255,196,0,0.75)" },
        { color: "#00E5FF", glow: "rgba(0,229,255,0.75)" },
        { color: "#FFD700", glow: "rgba(255,215,0,0.7)" },
      ];
      const picked = palette[counterRef.current % palette.length];
      const shape = shapes[counterRef.current % shapes.length];
      const id = ++counterRef.current;

      const nextNote: BurstNote = {
        id,
        shape,
        x,
        y,
        driftX: (Math.random() - 0.5) * 70,
        riseY: -75 - Math.random() * 65,
        size: 14 + Math.round(Math.random() * 8),
        color: picked.color,
        glow: picked.glow,
        rotate: (Math.random() - 0.5) * 38,
      };

      setBursts((prev) => [...prev.slice(-14), nextNote]);
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((item) => item.id !== id));
      }, 1500);
    },
    []
  );

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`relative ${className}`}
    >
      <FloatingMusicNotes />

      {/* Interactive Pointer-Emitted Notes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-visible"
      >
        <AnimatePresence>
          {bursts.map((note) => (
            <motion.span
              key={note.id}
              initial={{
                opacity: 0,
                x: note.x,
                y: note.y,
                scale: 0.4,
                rotate: 0,
              }}
              animate={{
                opacity: [0, 0.95, 0],
                x: note.x + note.driftX,
                y: note.y + note.riseY,
                scale: [0.4, 1.12, 0.75],
                rotate: note.rotate,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
              style={{ filter: `drop-shadow(0 0 10px ${note.glow})` }}
              className="absolute left-0 top-0 will-change-transform"
            >
              <MusicNoteSvg
                shape={note.shape}
                size={note.size}
                color={note.color}
              />
            </motion.span>
          ))}
        </AnimatePresence>
      </div>

      <div className="relative z-10">{children}</div>
    </div>
  );
}
