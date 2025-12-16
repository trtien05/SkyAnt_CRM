import "antd/dist/reset.css";

import React, { ReactNode } from "react";

import "@/app/globals.scss";
import type { Metadata } from "next";
import Providers from "@/providers/providers";

export const metadata: Metadata = {
  title: "Sky Ant CRM",
  description: "Sky Ant Management System",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
