"use client";

import { motion } from "framer-motion";
import { format } from "date-fns";
import { SearchBar } from "@/components/search/SearchBar";
import { useWeatherQuery } from "@/hooks/useWeatherQuery";
import { WeatherBackground } from "./WeatherBackground";
import { CurrentWeatherCard } from "@/components/cards/CurrentWeatherCard";
import { MetricCard } from "@/components/cards/MetricCard";
import { Skeleton } from "@/components/ui/Skeleton";
import { useState } from "react";
import { Droplets, Wind, Thermometer, Sun, Gauge, Eye } from "lucide-react";

export function WeatherDashboard() {
  const [searchParams, setSearchParams] = useState<{ city?: string; lat?: number; lon?: number }>({ city: "London" });
  
  const { data, isLoading, isError, error } = useWeatherQuery(searchParams);

  const handleSearch = (city: string) => {
    setSearchParams({ city });
  };

  const handleLocationSelect = (lat: number, lon: number) => {
    setSearchParams({ lat, lon });
  };

  const isDay = data ? (data.dt > data.sys.sunrise && data.dt < data.sys.sunset) : true;
  const conditionCode = data?.weather[0]?.id;

  return (
    <div className="relative h-screen w-full overflow-hidden flex p-4 md:p-6 lg:p-8">
      {/* Dynamic Background */}
      <WeatherBackground conditionCode={conditionCode} isDayTime={isDay} />

      {/* Main Container - 100vh locked */}
      <main className="w-full max-w-7xl mx-auto flex flex-col md:flex-row gap-6 z-10 h-full pb-4 md:pb-0">
        
        {/* Left Sidebar (Search + Hero Weather) */}
        <div className="w-full md:w-[350px] lg:w-[400px] flex flex-col gap-6 h-full shrink-0">
          <SearchBar onSearch={handleSearch} onLocationSelect={handleLocationSelect} />
          
          <div className="flex-1 flex flex-col min-h-0">
            {isLoading ? (
              <Skeleton className="h-full w-full rounded-[2.5rem]" />
            ) : isError ? (
              <div className="glass-panel rounded-[2.5rem] p-8 flex flex-col items-center justify-center text-center h-full">
                <span className="text-red-400 mb-4 block">
                  <svg className="w-12 h-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </span>
                <h2 className="text-xl text-white mb-2 font-medium">City Not Found</h2>
                <button 
                  onClick={() => handleSearch("London")}
                  className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-white transition-colors text-sm mt-4"
                >
                  Reset Dashboard
                </button>
              </div>
            ) : data && (
              <CurrentWeatherCard data={data} />
            )}
          </div>
        </div>

        {/* Right Content Grid (Metrics) */}
        <div className="flex-1 flex flex-col min-h-0">
          {isLoading ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 h-full">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-full w-full rounded-[2.5rem]" />
              ))}
            </div>
          ) : data && !isError ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 h-full content-start md:content-stretch">
              <MetricCard 
                title="Feels Like" 
                value={`${Math.round(data.main.feels_like)}°`} 
                icon={<Thermometer className="w-6 h-6" />}
                delay={0.2}
              />
              <MetricCard 
                title="Wind" 
                value={`${Math.round(data.wind.speed)} km/h`} 
                description={`Direction: ${data.wind.deg}°`}
                icon={<Wind className="w-6 h-6" />}
                delay={0.3}
              />
              <MetricCard 
                title="Humidity" 
                value={`${data.main.humidity}%`} 
                icon={<Droplets className="w-6 h-6" />}
                delay={0.4}
              />
              <MetricCard 
                title="Pressure" 
                value={`${data.main.pressure} hPa`} 
                icon={<Gauge className="w-6 h-6" />}
                delay={0.5}
              />
              <MetricCard 
                title="Visibility" 
                value={`${(data.visibility / 1000).toFixed(1)} km`} 
                icon={<Eye className="w-6 h-6" />}
                delay={0.6}
              />
              <MetricCard 
                title="Sunrise / Sunset" 
                value={format(new Date(data.sys.sunrise * 1000), "HH:mm")}
                description={`Sunset: ${format(new Date(data.sys.sunset * 1000), "HH:mm")}`}
                icon={<Sun className="w-6 h-6" />}
                delay={0.7}
              />
            </div>
          ) : null}
        </div>

      </main>
    </div>
  );
}
