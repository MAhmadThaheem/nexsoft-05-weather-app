"use client";

import { motion } from "framer-motion";
import { Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudRain, CloudSnow, Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";

interface WeatherIconProps {
  code: number;
  isDay: boolean;
  className?: string;
}

export function WeatherIcon({ code, isDay, className }: WeatherIconProps) {
  // Map OpenWeatherMap codes to icons and animations
  // 2xx: Thunderstorm, 3xx: Drizzle, 5xx: Rain, 6xx: Snow, 7xx: Atmosphere, 800: Clear, 80x: Clouds

  const getIcon = () => {
    if (code >= 200 && code < 300) {
      return (
        <motion.div
          animate={{ opacity: [1, 0.5, 1], scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <CloudLightning className={cn("text-slate-300", className)} strokeWidth={1} />
        </motion.div>
      );
    }
    if (code >= 300 && code < 600) {
      return (
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <CloudRain className={cn("text-sky-300", className)} strokeWidth={1} />
        </motion.div>
      );
    }
    if (code >= 600 && code < 700) {
      return (
        <motion.div
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        >
          <CloudSnow className={cn("text-white", className)} strokeWidth={1} />
        </motion.div>
      );
    }
    if (code >= 700 && code < 800) {
      return (
        <motion.div
          animate={{ opacity: [0.7, 1, 0.7], x: [-2, 2, -2] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        >
          <CloudFog className={cn("text-slate-400", className)} strokeWidth={1} />
        </motion.div>
      );
    }
    if (code === 800) {
      if (isDay) {
        return (
          <motion.div
            animate={{ rotate: 360, scale: [1, 1.05, 1] }}
            transition={{ rotate: { repeat: Infinity, duration: 20, ease: "linear" }, scale: { repeat: Infinity, duration: 2, ease: "easeInOut" } }}
          >
            <Sun className={cn("text-amber-400", className)} strokeWidth={1} />
          </motion.div>
        );
      } else {
        return (
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          >
            <Moon className={cn("text-slate-200", className)} strokeWidth={1} />
          </motion.div>
        );
      }
    }
    // Default to Clouds
    return (
      <motion.div
        animate={{ x: [-5, 5, -5] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      >
        <Cloud className={cn("text-slate-200", className)} strokeWidth={1} />
      </motion.div>
    );
  };

  return getIcon();
}
