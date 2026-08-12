"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles, Calendar, UtensilsCrossed, MapPin, Download, Share2, Check, RotateCcw } from "lucide-react";
import { sounds } from "@/lib/sound-effects";

interface CelebrationScreenProps {
  selectedDate: string | null;
  selectedDateFormatted: string | null;
  selectedTime?: string | null;
  selectedFood: string | null;
  selectedFoodSubtitle?: string;
  selectedPlace: string | null;
  selectedPlaceSubtitle?: string;
  onRestart?: () => void;
  onBack?: () => void;
}

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
  rotation: number;
}

const CONFETTI_COLORS = [
  "rgba(244, 63, 94, 0.75)", // Rose
  "rgba(251, 113, 133, 0.65)", // Light Rose
  "rgba(253, 230, 138, 0.75)", // Champagne Gold
  "rgba(245, 158, 11, 0.6)", // Warm Amber
  "rgba(255, 255, 255, 0.5)", // White Sparkle
];

const CONFETTI_PIECES: ConfettiPiece[] = Array.from({ length: 32 }).map((_, i) => ({
  id: i,
  x: Math.floor((i * 3.1 + 7) % 96),
  y: -Math.floor((i * 2.5) % 35),
  size: 4 + (i % 4) * 1.5,
  color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
  duration: 6 + (i % 5) * 1.2,
  delay: (i % 8) * 0.25,
  rotation: Math.floor((i * 47) % 360),
}));

export function CelebrationScreen({
  selectedDateFormatted,
  selectedTime,
  selectedFood,
  selectedFoodSubtitle,
  selectedPlace,
  selectedPlaceSubtitle,
  onRestart,
  onBack,
}: CelebrationScreenProps) {
  const [copied, setCopied] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    sounds.playCelebration();
  }, []);

  const handleSavePlan = async () => {
    sounds.playTap();
    setIsSaving(true);

    try {
      const width = 800;
      const height = 1020;
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");

      if (ctx) {
        // 1. Romantic pink luxury background
        const bgGrad = ctx.createLinearGradient(0, 0, width, height);
        bgGrad.addColorStop(0, "#280c21");
        bgGrad.addColorStop(0.5, "#1c0b18");
        bgGrad.addColorStop(1, "#140611");
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);

        // 2. Ambient radial glowing blooms
        const radialGrad1 = ctx.createRadialGradient(width * 0.8, height * 0.15, 10, width * 0.8, height * 0.15, 380);
        radialGrad1.addColorStop(0, "rgba(244, 114, 182, 0.3)");
        radialGrad1.addColorStop(1, "rgba(244, 114, 182, 0)");
        ctx.fillStyle = radialGrad1;
        ctx.fillRect(0, 0, width, height);

        const radialGrad2 = ctx.createRadialGradient(width * 0.2, height * 0.85, 10, width * 0.2, height * 0.85, 340);
        radialGrad2.addColorStop(0, "rgba(251, 113, 133, 0.25)");
        radialGrad2.addColorStop(1, "rgba(251, 113, 133, 0)");
        ctx.fillStyle = radialGrad2;
        ctx.fillRect(0, 0, width, height);

        // 3. Outer card border
        const margin = 44;
        const cardW = width - margin * 2;
        const cardH = height - margin * 2;
        const radius = 28;

        ctx.save();
        ctx.strokeStyle = "rgba(244, 114, 182, 0.25)";
        ctx.lineWidth = 2;
        ctx.fillStyle = "rgba(32, 13, 28, 0.85)";
        ctx.beginPath();
        ctx.roundRect(margin, margin, cardW, cardH, radius);
        ctx.fill();
        ctx.stroke();

        // Inner rose border highlight
        ctx.strokeStyle = "rgba(244, 114, 182, 0.35)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(margin + 10, margin + 10, cardW - 20, cardH - 20, radius - 6);
        ctx.stroke();
        ctx.restore();

        // 4. Header: Sparkle Eyebrow
        ctx.textAlign = "center";
        ctx.fillStyle = "#f472b6";
        ctx.font = "bold 13px sans-serif";
        ctx.fillText("✦  IT'S OFFICIAL  ✦", width / 2, margin + 64);

        // 5. Main Title: "IT'S A DATE. ❤️"
        ctx.fillStyle = "#faf5f0";
        ctx.font = "bold 42px serif";
        ctx.fillText("IT'S A DATE. ❤️", width / 2, margin + 124);

        // Divider
        const divGrad = ctx.createLinearGradient(width / 2 - 120, 0, width / 2 + 120, 0);
        divGrad.addColorStop(0, "transparent");
        divGrad.addColorStop(0.5, "rgba(244, 114, 182, 0.5)");
        divGrad.addColorStop(1, "transparent");
        ctx.strokeStyle = divGrad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(width / 2 - 120, margin + 155);
        ctx.lineTo(width / 2 + 120, margin + 155);
        ctx.stroke();

        // 6. Section Details
        const items = [
          {
            label: "DATE & TIME",
            title: selectedDateFormatted || "Friday, August 14, 2026",
            sub: selectedTime ? `At ${selectedTime} • Mark your calendar ✨` : "Mark your calendar ✨",
          },
          {
            label: "FOOD",
            title: selectedFood || "Delicious Food",
            sub: selectedFoodSubtitle || "Good food & great company",
          },
          {
            label: "PLACE",
            title: selectedPlace || "A secret cozy spot",
            sub: selectedPlaceSubtitle || "Where our evening begins",
          },
        ];

        let startY = margin + 230;
        items.forEach((item, idx) => {
          ctx.textAlign = "left";
          ctx.fillStyle = "#f472b6";
          ctx.font = "bold 12px monospace";
          ctx.fillText(item.label, margin + 50, startY);

          ctx.fillStyle = "#faf5f0";
          ctx.font = "bold 26px serif";
          ctx.fillText(item.title, margin + 50, startY + 34);

          ctx.fillStyle = "#fbcfe8";
          ctx.font = "14px sans-serif";
          ctx.fillText(item.sub, margin + 50, startY + 60);

          if (idx < items.length - 1) {
            ctx.strokeStyle = "rgba(244, 114, 182, 0.15)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(margin + 50, startY + 88);
            ctx.lineTo(width - margin - 50, startY + 88);
            ctx.stroke();
          }

          startY += 150;
        });

        // 7. Footer: "See you then. ❤️"
        ctx.textAlign = "center";
        ctx.fillStyle = "#f472b6";
        ctx.font = "italic 24px serif";
        ctx.fillText("See you then. ❤️", width / 2, height - margin - 55);

        // 8. Trigger Download
        canvas.toBlob((blob) => {
          if (!blob) return;
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "our-date-plan.png";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          setSaved(true);
          setTimeout(() => setSaved(false), 2500);
        }, "image/png");
      }
    } catch {
      // Graceful fallback if client canvas export fails
    } finally {
      setIsSaving(false);
    }
  };

  const handleShare = () => {
    sounds.playTap();
    const text = `It's a date! ❤️\n\n📅 Date: ${
      selectedDateFormatted || "Friday, August 14, 2026"
    }\n⏰ Time: ${selectedTime || "7:30 PM"}\n🍽️ Food: ${
      selectedFood || "Delicious surprise"
    }\n📍 Place: ${selectedPlace || "Secret spot"}\n\nSee you then! ✨`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleBackClick = () => {
    sounds.playTap();
    if (onBack) onBack();
  };

  const handleRestartClick = () => {
    sounds.playTap();
    if (onRestart) onRestart();
  };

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

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="relative min-h-[100dvh] w-full flex flex-col justify-between items-center px-4 py-3 sm:py-6 text-center select-none overflow-hidden safe-top safe-bottom"
    >
      {/* Floating Delicate Luxury Confetti & Rose Petals */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10 select-none">
        {CONFETTI_PIECES.map((c) => (
          <motion.div
            key={c.id}
            initial={{
              top: `${c.y}%`,
              left: `${c.x}%`,
              opacity: 0,
              rotate: 0,
              scale: 0.8,
            }}
            animate={{
              top: ["0%", "110%"],
              opacity: [0, 0.8, 0.8, 0],
              rotate: [0, c.rotation + 360],
              x: [0, (c.id % 2 === 0 ? 30 : -30), 0],
            }}
            transition={{
              duration: c.duration,
              delay: c.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              width: `${c.size}px`,
              height: `${c.size * 1.5}px`,
              backgroundColor: c.color,
              borderRadius: "40% 60% 70% 30% / 40% 50% 60% 50%",
            }}
            className="absolute blur-[0.4px] shadow-[0_0_8px_rgba(255,255,255,0.2)]"
          />
        ))}

        {/* Ambient Floating Micro Hearts */}
        <motion.div
          animate={{
            y: [-15, 15, -15],
            opacity: [0.2, 0.45, 0.2],
            scale: [0.9, 1.1, 0.9],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[15%] left-[10%] text-pink-400/40"
        >
          <Heart className="w-5 h-5 fill-pink-500/25 stroke-pink-400/50" />
        </motion.div>

        <motion.div
          animate={{
            y: [12, -18, 12],
            opacity: [0.2, 0.5, 0.2],
            scale: [1, 1.15, 1],
          }}
          transition={{ duration: 8, delay: 1, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[25%] right-[12%] text-pink-400/40"
        >
          <Heart className="w-6 h-6 fill-pink-500/30 stroke-pink-400/60" />
        </motion.div>

        <motion.div
          animate={{
            y: [-10, 12, -10],
            opacity: [0.15, 0.4, 0.15],
          }}
          transition={{ duration: 9, delay: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[20%] right-[18%] text-pink-300/40"
        >
          <Sparkles className="w-5 h-5 text-pink-200/50" />
        </motion.div>
      </div>

      {/* Top Navigation & Eyebrow */}
      <div className="w-full max-w-sm flex items-center justify-between">
        {onBack ? (
          <motion.button
            variants={itemVariants}
            onClick={handleBackClick}
            whileHover={{ x: -2 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-pink-950/40 hover:bg-pink-900/60 border border-pink-500/20 text-xs text-pink-200 hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-pink-400" />
            <span className="text-[11px] uppercase tracking-wider font-mono">Back</span>
          </motion.button>
        ) : (
          <div className="w-14" />
        )}

        <motion.div variants={itemVariants}>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-950/40 border border-pink-500/25 backdrop-blur-md shadow-[0_0_20px_rgba(244,114,182,0.2)]">
            <Sparkles className="w-3.5 h-3.5 text-pink-300 animate-pulse" />
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-pink-200 font-semibold">
              IT&apos;S OFFICIAL ✨
            </span>
          </div>
        </motion.div>

        <div className="w-14" />
      </div>

      {/* Main Center Content */}
      <div className="max-w-sm sm:max-w-md w-full flex flex-col items-center py-1 sm:py-2">
        {/* Animated Celebration Heart Icon */}
        <motion.div
          variants={itemVariants}
          className="relative mb-2 sm:mb-3"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.25, 1] }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-pink-600 via-rose-500 to-pink-400 flex items-center justify-center shadow-[0_0_35px_rgba(244,114,182,0.6)]"
          >
            <Heart className="w-6 h-6 sm:w-7 sm:h-7 text-white fill-white" />
          </motion.div>
        </motion.div>

        {/* Celebration Main Heading */}
        <motion.h1
          variants={itemVariants}
          className="font-editorial text-2xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#fff0f5] mb-2 sm:mb-4 drop-shadow-[0_4px_30px_rgba(0,0,0,0.7)] text-balance"
        >
          IT&apos;S A DATE. ❤️
        </motion.h1>

        {/* Keepsake Itinerary Pass Card */}
        <motion.div
          variants={itemVariants}
          className="w-full rounded-2xl bg-[#200d1c]/80 border border-pink-500/25 backdrop-blur-2xl p-3.5 sm:p-5 shadow-[0_12px_40px_rgba(0,0,0,0.5)] relative overflow-hidden"
        >
          {/* Subtle gold/rose corner glow */}
          <div className="absolute top-0 right-0 w-36 h-36 bg-pink-500/15 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-36 h-36 bg-rose-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="flex flex-col text-left space-y-2.5 sm:space-y-3">
            {/* DATE & TIME */}
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-pink-500/15 border border-pink-500/25 flex items-center justify-center text-pink-300 shrink-0">
                <Calendar className="w-3.5 h-3.5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-pink-300/70 font-semibold block">
                    DATE & TIME
                  </span>
                  {selectedTime && (
                    <span className="text-[9px] font-mono text-pink-300 bg-pink-950/60 border border-pink-500/20 px-2 py-0.5 rounded-full">
                      {selectedTime}
                    </span>
                  )}
                </div>
                <p className="font-editorial text-sm sm:text-base text-pink-100 font-medium mt-0.5">
                  {selectedDateFormatted || "Friday, August 14, 2026"}
                </p>
              </div>
            </div>

            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-pink-500/15 to-transparent" />

            {/* FOOD */}
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-pink-500/15 border border-pink-500/25 flex items-center justify-center text-pink-300 shrink-0">
                <UtensilsCrossed className="w-3.5 h-3.5" />
              </div>
              <div>
                <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-pink-300/70 font-semibold block">
                  FOOD
                </span>
                <p className="font-editorial text-sm sm:text-base text-pink-100 font-medium">
                  {selectedFood || "Delicious Food"}
                </p>
                {selectedFoodSubtitle && (
                  <p className="text-[10px] text-pink-300/60 font-light mt-0.5">
                    {selectedFoodSubtitle}
                  </p>
                )}
              </div>
            </div>

            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-pink-500/15 to-transparent" />

            {/* PLACE */}
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-pink-500/15 border border-pink-500/25 flex items-center justify-center text-pink-300 shrink-0">
                <MapPin className="w-3.5 h-3.5" />
              </div>
              <div>
                <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-pink-300/70 font-semibold block">
                  PLACE
                </span>
                <p className="font-editorial text-sm sm:text-base text-pink-100 font-medium">
                  {selectedPlace || "A secret cozy spot"}
                </p>
                {selectedPlaceSubtitle && (
                  <p className="text-[10px] text-pink-300/60 font-light mt-0.5">
                    {selectedPlaceSubtitle}
                  </p>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Final Warm Message */}
        <motion.p
          variants={itemVariants}
          className="font-editorial text-lg sm:text-2xl text-pink-200 font-normal mt-2.5 sm:mt-4 tracking-wide drop-shadow-[0_2px_15px_rgba(244,114,182,0.4)]"
        >
          See you then. ❤️
        </motion.p>
      </div>

      {/* Bottom Action Area: Save Plan Image, Copy Text & Start Over */}
      <motion.div
        variants={itemVariants}
        className="w-full max-w-xs sm:max-w-sm flex flex-col items-center gap-2 pt-1 pb-2 sm:pb-4"
      >
        {/* Primary Save Plan Image Button */}
        <motion.button
          onClick={handleSavePlan}
          disabled={isSaving}
          whileHover={{ scale: 1.03, boxShadow: "0 0 35px rgba(244, 114, 182, 0.45)" }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 450, damping: 26 }}
          className="group relative w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-[#e11d48] via-[#ec4899] to-[#e11d48] bg-[length:200%_auto] hover:bg-right text-white font-semibold text-xs sm:text-sm tracking-wider uppercase shadow-[0_4px_28px_rgba(236,72,153,0.4)] border border-pink-300/40 transition-all duration-300 cursor-pointer overflow-hidden"
        >
          <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform ease-out" />

          {saved ? (
            <>
              <Check className="w-4 h-4 text-pink-100" />
              <span className="relative z-10 text-pink-50 font-semibold tracking-[0.16em]">
                SAVED TO DOWNLOADS! ✨
              </span>
            </>
          ) : isSaving ? (
            <>
              <Sparkles className="w-4 h-4 text-pink-100 animate-spin" />
              <span className="relative z-10 text-pink-50 font-semibold tracking-[0.16em]">
                SAVING PLAN...
              </span>
            </>
          ) : (
            <>
              <Download className="relative z-10 w-4 h-4 text-pink-100 transition-transform duration-300 group-hover:-translate-y-0.5" />
              <span className="relative z-10 text-pink-50 font-semibold tracking-[0.16em]">
                SAVE OUR PLAN
              </span>
            </>
          )}
        </motion.button>

        {/* Secondary Copy Text & Share */}
        <div className="w-full flex items-center justify-center gap-2">
          <motion.button
            onClick={handleShare}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-pink-950/30 hover:bg-pink-900/50 text-pink-200 hover:text-white text-[11px] font-mono tracking-wider uppercase border border-pink-500/20 transition-colors cursor-pointer backdrop-blur-md"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" />
                <span className="text-emerald-300 font-semibold">COPIED!</span>
              </>
            ) : (
              <>
                <Share2 className="w-3 h-3 text-pink-300" />
                <span>COPY TEXT</span>
              </>
            )}
          </motion.button>

          {/* Start Over Button */}
          {onRestart && (
            <motion.button
              onClick={handleRestartClick}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-pink-950/30 hover:bg-pink-900/50 text-pink-300/80 hover:text-white text-[11px] font-mono tracking-wider uppercase border border-pink-500/20 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3 text-pink-400" />
              <span>START OVER</span>
            </motion.button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
