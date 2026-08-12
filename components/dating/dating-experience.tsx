"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { DatingState, StepId } from "@/lib/date-data";
import { AmbientBackgroundEffects } from "./background-effects";
import { IntroScreen } from "./intro-screen";
import { DateSelection } from "./date-selection";
import { FoodSelection } from "./food-selection";
import { PlaceSelection } from "./place-selection";
import { DateSummary } from "./date-summary";
import { ProposalScreen } from "./proposal-screen";
import { CelebrationScreen } from "./celebration-screen";
import { sounds } from "@/lib/sound-effects";
import { Volume2, VolumeX, Sparkles } from "lucide-react";

export function DatingExperience() {
  const [isOpeningMoment, setIsOpeningMoment] = useState(true);
  const [direction, setDirection] = useState<number>(1);
  const [isMuted, setIsMuted] = useState(false);
  const [state, setState] = useState<DatingState>({
    currentStep: "intro",
    selectedDate: null,
    selectedDateFormatted: null,
    selectedTime: "7:30 PM",
    selectedFoodId: null,
    selectedFood: null,
    selectedFoodSubtitle: undefined,
    selectedPlaceId: null,
    selectedPlace: null,
    selectedPlaceSubtitle: undefined,
    placeThemeColor: "rgba(244, 63, 94, 0.12)",
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpeningMoment(false);
    }, 1300);
    return () => clearTimeout(timer);
  }, []);

  const handleToggleMute = () => {
    const next = sounds.toggleMuted();
    setIsMuted(next);
    if (!next) {
      sounds.playTap();
    }
  };

  const handleStart = () => {
    sounds.playTap();
    setDirection(1);
    setState((prev) => ({ ...prev, currentStep: "date" }));
  };

  const handleSelectDate = (date: string, formatted: string, time: string) => {
    setState((prev) => ({
      ...prev,
      selectedDate: date,
      selectedDateFormatted: formatted,
      selectedTime: time,
    }));
  };

  const handleDateNext = () => {
    if (state.selectedDate) {
      setDirection(1);
      setState((prev) => ({ ...prev, currentStep: "food" }));
    }
  };

  const handleSelectFood = (foodId: string, foodName: string, subtitle: string) => {
    setState((prev) => ({
      ...prev,
      selectedFoodId: foodId,
      selectedFood: foodName,
      selectedFoodSubtitle: subtitle,
    }));
  };

  const handleFoodNext = () => {
    if (state.selectedFood) {
      setDirection(1);
      setState((prev) => ({ ...prev, currentStep: "place" }));
    }
  };

  const handleSelectPlace = (
    placeId: string,
    placeName: string,
    subtitle: string,
    glowColor: string
  ) => {
    setState((prev) => ({
      ...prev,
      selectedPlaceId: placeId,
      selectedPlace: placeName,
      selectedPlaceSubtitle: subtitle,
      placeThemeColor: glowColor,
    }));
  };

  const handlePlaceNext = () => {
    if (state.selectedPlace) {
      setDirection(1);
      setState((prev) => ({ ...prev, currentStep: "summary" }));
    }
  };

  const handleSummaryNext = () => {
    setDirection(1);
    setState((prev) => ({ ...prev, currentStep: "proposal" }));
  };

  const handleAcceptProposal = () => {
    setDirection(1);
    setState((prev) => ({ ...prev, currentStep: "celebration" }));
  };

  const handleRestart = () => {
    setDirection(-1);
    setState({
      currentStep: "intro",
      selectedDate: null,
      selectedDateFormatted: null,
      selectedFoodId: null,
      selectedFood: null,
      selectedFoodSubtitle: undefined,
      selectedPlaceId: null,
      selectedPlace: null,
      selectedPlaceSubtitle: undefined,
      placeThemeColor: "rgba(244, 63, 94, 0.12)",
    });
  };

  const handleBackToIntro = () => {
    setDirection(-1);
    setState((prev) => ({ ...prev, currentStep: "intro" }));
  };

  const handleBackToDate = () => {
    setDirection(-1);
    setState((prev) => ({ ...prev, currentStep: "date" }));
  };

  const handleBackToFood = () => {
    setDirection(-1);
    setState((prev) => ({ ...prev, currentStep: "food" }));
  };

  const handleBackToPlace = () => {
    setDirection(-1);
    setState((prev) => ({ ...prev, currentStep: "place" }));
  };

  const handleBackToSummary = () => {
    setDirection(-1);
    setState((prev) => ({ ...prev, currentStep: "summary" }));
  };

  const handleBackToProposal = () => {
    setDirection(-1);
    setState((prev) => ({ ...prev, currentStep: "proposal" }));
  };

  // Keyboard navigation support (Escape / Backspace)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (state.currentStep === "date") handleBackToIntro();
        else if (state.currentStep === "food") handleBackToDate();
        else if (state.currentStep === "place") handleBackToFood();
        else if (state.currentStep === "summary") handleBackToPlace();
        else if (state.currentStep === "proposal") handleBackToSummary();
        else if (state.currentStep === "celebration") handleBackToProposal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [state.currentStep]);

  const variants: Variants = {
    initial: (customDir: number) => ({
      opacity: 0,
      x: (customDir || 1) > 0 ? 20 : -20,
      scale: 0.985,
      filter: "blur(4px)",
    }),
    animate: {
      opacity: 1,
      x: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    },
    exit: (customDir: number) => ({
      opacity: 0,
      x: (customDir || 1) > 0 ? -20 : 20,
      scale: 0.985,
      filter: "blur(4px)",
      transition: {
        duration: 0.35,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    }),
  };

  const stepOrder: StepId[] = ["intro", "date", "food", "place", "summary", "proposal", "celebration"];
  const currentStepIndex = stepOrder.indexOf(state.currentStep);

  return (
    <main className="relative min-h-[100dvh] w-full max-w-lg md:max-w-xl mx-auto flex flex-col justify-center items-center overflow-x-hidden">
      {/* Cinematic ambient background glow and floating particles */}
      <AmbientBackgroundEffects
        step={state.currentStep}
        accentColor={state.placeThemeColor || "rgba(244, 63, 94, 0.12)"}
        selectedPlaceId={state.selectedPlaceId}
      />

      {/* Opening Moment (1-2s minimal centered reveal: "FOR YOU.") */}
      <AnimatePresence>
        {isOpeningMoment && (
          <motion.div
            key="opening-moment"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, filter: "blur(8px)", scale: 1.03 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setIsOpeningMoment(false)}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1c0b18] text-center cursor-pointer select-none px-6"
          >
            <div className="relative flex flex-col items-center">
              {/* Subtle background glow */}
              <div className="absolute -inset-10 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

              {/* Sparkle Icon */}
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: [0, 1, 0.8], scale: [0.6, 1.2, 1] }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="mb-4 text-rose-300/80"
              >
                <Sparkles className="w-4 h-4" />
              </motion.div>

              {/* Centered Minimal Title */}
              <motion.h1
                initial={{ opacity: 0, y: 10, letterSpacing: "0.2em" }}
                animate={{ opacity: 1, y: 0, letterSpacing: "0.35em" }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="font-editorial text-2xl sm:text-3xl md:text-4xl text-[#faf5f0] uppercase font-light drop-shadow-[0_0_25px_rgba(244,63,94,0.35)]"
              >
                FOR YOU.
              </motion.h1>

              {/* Minimal Accent Line */}
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: "40px", opacity: 0.5 }}
                transition={{ delay: 0.25, duration: 0.7, ease: "easeOut" }}
                className="h-[1px] bg-gradient-to-r from-transparent via-rose-400 to-transparent mt-4"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Audio Mute/Unmute Control */}
      <motion.button
        onClick={handleToggleMute}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="fixed top-4 right-4 z-40 p-2.5 rounded-full bg-zinc-900/60 hover:bg-zinc-800/80 border border-white/[0.08] backdrop-blur-lg text-zinc-400 hover:text-zinc-100 shadow-[0_4px_20px_rgba(0,0,0,0.5)] transition-colors cursor-pointer"
        aria-label={isMuted ? "Unmute sound effects" : "Mute sound effects"}
        title={isMuted ? "Unmute sounds" : "Mute sounds"}
      >
        {isMuted ? (
          <VolumeX className="w-3.5 h-3.5 text-zinc-500" />
        ) : (
          <Volume2 className="w-3.5 h-3.5 text-rose-300" />
        )}
      </motion.button>

      {/* Subtle Accessible Step Progress Indicator (Steps 1 to 4: Date, Food, Place, Summary) */}
      {currentStepIndex >= 1 && currentStepIndex <= 4 && (
        <div
          role="progressbar"
          aria-label="Date Planning Progress"
          aria-valuenow={currentStepIndex}
          aria-valuemin={1}
          aria-valuemax={4}
          className="absolute top-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none"
        >
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.06] backdrop-blur-md">
            {[1, 2, 3, 4].map((stepNum) => {
              const isActive = currentStepIndex === stepNum;
              const isPast = currentStepIndex > stepNum;
              return (
                <div
                  key={stepNum}
                  className={`h-1 rounded-full transition-all duration-500 ${
                    isActive
                      ? "w-5 bg-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.8)]"
                      : isPast
                      ? "w-2 bg-rose-400/50"
                      : "w-2 bg-white/10"
                  }`}
                />
              );
            })}
          </div>
        </div>
      )}

      <AnimatePresence mode="wait" custom={direction}>
        {state.currentStep === "intro" && (
          <motion.div
            key="intro"
            custom={direction}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full min-h-[100dvh] flex flex-col"
          >
            <IntroScreen onStart={handleStart} />
          </motion.div>
        )}

        {state.currentStep === "date" && (
          <motion.div
            key="date"
            custom={direction}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full min-h-[100dvh] flex flex-col"
          >
            <DateSelection
              initialDate={state.selectedDate}
              initialFormatted={state.selectedDateFormatted}
              initialTime={state.selectedTime}
              onSelectDate={handleSelectDate}
              onNext={handleDateNext}
              onBack={handleBackToIntro}
            />
          </motion.div>
        )}

        {state.currentStep === "food" && (
          <motion.div
            key="food"
            custom={direction}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full min-h-[100dvh] flex flex-col"
          >
            <FoodSelection
              initialFoodId={state.selectedFoodId}
              initialFood={state.selectedFood}
              onSelectFood={handleSelectFood}
              onNext={handleFoodNext}
              onBack={handleBackToDate}
            />
          </motion.div>
        )}

        {state.currentStep === "place" && (
          <motion.div
            key="place"
            custom={direction}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full min-h-[100dvh] flex flex-col"
          >
            <PlaceSelection
              initialPlaceId={state.selectedPlaceId}
              initialPlace={state.selectedPlace}
              onSelectPlace={handleSelectPlace}
              onNext={handlePlaceNext}
              onBack={handleBackToFood}
            />
          </motion.div>
        )}

        {state.currentStep === "summary" && (
          <motion.div
            key="summary"
            custom={direction}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full min-h-[100dvh] flex flex-col"
          >
            <DateSummary
              selectedDate={state.selectedDate}
              selectedDateFormatted={state.selectedDateFormatted}
              selectedTime={state.selectedTime}
              selectedFood={state.selectedFood}
              selectedFoodSubtitle={state.selectedFoodSubtitle}
              selectedPlace={state.selectedPlace}
              selectedPlaceSubtitle={state.selectedPlaceSubtitle}
              onNext={handleSummaryNext}
              onBack={handleBackToPlace}
            />
          </motion.div>
        )}

        {state.currentStep === "proposal" && (
          <motion.div
            key="proposal"
            custom={direction}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full min-h-[100dvh] flex flex-col"
          >
            <ProposalScreen
              onAccept={handleAcceptProposal}
              onBack={handleBackToSummary}
            />
          </motion.div>
        )}

        {state.currentStep === "celebration" && (
          <motion.div
            key="celebration"
            custom={direction}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full min-h-[100dvh] flex flex-col"
          >
            <CelebrationScreen
              selectedDate={state.selectedDate}
              selectedDateFormatted={state.selectedDateFormatted}
              selectedTime={state.selectedTime}
              selectedFood={state.selectedFood}
              selectedFoodSubtitle={state.selectedFoodSubtitle}
              selectedPlace={state.selectedPlace}
              selectedPlaceSubtitle={state.selectedPlaceSubtitle}
              onRestart={handleRestart}
              onBack={handleBackToProposal}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}



