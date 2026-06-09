"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface WeatherBackgroundProps {
  conditionCode?: number;
  isDayTime?: boolean;
}

export function WeatherBackground({ conditionCode, isDayTime = true }: WeatherBackgroundProps) {
  const [gradient, setGradient] = useState("linear-gradient(to bottom right, #0f172a, #18181b)"); // slate-900 to zinc-900

  useEffect(() => {
    if (!conditionCode) return;

    // Map OpenWeatherMap codes to gradients
    // Codes: 2xx: Thunderstorm, 3xx: Drizzle, 5xx: Rain, 6xx: Snow, 7xx: Atmosphere, 800: Clear, 80x: Clouds
    let newGradient = "";

    if (conditionCode >= 200 && conditionCode < 300) {
      // Thunderstorm: Dark Slate / Zinc
      newGradient = "linear-gradient(to bottom right, #09090b, #1e293b, #0f172a)";
    } else if (conditionCode >= 300 && conditionCode < 600) {
      // Drizzle / Rain: Slate / Ocean Blue
      newGradient = "linear-gradient(to bottom right, #1e293b, #0369a1, #0f172a)";
    } else if (conditionCode >= 600 && conditionCode < 700) {
      // Snow: Zinc / Sky Blue / Teal
      newGradient = "linear-gradient(to bottom right, #e2e8f0, #0ea5e9, #0f172a)";
    } else if (conditionCode >= 700 && conditionCode < 800) {
      // Atmosphere (Fog, Mist): Neutral Zinc/Slate
      newGradient = "linear-gradient(to bottom right, #3f3f46, #64748b, #0f172a)";
    } else if (conditionCode === 800) {
      // Clear
      if (isDayTime) {
        // Sunny: Sky Blue / Amber
        newGradient = "linear-gradient(to bottom right, #0ea5e9, #38bdf8, #f59e0b)";
      } else {
        // Clear Night: Deep Ocean Blue / Slate
        newGradient = "linear-gradient(to bottom right, #020617, #0f172a, #0369a1)";
      }
    } else if (conditionCode > 800) {
      // Clouds
      if (isDayTime) {
        // Cloudy Day: Sky Blue / Slate
        newGradient = "linear-gradient(to bottom right, #7dd3fc, #94a3b8, #475569)";
      } else {
        // Cloudy Night: Zinc / Dark Slate
        newGradient = "linear-gradient(to bottom right, #18181b, #334155, #0f172a)";
      }
    }

    setGradient(newGradient);
  }, [conditionCode, isDayTime]);

  return (
    <>
      <motion.div
        className="fixed inset-0 -z-20 w-full h-full"
        animate={{ background: gradient }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />
      {/* Texture overlay for extra premium feel */}
      <div 
        className="fixed inset-0 -z-10 w-full h-full opacity-[0.03] pointer-events-none mix-blend-overlay"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
      />
    </>
  );
}
