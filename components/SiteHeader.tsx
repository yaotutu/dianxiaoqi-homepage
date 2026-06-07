import Link from "next/link";
import { Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/88 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex min-h-11 items-center gap-3" aria-label="店小七首页">
          <span className="flex size-8 items-center justify-center rounded-md bg-primary text-sm font-bold text-primary-foreground">
            七
          </span>
          <span className="text-base font-semibold tracking-normal text-foreground">店小七</span>
        </Link>
        <nav aria-label="主导航" className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          <Link href="/#features" className="transition-colors hover:text-foreground">
            功能
          </Link>
          <Link href="/#download" className="transition-colors hover:text-foreground">
            下载
          </Link>
          <Link href="/docs/install" className="transition-colors hover:text-foreground">
            文档
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <Link href="/docs/install">
              <FileText />
              安装教程
            </Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/docs/install#updater">
              <Download />
              下载
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
