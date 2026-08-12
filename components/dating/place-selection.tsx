"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Check, Sparkles } from "lucide-react";
import { sounds } from "@/lib/sound-effects";

interface PlaceItem {
  id: string;
  name: string;
  emoji: string;
  subtitle: string;
  tagline: string;
  accentGlow: string;
}

const PLACE_ITEMS: PlaceItem[] = [
  {
    id: "rooftop",
    name: "Rooftop",
    emoji: "🌆",
    subtitle: "Stargazing & city lights",
    tagline: "High above the skyline with evening drinks & night breezes.",
    accentGlow: "rgba(245, 158, 11, 0.16)",
  },
  {
    id: "beach",
    name: "Beach",
    emoji: "🌊",
    subtitle: "Sunset stroll & ocean breeze",
    tagline: "Barefoot on the sand as golden hour dips into twilight.",
    accentGlow: "rgba(244, 63, 94, 0.16)",
  },
  {
    id: "cafe",
    name: "Café",
    emoji: "☕",
    subtitle: "Cozy corner & candlelight",
    tagline: "Warm ambient tunes, quiet chatter, and intimate vibes.",
    accentGlow: "rgba(217, 119, 6, 0.16)",
  },
  {
    id: "park",
    name: "Park",
    emoji: "🌳",
    subtitle: "Golden hour walk & serene paths",
    tagline: "Fairy lights through the trees and peaceful open air.",
    accentGlow: "rgba(16, 185, 129, 0.16)",
  },
  {
    id: "cinema",
    name: "Cinema",
    emoji: "🎬",
    subtitle: "Vintage indie film & plush seats",
    tagline: "Classic retro auditorium, cozy cinema seats & warm popcorn.",
    accentGlow: "rgba(139, 92, 246, 0.16)",
  },
];

interface PlaceSelectionProps {
  initialPlaceId?: string | null;
  initialPlace?: string | null;
  onSelectPlace: (placeId: string, placeName: string, subtitle: string, glowColor: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function PlaceSelection({
  initialPlaceId,
  initialPlace,
  onSelectPlace,
  onNext,
  onBack,
}: PlaceSelectionProps) {
  const [selectedId, setSelectedId] = useState<string | null>(() => {
    if (initialPlaceId) return initialPlaceId;
    if (initialPlace) {
      const match = PLACE_ITEMS.find(
        (p) => p.id === initialPlace || p.name.toLowerCase() === initialPlace.toLowerCase()
      );
      return match ? match.id : initialPlace;
    }
    return null;
  });

  const handleSelect = (place: PlaceItem) => {
    sounds.playOptionSelect();
    setSelectedId(place.id);
    onSelectPlace(place.id, place.name, place.subtitle, place.accentGlow);
  };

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
        staggerChildren: 0.08,
        delayChildren: 0.1,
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
        duration: 0.65,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  const selectedItem = PLACE_ITEMS.find((p) => p.id === selectedId);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="relative min-h-[100dvh] w-full flex flex-col justify-between items-center px-4 py-3 sm:py-6 text-center select-none safe-top safe-bottom"
    >
      {/* Top Navigation & Eyebrow */}
      <div className="w-full max-w-md flex items-center justify-between">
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
              STEP 3 OF 3
            </span>
          </div>
        </motion.div>

        <div className="w-14" />
      </div>

      {/* Main Center Content */}
      <div className="max-w-md w-full flex flex-col items-center py-1 sm:py-2">
        <motion.h2
          variants={itemVariants}
          className="font-editorial text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight text-[#fff0f5] mb-1 leading-tight text-balance drop-shadow-[0_2px_15px_rgba(244,114,182,0.2)]"
        >
          Where should we go?
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-xs sm:text-sm text-pink-200/75 font-light mb-2 sm:mb-3 tracking-wide"
        >
          Pick the vibe for our evening.
        </motion.p>

        {/* Places List / Grid */}
        <motion.div variants={itemVariants} className="flex flex-col gap-1.5 sm:gap-2 w-full">
          {PLACE_ITEMS.map((place) => {
            const isSelected = selectedId === place.id;

            return (
              <motion.button
                key={place.id}
                onClick={() => handleSelect(place)}
                aria-label={`Select ${place.name}: ${place.subtitle}`}
                aria-pressed={isSelected}
                whileHover={{ scale: 1.012, x: 2 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 450, damping: 25 }}
                className={`group relative w-full rounded-xl sm:rounded-2xl p-2 sm:p-2.5 sm:px-3.5 flex items-center justify-between transition-colors duration-200 border cursor-pointer backdrop-blur-md will-change-transform ${
                  isSelected
                    ? "bg-[#280c21]/95 border-pink-400/80 shadow-[0_0_25px_rgba(244,114,182,0.4)] ring-1 ring-pink-300/60"
                    : "bg-[#200d1c]/65 border-pink-500/20 hover:border-pink-400/40 hover:bg-[#280c21]/80"
                }`}
              >
                <div className="flex items-center gap-2.5 sm:gap-3 text-left">
                  {/* Icon / Emoji Pill */}
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl flex items-center justify-center text-base sm:text-lg transition-transform duration-300 group-hover:scale-110 ${
                      isSelected ? "bg-pink-500/25 text-pink-200 scale-105" : "bg-pink-950/40 text-pink-200"
                    }`}
                  >
                    {place.emoji}
                  </div>

                  {/* Text Details */}
                  <div>
                    <h3
                      className={`text-xs sm:text-sm font-medium tracking-wide ${
                        isSelected ? "text-pink-100 font-semibold" : "text-pink-100"
                      }`}
                    >
                      {place.name}
                    </h3>
                    <p className="text-[9px] sm:text-[10px] text-pink-300/70 font-light">
                      {place.subtitle}
                    </p>
                  </div>
                </div>

                {/* Right Selection Indicator */}
                <div className="pl-2">
                  {isSelected ? (
                    <motion.div
                      layoutId="placeSelectedPill"
                      className="w-5 h-5 rounded-full bg-pink-500 flex items-center justify-center shadow-[0_0_12px_rgba(244,114,182,0.9)]"
                    >
                      <Check className="w-3 h-3 text-white stroke-[3]" />
                    </motion.div>
                  ) : (
                    <div className="w-4 h-4 rounded-full border border-pink-500/20 group-hover:border-pink-400/40 transition-colors" />
                  )}
                </div>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Selected Place Confirmation Message / Playful Quip */}
        <div className="h-9 sm:h-11 flex items-center justify-center mt-1.5">
          <AnimatePresence mode="wait">
            {selectedItem ? (
              <motion.div
                key={selectedItem.id}
                initial={{ opacity: 0, y: 6, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.95 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-500/15 border border-pink-400/30 text-pink-200 text-xs sm:text-sm tracking-wide shadow-[0_2px_12px_rgba(244,114,182,0.2)]"
              >
                <Sparkles className="w-3.5 h-3.5 text-pink-300 shrink-0" />
                <span className="font-medium text-pink-100">
                  {selectedItem.id === "rooftop" && "Rooftop views... okay, this is gonna be fun. 🌆"}
                  {selectedItem.id === "beach" && "Sunset by the water... sounds perfect. 🌊"}
                  {selectedItem.id === "cafe" && "Cozy corner booth... great for talking. ☕"}
                  {selectedItem.id === "park" && "Evening stroll... simple and nice. 🌳"}
                  {selectedItem.id === "cinema" && "Classic movie date... love it. 🎬"}
                </span>
              </motion.div>
            ) : (
              <p className="text-[11px] text-pink-300/60 font-mono tracking-wider">
                Pick where we start
              </p>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Action Area: Always clearly visible */}
      <motion.div
        variants={itemVariants}
        className="w-full max-w-xs flex flex-col items-center pt-1 pb-2 sm:pb-4"
      >
        <motion.button
          onClick={handleNextClick}
          disabled={!selectedId}
          aria-label="Continue to itinerary summary"
          aria-disabled={!selectedId}
          whileHover={selectedId ? { scale: 1.03, boxShadow: "0 0 35px rgba(244, 114, 182, 0.45)" } : {}}
          whileTap={selectedId ? { scale: 0.97 } : {}}
          transition={{ type: "spring", stiffness: 450, damping: 28 }}
          className={`group relative w-full inline-flex items-center justify-center gap-3 px-8 py-3.5 sm:py-4 rounded-full font-medium text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 overflow-hidden ${
            selectedId
              ? "bg-gradient-to-r from-[#e11d48] via-[#ec4899] to-[#e11d48] text-white shadow-[0_4px_25px_rgba(236,72,153,0.4)] border border-pink-300/40 cursor-pointer"
              : "bg-pink-950/20 text-pink-400/40 border border-pink-500/10 cursor-not-allowed opacity-50 pointer-events-none"
          }`}
        >
          {selectedId && (
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform ease-out" />
          )}

          <span className="relative z-10 font-semibold tracking-[0.18em]">
            SEE OUR PLAN
          </span>
          <ArrowRight
            className={`relative z-10 w-4 h-4 transition-transform duration-300 ${
              selectedId ? "group-hover:translate-x-1.5 text-pink-100" : "text-pink-400/40"
            }`}
          />
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
