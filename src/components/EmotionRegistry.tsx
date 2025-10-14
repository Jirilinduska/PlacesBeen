"use client";

import { NextAppDirEmotionCacheProvider } from "tss-react/next";
import { CssBaseline } from "@mui/material";
import React from "react";

export default function EmotionRegistry({ children }: { children: React.ReactNode }) {
  return (
    <NextAppDirEmotionCacheProvider options={{ key: "mui" }}>
      <CssBaseline />
      {children}
    </NextAppDirEmotionCacheProvider>
  );
}
