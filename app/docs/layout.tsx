import type { Metadata } from "next";
import { DocsShell } from "@/components/DocsShell";

export const metadata: Metadata = {
  title: "安装店小七 - 店小七文档",
  description: "了解如何通过店小七更新器或 ZIP 安装包安装浏览器扩展，并完成首次店铺配置。",
};

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return <DocsShell>{children}</DocsShell>;
}
