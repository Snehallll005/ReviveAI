import { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full rounded-xl border border-slate-500/40 bg-slate-950/40 px-4 py-3 text-slate-100 placeholder:text-slate-400 focus:border-blue-400 focus:outline-none",
        className
      )}
      {...props}
    />
  );
}
