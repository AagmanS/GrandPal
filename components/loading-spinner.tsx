"use client";

import { motion } from "framer-motion";

export function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: "linear"
        }}
        className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full mb-4"
      />
      <p className="text-muted-foreground">Loading...</p>
    </div>
  );
}