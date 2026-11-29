"use client";

import React, { createContext, useContext } from "react";
import { site } from "@/data/portfolio";
import { useLanyardConnection, type LanyardState } from "@/hooks/useLanyard";

const LanyardContext = createContext<LanyardState>({
  data: null,
  loading: false,
});

export function LanyardProvider({ children }: { children: React.ReactNode }) {
  const state = useLanyardConnection(site.discordId);
  return (
    <LanyardContext.Provider value={state}>{children}</LanyardContext.Provider>
  );
}

export function useLanyardContext(): LanyardState {
  return useContext(LanyardContext);
}
