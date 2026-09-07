"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { AnimatePresence } from "motion/react";
import type { MenuItem } from "@/types";
import { MenuItemModal } from "./MenuItemModal";

interface MenuModalContextValue {
  open: (item: MenuItem) => void;
  close: () => void;
  item: MenuItem | null;
}

const Ctx = createContext<MenuModalContextValue | null>(null);

export function MenuModalProvider({ children }: { children: ReactNode }) {
  const [item, setItem] = useState<MenuItem | null>(null);
  const open = useCallback((i: MenuItem) => setItem(i), []);
  const close = useCallback(() => setItem(null), []);
  const value = useMemo(() => ({ open, close, item }), [open, close, item]);
  return (
    <Ctx.Provider value={value}>
      {children}
      <AnimatePresence>{item && <MenuItemModal item={item} onClose={close} />}</AnimatePresence>
    </Ctx.Provider>
  );
}

export function useMenuModal() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useMenuModal must be used within MenuModalProvider");
  return ctx;
}
