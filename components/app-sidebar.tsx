"use client";

import React from "react";
import Link from "next/link";

const navItems = [
  { label: "Dashboard", href: "/" },
  { label: "Trading Journal", href: "#journal" },
  { label: "Portfolio Analysis", href: "#portfolio" },
];

export function AppSidebar() {
  return (
    <aside
      className="hidden w-64 shrink-0 border-r border-border bg-card md:flex md:flex-col"
      aria-label="Sidebar"
    >
      <div className="flex h-14 items-center border-b border-border px-4">
        <span className="font-semibold text-solana">Deriverse</span>
      </div>
      <nav className="flex-1 space-y-0.5 p-3">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground data-[active]:bg-accent data-[active]:text-solana"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
