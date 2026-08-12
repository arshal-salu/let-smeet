"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { StepId } from "@/lib/date-data";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  isRose?: boolean;
}

const PARTICLES: Particle[] = Array.from({ length: 24 }).map((_, i) => ({
  id: i,
  x: Math.floor((i * 4.7 + 6) % 94),
  y: Math.floor((i * 6.3 + 8) % 90),
  size: i % 4 === 0 ? 3.5 : i % 2 === 0 ? 2 : 1.5,
  duration: 7 + (i % 6) * 1.8,
  delay: (i % 7) * 0.5,
  opacity: 0.15 + (i % 4) * 0.08,
  isRose: i % 2 === 0,
}));

interface BackgroundEffectsProps {
  step?: StepId;
  accentColor?: string;
  selectedPlaceId?: string | null;
}

export function AmbientBackgroundEffects({
  step = "intro",
  accentColor = "rgba(244, 63, 94, 0.12)",
  selectedPlaceId,
}: BackgroundEffectsProps) {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10 select-none transition-colors duration-1000">
      {/* Romantic Pink gradient backdrop */}
      <div className="absolute inset-0 bg-[#1c0b18] bg-gradient-to-b from-[#280c21] via-[#1c0b18] to-[#140611]" />

      {/* Screen-specific atmospheric light layers */}
      <AnimatePresence mode="wait">
        {/* 1. INTRO: Romantic pink cinematic glow */}
        {step === "intro" && (
          <motion.div
            key="bg-intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <motion.div
              animate={{
                scale: [1, 1.15, 1],
                opacity: [0.7, 0.95, 0.7],
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-[15%] left-1/2 -translate-x-1/2 w-[420px] sm:w-[680px] h-[420px] sm:h-[680px] rounded-full blur-[120px] sm:blur-[160px] bg-gradient-to-b from-pink-500/30 via-rose-600/20 to-transparent"
            />
            <motion.div
              animate={{
                scale: [1.1, 0.95, 1.1],
                opacity: [0.35, 0.55, 0.35],
              }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-[20%] right-1/4 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full blur-[130px] bg-gradient-to-t from-pink-900/30 to-transparent"
            />
          </motion.div>
        )}

        {/* 2. DATE: Soft calendar-inspired pink atmosphere */}
        {step === "date" && (
          <motion.div
            key="bg-date"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            {/* Subtle calendar grid lattice texture */}
            <div
              className="absolute inset-0 opacity-[0.035]"
              style={{
                backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)`,
                backgroundSize: "32px 32px",
              }}
            />
            {/* Soft pink centered aura */}
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.6, 0.85, 0.6],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] sm:w-[600px] h-[380px] sm:h-[600px] rounded-full blur-[110px] sm:blur-[150px] bg-gradient-to-br from-pink-600/25 via-rose-500/20 to-transparent"
            />
          </motion.div>
        )}

        {/* 3. FOOD: Warm subtle pink atmosphere */}
        {step === "food" && (
          <motion.div
            key="bg-food"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            {/* Warm candlelit pink and molten rose ambient orbs */}
            <motion.div
              animate={{
                scale: [1, 1.14, 1],
                opacity: [0.6, 0.85, 0.6],
                y: [0, -15, 0],
              }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-[10%] left-1/3 -translate-x-1/2 w-[400px] sm:w-[620px] h-[400px] sm:h-[620px] rounded-full blur-[120px] sm:blur-[160px] bg-gradient-to-b from-pink-500/25 via-rose-600/20 to-transparent"
            />
            <motion.div
              animate={{
                scale: [1.1, 0.95, 1.1],
                opacity: [0.4, 0.6, 0.4],
              }}
              transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-0 right-1/4 w-[360px] sm:w-[500px] h-[360px] sm:h-[500px] rounded-full blur-[130px] bg-gradient-to-t from-pink-950/35 via-rose-900/25 to-transparent"
            />
          </motion.div>
        )}

        {/* 4. PLACE: Slightly more immersive atmosphere */}
        {step === "place" && (
          <motion.div
            key="bg-place"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            {/* Immersive venue-responsive dynamic lighting */}
            <motion.div
              animate={{
                scale: [1, 1.18, 1],
                opacity: [0.65, 0.95, 0.65],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-[15%] left-1/2 -translate-x-1/2 w-[450px] sm:w-[720px] h-[450px] sm:h-[720px] rounded-full blur-[120px] sm:blur-[170px]"
              style={{
                background: `radial-gradient(circle, ${accentColor} 0%, rgba(244, 114, 182, 0.15) 50%, transparent 75%)`,
              }}
            />
            <motion.div
              animate={{
                scale: [1.1, 0.92, 1.1],
                opacity: [0.4, 0.65, 0.4],
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-[-10%] right-[15%] w-[380px] sm:w-[550px] h-[380px] sm:h-[550px] rounded-full blur-[140px]"
              style={{
                background: selectedPlaceId === "park"
                  ? "radial-gradient(circle, rgba(16, 185, 129, 0.18) 0%, transparent 70%)"
                  : selectedPlaceId === "cinema"
                  ? "radial-gradient(circle, rgba(236, 72, 153, 0.22) 0%, transparent 70%)"
                  : "radial-gradient(circle, rgba(251, 113, 133, 0.2) 0%, transparent 70%)",
              }}
            />
          </motion.div>
        )}

        {/* 5. SUMMARY: Minimal dark pink background */}
        {step === "summary" && (
          <motion.div
            key="bg-summary"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            {/* Calm, muted minimal pink spotlight */}
            <motion.div
              animate={{
                opacity: [0.4, 0.6, 0.4],
                scale: [1, 1.06, 1],
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[340px] sm:w-[500px] h-[340px] sm:h-[500px] rounded-full blur-[130px] bg-pink-900/30"
            />
          </motion.div>
        )}

        {/* 6. PROPOSAL: Romantic breathing pink heart glow */}
        {step === "proposal" && (
          <motion.div
            key="bg-proposal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            {/* Highly focused, intimate breathing center glow */}
            <motion.div
              animate={{
                scale: [1, 1.25, 1],
                opacity: [0.55, 0.85, 0.55],
              }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] rounded-full blur-[100px] sm:blur-[140px] bg-gradient-to-r from-pink-600/30 via-rose-500/35 to-pink-600/30"
            />
            {/* Extra focused spotlight vignette */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(24,8,20,0.85)_100%)]" />
          </motion.div>
        )}

        {/* 7. CELEBRATION: Soft glowing pink atmosphere */}
        {step === "celebration" && (
          <motion.div
            key="bg-celebration"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0"
          >
            {/* Multi-layered radiant celebration glow */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.75, 1, 0.75],
              }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-[10%] left-1/2 -translate-x-1/2 w-[480px] sm:w-[750px] h-[480px] sm:h-[750px] rounded-full blur-[130px] sm:blur-[180px] bg-gradient-to-b from-pink-500/35 via-rose-500/25 to-transparent"
            />
            <motion.div
              animate={{
                scale: [1.15, 0.92, 1.15],
                opacity: [0.45, 0.75, 0.45],
              }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-[-10%] left-1/4 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] rounded-full blur-[140px] bg-gradient-to-tr from-pink-500/30 via-rose-600/30 to-transparent"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global subtle vignette overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(24,8,20,0.65)_100%)]" />

      {/* Floating ambient glowing motes with subtle 2D drift */}
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0 }}
          animate={{
            y: [-16, 16, -16],
            x: [-8, 8, -8],
            opacity: [p.opacity * 0.4, p.opacity, p.opacity * 0.4],
            scale: [0.85, 1.2, 0.85],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
          }}
          className={`absolute rounded-full blur-[0.5px] will-change-transform ${
            p.isRose
              ? "bg-rose-300 shadow-[0_0_10px_rgba(244,63,94,0.7)]"
              : "bg-amber-100 shadow-[0_0_8px_rgba(254,243,199,0.6)]"
          }`}
        />
      ))}
    </div>
  );
}

