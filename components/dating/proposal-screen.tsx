"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles, ArrowLeft } from "lucide-react";
import { sounds } from "@/lib/sound-effects";

interface ProposalScreenProps {
  onAccept: (answer: string) => void;
  onBack?: () => void;
}

export function ProposalScreen({ onAccept, onBack }: ProposalScreenProps) {
  const [hoveredButton, setHoveredButton] = useState<"yes" | "absolutely" | null>(null);

  const handleChoice = (choice: string) => {
    sounds.playProposalYes();
    onAccept(choice);
  };

  const handleBackClick = () => {
    sounds.playTap();
    if (onBack) onBack();
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.28,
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
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="relative min-h-[100dvh] w-full flex flex-col justify-between items-center px-4 py-3 sm:py-6 text-center select-none safe-top safe-bottom"
    >
      {/* Top Header Section */}
      <div className="w-full max-w-lg flex items-center justify-between">
        {onBack ? (
          <motion.button
            variants={itemVariants}
            onClick={handleBackClick}
            whileHover={{ x: -2 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-pink-950/40 hover:bg-pink-900/60 border border-pink-500/20 text-xs text-pink-200 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="text-[11px] uppercase tracking-wider font-mono">Back</span>
          </motion.button>
        ) : (
          <div className="w-14" />
        )}

        <motion.div variants={itemVariants}>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-950/40 border border-pink-500/20 backdrop-blur-md">
            <Sparkles className="w-3 h-3 text-pink-300 animate-pulse" />
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-pink-200 font-medium">
              ONE QUICK THING 👀
            </span>
          </div>
        </motion.div>

        <div className="w-14" />
      </div>

      {/* Main Center Content with Cinematic Staggered Reveal */}
      <div className="max-w-lg w-full flex flex-col items-center py-2 sm:py-4">
        {/* Intimate Intro Line 1 */}
        <motion.p
          variants={itemVariants}
          className="text-xs sm:text-sm text-pink-300/70 font-mono tracking-widest uppercase mb-1"
        >
          Okay...
        </motion.p>

        {/* Intimate Line 2 */}
        <motion.p
          variants={itemVariants}
          className="text-xs sm:text-base md:text-lg text-pink-200/85 font-light tracking-wide mb-3 sm:mb-5 text-balance"
        >
          Just one last question.
        </motion.p>

        {/* Delicate Heart Accent */}
        <motion.div
          variants={itemVariants}
          className="relative mb-3 sm:mb-4"
        >
          <motion.div
            animate={{
              scale: [1, 1.18, 1],
              opacity: [0.75, 1, 0.75],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-pink-500/20 border border-pink-400/35 flex items-center justify-center shadow-[0_0_25px_rgba(244,114,182,0.4)]"
          >
            <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-pink-300 fill-pink-500/50" />
          </motion.div>
        </motion.div>

        {/* The Big Question */}
        <motion.h1
          variants={itemVariants}
          className="font-editorial text-2xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#fff0f5] leading-[1.15] text-balance mb-2 drop-shadow-[0_4px_30px_rgba(0,0,0,0.7)]"
        >
          Will you go on a date with me?
        </motion.h1>
      </div>

      {/* Bottom Action Area: Interactive Reactive Buttons */}
      <motion.div
        variants={itemVariants}
        className="w-full max-w-xs sm:max-w-sm flex flex-col gap-2.5 pt-1 pb-2 sm:pb-4"
      >
        {/* Option 1: YES ❤️ */}
        <motion.button
          onClick={() => handleChoice("YES ❤️")}
          onHoverStart={() => setHoveredButton("yes")}
          onHoverEnd={() => setHoveredButton(null)}
          animate={
            hoveredButton === "absolutely"
              ? { scale: 0.98, opacity: 0.85 }
              : { scale: 1, opacity: 1 }
          }
          whileHover={{
            scale: 1.04,
            y: -2,
            boxShadow: "0 0 45px rgba(244, 114, 182, 0.55)",
          }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 480, damping: 22 }}
          className="group relative w-full inline-flex items-center justify-center gap-2.5 px-8 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-[#e11d48] via-[#ec4899] to-[#e11d48] bg-[length:200%_auto] hover:bg-right text-white font-medium text-xs sm:text-sm tracking-wider uppercase shadow-[0_4px_28px_rgba(236,72,153,0.4)] border border-pink-300/40 transition-all duration-300 cursor-pointer overflow-hidden will-change-transform"
        >
          <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform ease-out" />

          <span className="relative z-10 font-semibold tracking-[0.18em] text-pink-50 flex items-center gap-2">
            YES{" "}
            <motion.span
              animate={hoveredButton === "yes" ? { scale: [1, 1.3, 1.1], rotate: [0, -10, 8] } : {}}
              transition={{ duration: 0.4 }}
              className="inline-flex"
            >
              <Heart className="w-4 h-4 text-pink-100 fill-pink-100 inline" />
            </motion.span>
          </span>
        </motion.button>

        {/* Option 2: ABSOLUTELY YES */}
        <motion.button
          onClick={() => handleChoice("ABSOLUTELY YES")}
          onHoverStart={() => setHoveredButton("absolutely")}
          onHoverEnd={() => setHoveredButton(null)}
          animate={
            hoveredButton === "yes"
              ? { scale: 0.98, opacity: 0.85 }
              : { scale: 1, opacity: 1 }
          }
          whileHover={{
            scale: 1.04,
            y: -2,
            borderColor: "rgba(244, 114, 182, 0.7)",
            boxShadow: "0 0 35px rgba(244, 114, 182, 0.35)",
          }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 480, damping: 22 }}
          className="group relative w-full inline-flex items-center justify-center gap-2 px-8 py-3 sm:py-3.5 rounded-full bg-pink-950/30 hover:bg-pink-900/45 text-pink-100 font-medium text-xs sm:text-sm tracking-wider uppercase border border-pink-500/25 transition-all duration-300 cursor-pointer overflow-hidden backdrop-blur-md will-change-transform"
        >
          <motion.span
            animate={hoveredButton === "absolutely" ? { rotate: [0, 180], scale: [1, 1.25, 1.1] } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex"
          >
            <Sparkles className="w-3.5 h-3.5 text-pink-300" />
          </motion.span>
          <span className="relative z-10 font-semibold tracking-[0.18em] text-pink-100">
            ABSOLUTELY YES
          </span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
