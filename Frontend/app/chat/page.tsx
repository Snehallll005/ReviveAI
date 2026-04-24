"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sidebar } from "@/components/layout/sidebar";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const seedMessages = [
  { role: "assistant", content: "Hi! Share a repo and I will help you revive it." },
  { role: "user", content: "Suggest a modern folder structure for my Node project." },
  {
    role: "assistant",
    content: "Use feature-first modules:\n```bash\nsrc/modules/auth\nsrc/modules/analysis\nsrc/modules/chat\n```"
  }
];

export default function ChatPage() {
  const [typing, setTyping] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setTyping(false), 1600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="flex">
      <Sidebar />
      <section className="flex min-h-screen flex-1 flex-col p-6">
        <h1 className="text-3xl font-semibold">AI Chat Assistant</h1>
        <div className="mt-6 flex-1 space-y-4 overflow-y-auto">
          {seedMessages.map((item, i) => (
            <motion.div key={`${item.role}-${i}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <Card className={item.role === "user" ? "ml-auto max-w-2xl" : "max-w-2xl"}>
                <p className="mb-2 text-xs uppercase tracking-wider text-slate-400">{item.role}</p>
                <pre className="whitespace-pre-wrap text-sm text-slate-100">{item.content}</pre>
              </Card>
            </motion.div>
          ))}
          {typing && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-md rounded-xl bg-slate-900/50 px-4 py-3 text-slate-300">
              AI is typing...
            </motion.div>
          )}
        </div>
        <div className="mt-4">
          <Input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Ask ReviveAI anything about your project..." />
        </div>
      </section>
    </main>
  );
}
