"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

interface SidebarContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  toggleSidebar: () => void;
}

const SidebarContext = createContext<SidebarContextValue | null>(null);

function useSidebarContext() {
  const ctx = useContext(SidebarContext);
  if (!ctx) throw new Error("Sidebar components must be used within SidebarProvider");
  return ctx;
}

type SidebarProviderProps = React.PropsWithChildren<{
  defaultOpen?: boolean;
  className?: string;
}>;

export function SidebarProvider({
  children,
  defaultOpen = true,
  className,
}: SidebarProviderProps) {
  const [open, setOpen] = useState(defaultOpen);
  const toggleSidebar = useCallback(() => setOpen((o) => !o), []);

  return (
    <SidebarContext.Provider value={{ open, setOpen, toggleSidebar }}>
      <div className={className ?? "flex h-svh w-full"}>{children}</div>
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  return useSidebarContext();
}

interface SidebarInsetProps {
  children?: React.ReactNode;
  className?: string;
  [key: string]: unknown;
}

export function SidebarInset({ children, className, ...props }: SidebarInsetProps) {
  return (
    <main className={className} {...(props as React.HTMLAttributes<HTMLElement>)}>
      {children}
    </main>
  );
}
