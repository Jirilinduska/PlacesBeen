"use client";

import { CreatePostProvider } from "@/context/useCreatePostContext";
import { NotificationProvider } from "@/context/useNotifsContext";
import { ClerkProvider } from "@clerk/nextjs";
import { SnackbarProvider } from "notistack";
import { ThemeProvider, createTheme } from "@mui/material/styles";

const theme = createTheme({
  typography: {
    fontFamily: "var(--font-baloo2), Arial, sans-serif",
  },
});

export const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <ClerkProvider>
      <CreatePostProvider>
        <NotificationProvider>
          <ThemeProvider theme={theme}>
            <SnackbarProvider
              maxSnack={3}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            >
              {children}
            </SnackbarProvider>
          </ThemeProvider>
        </NotificationProvider>
      </CreatePostProvider>
    </ClerkProvider>
  );
};
