"use client";

import { motion } from "framer-motion";

export default function AuthPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white shadow-lg rounded-2xl p-6"
      >
        <h2 className="text-2xl font-bold mb-2">Welcome back</h2>
        <p className="text-gray-500 mb-4">
          Login or create an account to continue.
        </p>

        <div className="space-y-4">
          <input
            placeholder="Email"
            type="email"
            className="w-full border p-2 rounded-md"
          />

          <input
            placeholder="Password"
            type="password"
            className="w-full border p-2 rounded-md"
          />

          <button className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800">
            Login / Sign Up
          </button>
        </div>
      </motion.div>
    </main>
  );
}