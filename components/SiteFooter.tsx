import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/70">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-medium text-foreground">店小七</p>
          <p className="mt-1">微信小店商家的浏览器工作台。</p>
        </div>
        <nav aria-label="页脚导航" className="flex flex-wrap gap-4">
          <Link href="/#features" className="hover:text-foreground">
            功能
          </Link>
          <Link href="/docs/install" className="hover:text-foreground">
            安装教程
          </Link>
          <Link href="/#download" className="hover:text-foreground">
            下载
          </Link>
        </nav>
      </div>
    </footer>
  );
}
