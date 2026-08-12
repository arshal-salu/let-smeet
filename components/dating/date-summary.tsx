"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft, Calendar, UtensilsCrossed, MapPin, Sparkles } from "lucide-react";
import { sounds } from "@/lib/sound-effects";

interface DateSummaryProps {
  selectedDate: string | null;
  selectedDateFormatted: string | null;
  selectedTime?: string | null;
  selectedFood: string | null;
  selectedFoodSubtitle?: string;
  selectedPlace: string | null;
  selectedPlaceSubtitle?: string;
  onNext: () => void;
  onBack: () => void;
}

export function DateSummary({
  selectedDateFormatted,
  selectedTime,
  selectedFood,
  selectedFoodSubtitle,
  selectedPlace,
  selectedPlaceSubtitle,
  onNext,
  onBack,
}: DateSummaryProps) {
  const handleBackClick = () => {
    sounds.playTap();
    onBack();
  };

  const handleNextClick = () => {
    sounds.playTap();
    onNext();
  };
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.14,
        delayChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.75,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="relative min-h-[100dvh] w-full flex flex-col justify-between items-center px-4 py-3 sm:py-6 text-center select-none safe-top safe-bottom"
    >
      {/* Top Navigation & Eyebrow */}
      <div className="w-full max-w-sm sm:max-w-md flex items-center justify-between">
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

        <motion.div variants={itemVariants}>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-950/40 border border-pink-500/20 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-pink-200 font-medium">
              ALMOST READY
            </span>
          </div>
        </motion.div>

        <div className="w-14" />
      </div>

      {/* Main Center Content */}
      <div className="max-w-sm sm:max-w-md w-full flex flex-col items-center py-1 sm:py-2">
        {/* Title */}
        <motion.h2
          variants={itemVariants}
          className="font-editorial text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight text-[#fff0f5] mb-1 text-balance drop-shadow-[0_2px_15px_rgba(244,114,182,0.2)]"
        >
          Here&apos;s what we got
        </motion.h2>

        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center gap-2 mb-2 sm:mb-4"
        >
          <div className="w-5 h-[1px] bg-gradient-to-r from-transparent to-pink-400/40" />
          <Sparkles className="w-3 h-3 text-pink-300/60" />
          <div className="w-5 h-[1px] bg-gradient-to-l from-transparent to-pink-400/40" />
        </motion.div>

        {/* Luxury Editorial Itinerary Card */}
        <motion.div
          variants={itemVariants}
          whileHover={{ y: -2 }}
          transition={{ type: "spring", stiffness: 350, damping: 25 }}
          className="w-full rounded-2xl bg-[#200d1c]/75 border border-pink-500/25 hover:border-pink-400/45 backdrop-blur-xl p-4 sm:p-5 shadow-[0_12px_40px_rgba(0,0,0,0.5)] relative overflow-hidden transition-colors duration-300"
        >
          {/* Subtle atmospheric card glow */}
          <div className="absolute -top-12 -right-12 w-36 h-36 bg-pink-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col text-left space-y-3 sm:space-y-3.5">
            {/* DATE & TIME */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-pink-500/15 border border-pink-500/25 flex items-center justify-center text-pink-300 shrink-0 mt-0.5">
                <Calendar className="w-3.5 h-3.5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-pink-300/70 font-semibold block">
                    DATE & TIME
                  </span>
                  {selectedTime && (
                    <span className="text-[10px] font-mono text-pink-300 bg-pink-950/60 border border-pink-500/20 px-2 py-0.5 rounded-full">
                      {selectedTime}
                    </span>
                  )}
                </div>
                <p className="font-editorial text-sm sm:text-base text-pink-100 font-normal mt-0.5">
                  {selectedDateFormatted || "Friday, August 14, 2026"}
                </p>
              </div>
            </div>

            {/* Subtle Divider */}
            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-pink-500/15 to-transparent" />

            {/* FOOD */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-pink-500/15 border border-pink-500/25 flex items-center justify-center text-pink-300 shrink-0 mt-0.5">
                <UtensilsCrossed className="w-3.5 h-3.5" />
              </div>
              <div className="flex-1">
                <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-pink-300/70 font-semibold block">
                  FOOD
                </span>
                <p className="font-editorial text-sm sm:text-base text-pink-100 font-normal">
                  {selectedFood || "Delicious Food"}
                </p>
                {selectedFoodSubtitle && (
                  <p className="text-[10px] text-pink-300/60 font-light mt-0.5">
                    {selectedFoodSubtitle}
                  </p>
                )}
              </div>
            </div>

            {/* Subtle Divider */}
            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-pink-500/15 to-transparent" />

            {/* PLACE */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-pink-500/15 border border-pink-500/25 flex items-center justify-center text-pink-300 shrink-0 mt-0.5">
                <MapPin className="w-3.5 h-3.5" />
              </div>
              <div className="flex-1">
                <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-pink-300/70 font-semibold block">
                  PLACE
                </span>
                <p className="font-editorial text-sm sm:text-base text-pink-100 font-normal">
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

        {/* Calm Pause Note */}
        <div className="flex flex-col items-center gap-1 mt-3 sm:mt-4">
          <motion.p
            variants={itemVariants}
            className="text-[11px] text-pink-300/60 font-mono tracking-widest uppercase"
          >
            Everything is set.
          </motion.p>
          <motion.p
            variants={itemVariants}
            className="text-xs sm:text-sm text-pink-200 font-light tracking-wide"
          >
            Now there&apos;s just one tiny detail left.
          </motion.p>
        </div>
      </div>

      {/* Bottom Action Area: Always clearly visible */}
      <motion.div
        variants={itemVariants}
        className="w-full max-w-xs flex flex-col items-center pt-1 pb-2 sm:pb-4"
      >
        <motion.button
          onClick={handleNextClick}
          whileHover={{
            scale: 1.03,
            boxShadow: "0 0 35px rgba(244, 114, 182, 0.45)",
          }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 450, damping: 28 }}
          className="group relative w-full inline-flex items-center justify-center gap-3 px-8 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-[#e11d48] via-[#ec4899] to-[#e11d48] bg-[length:200%_auto] hover:bg-right text-white font-medium text-xs sm:text-sm tracking-wider uppercase shadow-[0_4px_28px_rgba(236,72,153,0.4)] border border-pink-300/35 transition-[background-position] duration-500 cursor-pointer overflow-hidden"
        >
          <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform ease-out" />

          <span className="relative z-10 font-semibold tracking-[0.18em] text-pink-50">
            ONE LAST THING
          </span>
          <ArrowRight className="relative z-10 w-4 h-4 text-pink-100 transition-transform duration-300 group-hover:translate-x-1.5" />
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
