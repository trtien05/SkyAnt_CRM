"use client";
import { NotificationProvider } from "@/components/Notification";
import { AuthProvider } from "./auth-context";
import { ReactNode } from "react";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import ReactQueryProvider from "./react-query-provider";

export default function Providers({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <NotificationProvider>
      <ReactQueryProvider>
        <AuthProvider>{children}</AuthProvider>
        <ReactQueryDevtools initialIsOpen={false} />
      </ReactQueryProvider>
    </NotificationProvider>
  );
}
