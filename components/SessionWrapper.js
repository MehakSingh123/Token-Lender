"use client"; // Marks the component as a Client Component

import { SessionProvider } from "next-auth/react";

export function SessionWrapper({ children }) {
  return (
  <SessionProvider>{children}</SessionProvider>
  );
}
