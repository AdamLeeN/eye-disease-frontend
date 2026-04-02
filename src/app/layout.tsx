import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "眼底疾病智能诊断系统",
  description: "专业医疗影像分析平台",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased bg-gray-50">
        {children}
      </body>
    </html>
  );
}
