"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import type { WeatherData } from "@/hooks/useWeatherQuery";
import { WeatherIcon } from "./WeatherIcon";
import { format } from "date-fns";

interface CurrentWeatherCardProps {
  data: WeatherData;
}

export function CurrentWeatherCard({ data }: CurrentWeatherCardProps) {
  const isDay = data.dt > data.sys.sunrise && data.dt < data.sys.sunset;
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="glass-panel rounded-[2.5rem] p-8 flex flex-col justify-between relative overflow-hidden h-full"
    >
      {/* Background glow effect based on condition */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
      
      {/* Top: Location & Date */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-col gap-2 z-10"
      >
        <div className="flex items-center gap-2 text-white">
          <MapPin className="w-6 h-6 text-amber-400" />
          <h2 className="text-3xl font-medium tracking-tight">
            {data.name}
          </h2>
        </div>
        <p className="text-white/60 ml-8 text-sm font-medium tracking-wide uppercase">
          {format(new Date(data.dt * 1000), "EEEE, dd MMM")}
        </p>
      </motion.div>
      
      {/* Center: Big Icon */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
        className="flex-1 flex items-center justify-center my-4 z-10"
      >
        <WeatherIcon code={data.weather[0].id} isDay={isDay} className="w-40 h-40 lg:w-48 lg:h-48 drop-shadow-2xl" />
      </motion.div>

      {/* Bottom: Big Temperature */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex flex-col z-10"
      >
        <span className="text-[7rem] lg:text-[8rem] font-light leading-none tracking-tighter text-white drop-shadow-lg -ml-2">
          {Math.round(data.main.temp)}°
        </span>
        <span className="text-2xl text-white/90 capitalize mt-2 font-medium tracking-wide">
          {data.weather[0].description}
        </span>
      </motion.div>
    </motion.div>
  );
}
