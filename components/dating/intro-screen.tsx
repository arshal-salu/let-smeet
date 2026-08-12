"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Sparkles } from "lucide-react";
import { sounds } from "@/lib/sound-effects";

interface IntroScreenProps {
  onStart: () => void;
}

const NO_PHRASES = [
  "NO",
  "Are you sure? 🤨",
  "Nope 😜",
  "Too slow! 🏃‍♂️",
  "Can't click me! ✨",
  "Try again! 😉",
  "Missed me! 💨",
  "Only YES! ❤️",
  "Think again 👀",
  "Nice try! 🤭",
  "Still trying? 😂",
];

export function IntroScreen({ onStart }: IntroScreenProps) {
  const [noPosition, setNoPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [noCount, setNoCount] = useState<number>(0);
  const [hasDodged, setHasDodged] = useState<boolean>(false);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  const handleYesClick = () => {
    sounds.playTap();
    onStart();
  };

  const handleNoDodge = useCallback(() => {
    sounds.playTap();
    setHasDodged(true);
    setNoCount((prev) => prev + 1);

    // Compute random leap across safe viewport boundaries
    const safeRadiusX = typeof window !== "undefined" ? Math.min(window.innerWidth * 0.35, 170) : 140;
    const safeRadiusY = typeof window !== "undefined" ? Math.min(window.innerHeight * 0.26, 200) : 160;

    // Pick random angle with guaranteed distance
    const angle = Math.random() * Math.PI * 2;
    const distanceX = 90 + Math.random() * (safeRadiusX - 90);
    const distanceY = 70 + Math.random() * (safeRadiusY - 70);

    const nextX = Math.cos(angle) * distanceX;
    const nextY = Math.sin(angle) * distanceY;

    setNoPosition({
      x: Math.max(-safeRadiusX, Math.min(safeRadiusX, nextX)),
      y: Math.max(-safeRadiusY, Math.min(safeRadiusY, nextY)),
    });
  }, []);

  // Global mouse proximity listener to dodge even BEFORE the cursor touches the button
  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (!noButtonRef.current) return;
      const rect = noButtonRef.current.getBoundingClientRect();
      const btnCenterX = rect.left + rect.width / 2;
      const btnCenterY = rect.top + rect.height / 2;

      const distance = Math.hypot(e.clientX - btnCenterX, e.clientY - btnCenterY);

      // If cursor gets within 70px radius, trigger instant dodge!
      if (distance < 70) {
        handleNoDodge();
      }
    };

    window.addEventListener("mousemove", handleGlobalMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleGlobalMouseMove);
  }, [handleNoDodge]);

  // Container stagger for clean cinematic entrance
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.18,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20,
      filter: "blur(6px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.85,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  const currentNoPhrase = NO_PHRASES[noCount % NO_PHRASES.length];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="relative min-h-[100dvh] w-full flex flex-col justify-between items-center px-4 sm:px-6 py-4 sm:py-8 md:py-12 text-center select-none safe-top safe-bottom"
    >
      {/* Top Eyebrow Section */}
      <motion.div variants={itemVariants} className="pt-2 sm:pt-4">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-pink-950/40 border border-pink-500/20 backdrop-blur-md shadow-[0_2px_12px_rgba(0,0,0,0.3)]">
          <motion.span
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-1.5 h-1.5 rounded-full bg-pink-400 shadow-[0_0_8px_rgba(244,114,182,0.8)]"
          />
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-pink-200/90 font-medium">
            A QUICK QUESTION 👀
          </span>
        </div>
      </motion.div>

      {/* Main Center Editorial Content */}
      <div className="max-w-lg sm:max-w-xl w-full flex flex-col items-center py-4 sm:py-8">
        {/* Subtle decorative jewel spark */}
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center gap-3 mb-4 sm:mb-6"
        >
          <div className="w-8 sm:w-12 h-[1px] bg-gradient-to-r from-transparent to-pink-400/40" />
          <Sparkles className="w-3.5 h-3.5 text-pink-300/70" />
          <div className="w-8 sm:w-12 h-[1px] bg-gradient-to-l from-transparent to-pink-400/40" />
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          variants={itemVariants}
          className="font-editorial text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#fff0f5] leading-[1.14] text-balance mb-4 sm:mb-5 drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)]"
        >
          Hey, want to go on a date?
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-sm sm:text-base md:text-lg text-pink-200/80 font-light tracking-wide max-w-sm sm:max-w-md mx-auto text-balance leading-relaxed"
        >
          I put together a little plan for us.
        </motion.p>
      </div>

      {/* Bottom CTA Area: YES & Runaway Visible NO */}
      <motion.div
        variants={itemVariants}
        className="w-full max-w-xs sm:max-w-sm flex flex-col items-center gap-2.5 pb-2 sm:pb-4 relative"
      >
        <div className="w-full flex items-center justify-center gap-3 relative min-h-[56px]">
          {/* YES Button (Standard fixed size, never grows awkwardly) */}
          <motion.button
            onClick={handleYesClick}
            whileHover={{
              scale: 1.04,
              boxShadow: "0 0 45px rgba(244, 114, 182, 0.55)",
            }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 450, damping: 26 }}
            className="group relative flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-[#e11d48] via-[#ec4899] to-[#e11d48] bg-[length:200%_auto] hover:bg-right text-white font-semibold text-xs sm:text-sm tracking-wider uppercase shadow-[0_4px_28px_rgba(236,72,153,0.4)] border border-pink-300/40 transition-all duration-300 cursor-pointer overflow-hidden z-10"
          >
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform ease-out" />

            <span className="relative z-10 flex items-center gap-2 text-pink-50 tracking-[0.16em]">
              YES <Heart className="w-4 h-4 text-pink-100 fill-pink-100 inline" />
            </span>
            <ArrowRight className="relative z-10 w-4 h-4 text-pink-100 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.button>

          {/* NO Button (Clearly visible, prominently displays dynamic phrases, teleports instantly on hover/proximity) */}
          <motion.button
            ref={noButtonRef}
            onPointerEnter={handleNoDodge}
            onPointerOver={handleNoDodge}
            onPointerDown={(e) => {
              e.preventDefault();
              handleNoDodge();
            }}
            onMouseEnter={handleNoDodge}
            onMouseMove={handleNoDodge}
            onTouchStart={(e) => {
              e.preventDefault();
              handleNoDodge();
            }}
            onTouchMove={(e) => {
              e.preventDefault();
              handleNoDodge();
            }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleNoDodge();
            }}
            onFocus={handleNoDodge}
            animate={{
              x: noPosition.x,
              y: noPosition.y,
            }}
            transition={{
              type: "spring",
              stiffness: 750,
              damping: 18,
            }}
            className={`px-5 py-3.5 sm:px-6 sm:py-4 rounded-full bg-[#2a0d24]/90 hover:bg-[#340f2d] border border-pink-400/40 text-pink-100 font-semibold text-xs sm:text-sm tracking-wider uppercase backdrop-blur-xl cursor-pointer transition-colors select-none shadow-[0_4px_20px_rgba(0,0,0,0.5)] will-change-transform ${
              hasDodged
                ? "absolute z-30 shadow-[0_8px_30px_rgba(244,114,182,0.4)] pointer-events-auto ring-1 ring-pink-400/50"
                : "relative flex-1"
            }`}
          >
            <span className="whitespace-nowrap inline-block font-sans font-semibold text-pink-50 pointer-events-none drop-shadow-[0_1px_8px_rgba(0,0,0,0.6)]">
              {currentNoPhrase}
            </span>
          </motion.button>
        </div>

        {/* Playful hint text */}
        <span className="text-[10px] sm:text-[11px] text-pink-300/60 tracking-[0.18em] uppercase font-mono mt-1">
          {hasDodged ? "Only YES is the real choice ✨" : "Choose wisely 👀"}
        </span>
      </motion.div>
    </motion.div>
  );
}



