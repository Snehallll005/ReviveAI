"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center px-6 py-24 text-center">
      <motion.p
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-4 text-sm uppercase tracking-[0.3em] text-blue-300"
      >
        ReviveAI Platform
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-4xl text-5xl font-semibold leading-tight md:text-7xl"
      >
        <span className="gradient-text">Revive Dead Projects with AI</span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mx-auto mt-6 max-w-2xl text-lg text-slate-300"
      >
        Analyze stale repositories, get actionable recommendations, and collaborate with an AI co-pilot to bring ideas back to life.
      </motion.p>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-10 flex justify-center gap-4">
        <Link href="/auth"><Button size="lg">Get Started</Button></Link>
        <Link href="/dashboard"><Button variant="outline" size="lg">View Dashboard</Button></Link>
      </motion.div>
    </section>
  );
}
