"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  description?: string;
  className?: string;
  delay?: number;
}

export function MetricCard({ title, value, icon, description, className, delay = 0 }: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay, type: "spring", stiffness: 100 }}
      whileHover={{ scale: 1.03, backgroundColor: "rgba(255, 255, 255, 0.15)" }}
      className={cn(
        "glass-panel rounded-[2rem] p-5 lg:p-6 flex flex-col justify-between transition-colors duration-300 h-full",
        className
      )}
    >
      <div className="flex items-center gap-3 text-white/70 mb-2">
        <div className="p-2 bg-white/10 rounded-full">
          <span className="text-white">{icon}</span>
        </div>
        <h3 className="text-xs font-semibold uppercase tracking-widest">{title}</h3>
      </div>
      
      <div className="flex flex-col mt-auto">
        <span className="text-3xl lg:text-4xl font-light tracking-tight text-white">{value}</span>
        {description && (
          <span className="text-xs text-white/60 mt-1 font-medium tracking-wide uppercase">{description}</span>
        )}
      </div>
    </motion.div>
  );
}
