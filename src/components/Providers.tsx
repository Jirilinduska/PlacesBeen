"use client";

import { CreatePostProvider } from "@/context/useCreatePostContext";
import { NotificationProvider } from "@/context/useNotifsContext";
import { ClerkProvider } from "@clerk/nextjs";
import { SnackbarProvider } from "notistack";

export const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <ClerkProvider>
      <CreatePostProvider>
        <NotificationProvider>
          <SnackbarProvider maxSnack={3} anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
            {children}
          </SnackbarProvider>
        </NotificationProvider>
      </CreatePostProvider>
    </ClerkProvider>
  );
};
