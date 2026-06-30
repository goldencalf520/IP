"use client";

import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { useState } from "react";

export function SearchBox({ className }: { className?: string }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (q.trim()) router.push(`/search?q=${encodeURIComponent(q.trim())}`);
      }}
      className={className}
    >
      <div className="flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 focus-within:border-gold">
        <Search className="h-4 w-4 text-muted" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="搜索工具、文章…"
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
        />
      </div>
    </form>
  );
}
