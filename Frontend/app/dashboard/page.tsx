"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sidebar } from "@/components/layout/sidebar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const mockAnalysis = [
  { title: "Revival Score", description: "78/100 – healthy codebase, low contributor activity." },
  { title: "Missing Features", description: "CI pipeline, onboarding docs, and contributor issue templates." },
  { title: "Suggested Contributors", description: "Target maintainers active in TypeScript + AI repos." }
];

export default function DashboardPage() {
  const [repo, setRepo] = useState("");

  return (
    <main className="flex">
      <Sidebar />
      <section className="min-h-screen flex-1 p-6">
        <h1 className="text-3xl font-semibold">Project Dashboard</h1>
        <div className="mt-6 flex max-w-3xl gap-3">
          <Input value={repo} onChange={(e) => setRepo(e.target.value)} placeholder="Enter GitHub repository URL" />
          <Button>Analyze</Button>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {mockAnalysis.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              <Card>
                <h2 className="text-lg font-semibold">{item.title}</h2>
                <p className="mt-2 text-slate-300">{item.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
