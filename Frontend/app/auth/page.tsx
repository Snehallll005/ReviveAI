"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function AuthPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <Card className="space-y-4">
          <h1 className="text-2xl font-semibold">Welcome back</h1>
          <p className="text-slate-300">Login or create an account to continue.</p>
          <Input placeholder="Email" type="email" />
          <Input placeholder="Password" type="password" />
          <Button className="w-full">Login / Sign Up</Button>
        </Card>
      </motion.div>
    </main>
  );
}
