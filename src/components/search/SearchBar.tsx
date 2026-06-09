"use client";

import { useState, useEffect } from "react";
import { Search, MapPin, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useCurrentLocation } from "@/hooks/useCurrentLocation";

interface SearchBarProps {
  onSearch: (city: string) => void;
  onLocationSelect: (lat: number, lon: number) => void;
}

export function SearchBar({ onSearch, onLocationSelect }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const { location, loading, error, getLocation } = useCurrentLocation();

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.trim().length > 2) {
        onSearch(query.trim());
      }
    }, 800);

    return () => clearTimeout(timer);
  }, [query, onSearch]);

  // Handle location update
  useEffect(() => {
    if (location) {
      onLocationSelect(location.lat, location.lon);
    }
  }, [location, onLocationSelect]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto z-50">
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <motion.div
          initial={false}
          animate={{
            boxShadow: isFocused
              ? "0 8px 32px 0 rgba(0, 0, 0, 0.3)"
              : "0 4px 16px 0 rgba(0, 0, 0, 0.1)",
            scale: isFocused ? 1.02 : 1,
          }}
          transition={{ duration: 0.2 }}
          className="flex-1 flex items-center bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden"
        >
          <div className="pl-4 pr-2 text-white/70">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Search for a city..."
            className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-white/50 py-4 px-2 text-lg font-medium"
          />
          <motion.button
            type="button"
            onClick={getLocation}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            disabled={loading}
            className={cn(
              "px-4 text-white/80 hover:text-white transition-colors duration-200 border-l border-white/10 flex items-center justify-center h-full",
              loading && "opacity-50 cursor-not-allowed"
            )}
            title="Use current location"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <MapPin className="w-5 h-5" />
            )}
          </motion.button>
        </motion.div>
      </form>
      
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 p-3 bg-red-500/80 backdrop-blur-md rounded-xl text-white text-sm text-center border border-red-400/50"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
