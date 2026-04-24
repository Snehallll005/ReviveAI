"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

const features = [
  {
    title: "AI Repository Diagnostics",
    body: "Get architecture feedback, bug hotspots, and roadmap suggestions in seconds."
  },
  {
    title: "Revival Score",
    body: "Quantify project potential from 0-100 based on activity, quality, and opportunity."
  },
  {
    title: "Contributor Suggestions",
    body: "Surface high-fit contributor profiles using language, issue, and activity signals."
  }
];

export function Features() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-28">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-semibold">Everything you need to relaunch</h2>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -6 }}
          >
            <Card>
              <h3 className="text-xl font-medium">{feature.title}</h3>
              <p className="mt-3 text-slate-300">{feature.body}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
