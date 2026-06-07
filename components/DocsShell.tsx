import Link from "next/link";
import { Download, FileArchive, Home } from "lucide-react";
import { downloads } from "@/config/downloads";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const navItems = [
  { href: "#updater", label: "更新器安装" },
  { href: "#zip", label: "ZIP 手动安装" },
  { href: "#first-config", label: "首次配置" },
  { href: "#troubleshooting", label: "常见问题" },
  { href: "#updates", label: "后续更新" },
];

export function DocsShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[220px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:h-[calc(100vh-7rem)]">
          <div className="rounded-lg border border-border bg-card p-4">
            <Button asChild variant="ghost" className="mb-2 w-full justify-start">
              <Link href="/">
                <Home />
                返回首页
              </Link>
            </Button>
            <Separator className="my-3" />
            <nav aria-label="安装教程目录" className="grid gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <Separator className="my-3" />
            <div className="grid gap-2">
              <Button asChild size="sm">
                <a href={downloads.updaterDownloadUrl}>
                  <Download />
                  下载更新器
                </a>
              </Button>
              <Button asChild variant="secondary" size="sm">
                <a href={downloads.zipDownloadUrl}>
                  <FileArchive />
                  ZIP 安装包
                </a>
              </Button>
            </div>
          </div>
        </aside>
        <article className="min-w-0 rounded-xl border border-border bg-card px-5 py-8 shadow-sm sm:px-8 lg:px-10">
          {children}
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
