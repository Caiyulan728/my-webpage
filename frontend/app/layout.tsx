import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AuthGuard } from "@/components/shared/AuthGuard";
import "./globals.css";

export const metadata: Metadata = {
  title: "LumenNest 栖光",
  description: "把今天的心情，放进会发光的时间里。"
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="zh-CN">
      <body className="font-body text-white antialiased">
        <AuthGuard>{children}</AuthGuard>
      </body>
    </html>
  );
}
