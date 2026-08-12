"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  Calendar as CalendarIcon,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Clock,
} from "lucide-react";
import { sounds } from "@/lib/sound-effects";

interface DateSelectionProps {
  initialDate: string | null;
  initialFormatted: string | null;
  initialTime?: string | null;
  onSelectDate: (date: string, formatted: string, time: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEK_DAYS = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
const DAY_NAMES_FULL = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const TIME_SLOTS = [
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
];

export function DateSelection({
  initialDate,
  initialFormatted,
  initialTime,
  onSelectDate,
  onNext,
  onBack,
}: DateSelectionProps) {
  // Parse initial date or default to August 2026
  const parsedInitial = (() => {
    if (initialDate) {
      const parts = initialDate.split("-");
      if (parts.length === 3) {
        return {
          year: parseInt(parts[0], 10),
          month: parseInt(parts[1], 10) - 1,
          day: parseInt(parts[2], 10),
        };
      }
    }
    return { year: 2026, month: 7, day: 14 }; // August 14, 2026
  })();

  const [viewYear, setViewYear] = useState<number>(parsedInitial.year);
  const [viewMonth, setViewMonth] = useState<number>(parsedInitial.month);
  const [selectedDate, setSelectedDate] = useState<{
    year: number;
    month: number;
    day: number;
  } | null>(() => (initialDate ? parsedInitial : null));

  const [selectedTime, setSelectedTime] = useState<string>(initialTime || "7:30 PM");
  const [formattedString, setFormattedString] = useState<string | null>(initialFormatted);

  // Dynamic calendar math
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const startDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();

  const handlePrevMonth = () => {
    sounds.playTap();
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    sounds.playTap();
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleDayClick = (day: number) => {
    sounds.playDateSelect();
    const dateObj = new Date(viewYear, viewMonth, day);
    const dayOfWeek = dateObj.getDay();
    const dayName = DAY_NAMES_FULL[dayOfWeek];
    const monthName = MONTH_NAMES[viewMonth];

    const dateCode = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(
      day
    ).padStart(2, "0")}`;
    const formatted = `${dayName}, ${monthName} ${day}, ${viewYear}`;

    setSelectedDate({ year: viewYear, month: viewMonth, day });
    setFormattedString(formatted);
    onSelectDate(dateCode, formatted, selectedTime);
  };

  const handleTimeClick = (time: string) => {
    sounds.playTap();
    setSelectedTime(time);
    if (selectedDate && formattedString) {
      const dateCode = `${selectedDate.year}-${String(selectedDate.month + 1).padStart(
        2,
        "0"
      )}-${String(selectedDate.day).padStart(2, "0")}`;
      onSelectDate(dateCode, formattedString, time);
    }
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
        staggerChildren: 0.1,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 12, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.6,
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
      className="relative min-h-[100dvh] w-full flex flex-col justify-between items-center px-3 sm:px-5 py-2.5 sm:py-5 text-center select-none safe-top safe-bottom"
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
              STEP 1 OF 3
            </span>
          </div>
        </motion.div>

        <div className="w-14" />
      </div>

      {/* Center Section: Heading, Full Calendar & Time Selector */}
      <div className="max-w-sm sm:max-w-md w-full flex flex-col items-center py-1">
        {/* Main Step Heading */}
        <motion.h2
          variants={itemVariants}
          className="font-editorial text-2xl sm:text-3xl font-normal tracking-tight text-[#fff0f5] mb-0.5 text-balance drop-shadow-[0_2px_15px_rgba(244,114,182,0.2)]"
        >
          When are you free?
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-xs text-pink-200/75 font-light mb-2 tracking-wide"
        >
          Choose a date and time for our evening.
        </motion.p>

        {/* Calendar Glass Card with Full Month Navigation */}
        <motion.div
          variants={itemVariants}
          className="w-full rounded-2xl bg-[#200d1c]/80 border border-pink-500/25 backdrop-blur-xl p-3 sm:p-4 shadow-[0_12px_40px_rgba(0,0,0,0.5)] relative overflow-hidden"
        >
          {/* Subtle card glow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/15 rounded-full blur-2xl pointer-events-none" />

          {/* Dynamic Month Header with Prev/Next Controls */}
          <div className="flex items-center justify-between pb-2 border-b border-pink-500/15 mb-2">
            <div className="flex items-center gap-1.5">
              <CalendarIcon className="w-3.5 h-3.5 text-pink-400" />
              <span className="font-editorial text-sm sm:text-base text-pink-100 font-medium tracking-wide">
                {MONTH_NAMES[viewMonth]} {viewYear}
              </span>
            </div>

            <div className="flex items-center gap-1">
              <motion.button
                onClick={handlePrevMonth}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                className="p-1 rounded-full bg-pink-950/40 hover:bg-pink-900/60 border border-pink-500/20 text-pink-200 transition-colors cursor-pointer"
                aria-label="Previous month"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </motion.button>

              <motion.button
                onClick={handleNextMonth}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                className="p-1 rounded-full bg-pink-950/40 hover:bg-pink-900/60 border border-pink-500/20 text-pink-200 transition-colors cursor-pointer"
                aria-label="Next month"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </motion.button>
            </div>
          </div>

          {/* Day Names Grid */}
          <div className="grid grid-cols-7 gap-1 text-center mb-1">
            {WEEK_DAYS.map((wd) => (
              <div
                key={wd}
                className="text-[9px] sm:text-[10px] font-mono tracking-wider text-pink-300/70 py-0.5"
              >
                {wd}
              </div>
            ))}
          </div>

          {/* Calendar Dates Grid */}
          <div className="grid grid-cols-7 gap-1">
            {/* Empty slots before month start */}
            {Array.from({ length: startDayOfWeek }).map((_, index) => (
              <div key={`empty-${index}`} className="h-6 sm:h-7" />
            ))}

            {/* Days in Month */}
            {Array.from({ length: daysInMonth }).map((_, index) => {
              const day = index + 1;
              const isSelected =
                selectedDate?.year === viewYear &&
                selectedDate?.month === viewMonth &&
                selectedDate?.day === day;

              return (
                <motion.button
                  key={day}
                  onClick={() => handleDayClick(day)}
                  aria-label={`${MONTH_NAMES[viewMonth]} ${day}, ${viewYear}`}
                  aria-pressed={isSelected}
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 500, damping: 24 }}
                  className={`relative h-6 w-6 sm:h-7 sm:w-7 mx-auto rounded-full flex items-center justify-center text-[11px] sm:text-xs font-medium transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? "bg-gradient-to-tr from-pink-500 via-rose-500 to-pink-500 text-white font-semibold shadow-[0_0_18px_rgba(244,114,182,0.8)] ring-2 ring-pink-300/50"
                      : "text-pink-100 hover:text-white hover:bg-pink-500/20"
                  }`}
                >
                  {day}
                  {isSelected && (
                    <motion.div
                      layoutId="selectedDayGlow"
                      className="absolute inset-0 rounded-full bg-pink-400/30 animate-ping pointer-events-none"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Time Selection Section */}
          <div className="mt-2.5 pt-2 border-t border-pink-500/15 text-left">
            <div className="flex items-center gap-1.5 mb-1.5">
              <Clock className="w-3 h-3 text-pink-400" />
              <span className="text-[9px] sm:text-[10px] uppercase font-mono tracking-wider text-pink-300/80 font-semibold">
                PREFERRED TIME
              </span>
            </div>

            <div className="grid grid-cols-4 gap-1 sm:gap-1.5">
              {TIME_SLOTS.map((slot) => {
                const isSelectedTime = selectedTime === slot;
                return (
                  <motion.button
                    key={slot}
                    onClick={() => handleTimeClick(slot)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.94 }}
                    className={`py-1 px-1.5 rounded-lg text-[10px] sm:text-[11px] font-mono tracking-tight transition-all cursor-pointer text-center ${
                      isSelectedTime
                        ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold shadow-[0_0_12px_rgba(244,114,182,0.6)]"
                        : "bg-pink-950/40 text-pink-200/80 hover:bg-pink-900/50 hover:text-white border border-pink-500/15"
                    }`}
                  >
                    {slot}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Selected Confirmation Message with Playful Quip */}
        <div className="h-9 sm:h-10 flex items-center justify-center mt-1">
          <AnimatePresence mode="wait">
            {formattedString && selectedDate ? (
              <motion.div
                key={`${formattedString}-${selectedTime}`}
                initial={{ opacity: 0, y: 6, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.95 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/15 border border-pink-400/30 text-pink-200 text-[11px] sm:text-xs tracking-wide shadow-[0_2px_12px_rgba(244,114,182,0.2)]"
              >
                <Sparkles className="w-3 h-3 text-pink-300 shrink-0" />
                <span className="truncate max-w-[320px]">
                  {selectedDate && (() => {
                    const dateObj = new Date(selectedDate.year, selectedDate.month, selectedDate.day);
                    const dayName = DAY_NAMES_FULL[dateObj.getDay()];
                    return `${dayName} at ${selectedTime}... sounds perfect. ✨`;
                  })()}
                </span>
              </motion.div>
            ) : (
              <p className="text-[10px] sm:text-[11px] text-pink-300/60 font-mono tracking-wider">
                Pick a date & time above to continue
              </p>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Action Area: Always clearly visible */}
      <motion.div
        variants={itemVariants}
        className="w-full max-w-xs flex flex-col items-center pt-0.5 pb-2 sm:pb-3"
      >
        <motion.button
          onClick={handleNextClick}
          disabled={!selectedDate}
          aria-label="Continue to food selection"
          aria-disabled={!selectedDate}
          whileHover={selectedDate ? { scale: 1.03, boxShadow: "0 0 35px rgba(244, 114, 182, 0.45)" } : {}}
          whileTap={selectedDate ? { scale: 0.97 } : {}}
          transition={{ type: "spring", stiffness: 450, damping: 28 }}
          className={`group relative w-full inline-flex items-center justify-center gap-3 px-8 py-3 sm:py-3.5 rounded-full font-medium text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 overflow-hidden ${
            selectedDate
              ? "bg-gradient-to-r from-[#e11d48] via-[#ec4899] to-[#e11d48] text-white shadow-[0_4px_25px_rgba(236,72,153,0.4)] border border-pink-300/40 cursor-pointer"
              : "bg-pink-950/20 text-pink-400/40 border border-pink-500/10 cursor-not-allowed opacity-50 pointer-events-none"
          }`}
        >
          {selectedDate && (
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform ease-out" />
          )}

          <span className="relative z-10 font-semibold tracking-[0.18em]">
            NEXT
          </span>
          <ArrowRight
            className={`relative z-10 w-4 h-4 transition-transform duration-300 ${
              selectedDate ? "group-hover:translate-x-1.5 text-pink-100" : "text-pink-400/40"
            }`}
          />
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
