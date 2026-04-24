"use client";

import Link from "next/link";
import { Home, MessageSquare, Gauge, LogIn } from "lucide-react";

const nav = [
  { href: "/", label: "Home", icon: Home },
  { href: "/dashboard", label: "Dashboard", icon: Gauge },
  { href: "/chat", label: "Chat", icon: MessageSquare },
  { href: "/auth", label: "Auth", icon: LogIn }
];

export function Sidebar() {
  return (
    <aside className="glass hidden min-h-screen w-64 flex-col border-r border-slate-700/30 p-6 md:flex">
      <p className="mb-10 text-xl font-semibold gradient-text">ReviveAI</p>
      <nav className="space-y-2">
        {nav.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className="flex items-center gap-2 rounded-lg px-3 py-2 text-slate-200 transition hover:bg-slate-800/40">
            <Icon size={18} />
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
