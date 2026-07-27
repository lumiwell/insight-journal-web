"use client";

import { useAuth } from "@/context/AuthContext";
import LandingView from "@/components/home/LandingView";
import JournalView from "@/components/home/JournalView";
import { motion } from "framer-motion";

export default function Home() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center pt-20">
         <div className="flex gap-2">
            <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0 }} className="w-2.5 h-2.5 rounded-full bg-sage-primary/70"></motion.div>
            <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }} className="w-2.5 h-2.5 rounded-full bg-sage-primary/70"></motion.div>
            <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }} className="w-2.5 h-2.5 rounded-full bg-sage-primary/70"></motion.div>
         </div>
      </div>
    );
  }

  if (user) {
    return <JournalView />;
  }

  return <LandingView />;
}
