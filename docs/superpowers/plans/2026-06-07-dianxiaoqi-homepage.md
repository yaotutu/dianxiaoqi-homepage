# 店小七官网首版 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the first version of `dianxiaoqi.com`: a polished product homepage for 店小七 plus a Markdown/MDX install guide.

**Architecture:** Use a static Next.js App Router site. The homepage is component-driven and introduces product capabilities; the docs route renders an MDX install tutorial inside a reusable docs shell.

**Tech Stack:** Bun, Next.js App Router, React, TypeScript, Tailwind CSS, `@next/mdx`, shadcn/ui-style primitives, `lucide-react`, and optional Motion for reduced-motion-aware reveal animation.

---

## File Structure

Create this structure:

```text
app/
  docs/
    install/
      page.mdx
    layout.tsx
  globals.css
  layout.tsx
  page.tsx
components/
  DocsShell.tsx
  DownloadButtons.tsx
  FeatureCard.tsx
  ProductPreview.tsx
  Reveal.tsx
  SiteFooter.tsx
  SiteHeader.tsx
  ui/
    badge.tsx
    button.tsx
    card.tsx
    separator.tsx
config/
  downloads.ts
lib/
  utils.ts
docs/superpowers/plans/
  2026-06-07-dianxiaoqi-homepage.md
mdx-components.tsx
next-env.d.ts
next.config.mjs
package.json
postcss.config.mjs
tsconfig.json
```

Responsibilities:

- `app/page.tsx`: Homepage content and page-level composition.
- `app/docs/layout.tsx`: Docs page shell wrapper.
- `app/docs/install/page.mdx`: Install tutorial content written as MDX.
- `components/SiteHeader.tsx`: Shared brand and navigation.
- `components/SiteFooter.tsx`: Shared footer.
- `components/DownloadButtons.tsx`: Centralized updater and ZIP download actions.
- `components/FeatureCard.tsx`: Homepage feature cards using lucide icons.
- `components/ProductPreview.tsx`: Homepage product preview visual.
- `components/DocsShell.tsx`: Docs sidebar and responsive docs layout.
- `components/Reveal.tsx`: Optional Motion wrapper with reduced-motion handling.
- `components/ui/*`: shadcn/ui-style primitives owned by this project.
- `config/downloads.ts`: Single source for download URLs and version display.
- `mdx-components.tsx`: MDX element styling.

---

### Task 1: Scaffold Next.js, Tailwind, MDX, and Bun Project

**Files:**
- Create: `package.json`
- Create: `next.config.mjs`
- Create: `postcss.config.mjs`
- Create: `tsconfig.json`
- Create: `next-env.d.ts`
- Create: `app/globals.css`
- Create: `app/layout.tsx`
- Create: `mdx-components.tsx`

- [ ] **Step 1: Create package metadata and scripts**

Create `package.json`:

```json
{
  "name": "dianxiaoqi-homepage",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "next dev --turbopack",
    "build": "next build",
    "start": "next start",
    "typecheck": "tsc --noEmit"
  }
}
```

- [ ] **Step 2: Install runtime dependencies**

Run:

```bash
bun add next react react-dom @next/mdx clsx tailwind-merge class-variance-authority @radix-ui/react-slot @radix-ui/react-separator lucide-react motion
```

Expected: `package.json` gains `dependencies`, `bun.lock` is created, and `node_modules/` is installed.

- [ ] **Step 3: Install development dependencies**

Run:

```bash
bun add -d typescript @types/node @types/react @types/react-dom @types/mdx tailwindcss @tailwindcss/postcss
```

Expected: `package.json` gains `devDependencies`.

- [ ] **Step 4: Configure Next.js MDX support**

Create `next.config.mjs`:

```js
import createMDX from "@next/mdx";

const withMDX = createMDX({});

/** @type {import("next").NextConfig} */
const nextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
};

export default withMDX(nextConfig);
```

- [ ] **Step 5: Configure Tailwind v4 PostCSS**

Create `postcss.config.mjs`:

```js
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

- [ ] **Step 6: Configure TypeScript**

Create `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts", "**/*.mdx"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 7: Add Next.js ambient types**

Create `next-env.d.ts`:

```ts
/// <reference types="next" />
/// <reference types="next/image-types/global" />
```

- [ ] **Step 8: Add global design tokens and base styles**

Create `app/globals.css`:

```css
@import "tailwindcss";

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-border: var(--border);
  --color-ring: var(--ring);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
}

:root {
  --background: #f8fbff;
  --foreground: #0f172a;
  --card: #ffffff;
  --card-foreground: #0f172a;
  --primary: #1857ff;
  --primary-foreground: #ffffff;
  --secondary: #eef5ff;
  --secondary-foreground: #1e3a8a;
  --muted: #f1f5f9;
  --muted-foreground: #64748b;
  --border: #dbe5f2;
  --ring: #1857ff;
  --radius: 0.5rem;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background:
    linear-gradient(90deg, rgba(37, 99, 235, 0.05) 1px, transparent 1px),
    linear-gradient(0deg, rgba(37, 99, 235, 0.05) 1px, transparent 1px),
    var(--background);
  background-size: 28px 28px;
  color: var(--foreground);
  font-family:
    ui-sans-serif,
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;
}

a {
  color: inherit;
  text-decoration: none;
}

::selection {
  background: rgba(24, 87, 255, 0.18);
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}
```

- [ ] **Step 9: Add root layout metadata**

Create `app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dianxiaoqi.com"),
  title: {
    default: "店小七 - 微信小店商家的浏览器工作台",
    template: "%s - 店小七",
  },
  description:
    "店小七帮助微信小店商家在浏览器中处理商品复制、商品提审、订单管理、违规词检测和多店铺运营任务。",
  openGraph: {
    title: "店小七 - 微信小店商家的浏览器工作台",
    description:
      "店小七帮助微信小店商家在浏览器中处理商品复制、商品提审、订单管理、违规词检测和多店铺运营任务。",
    url: "https://dianxiaoqi.com",
    siteName: "店小七",
    locale: "zh_CN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 10: Add MDX component styling**

Create `mdx-components.tsx`:

```tsx
import type { MDXComponents } from "mdx/types";
import { cn } from "@/lib/utils";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ className, ...props }) => (
      <h1
        className={cn("mb-4 text-3xl font-semibold tracking-normal text-foreground", className)}
        {...props}
      />
    ),
    h2: ({ className, ...props }) => (
      <h2
        className={cn("mt-10 mb-3 border-t border-border pt-8 text-2xl font-semibold tracking-normal text-foreground", className)}
        {...props}
      />
    ),
    h3: ({ className, ...props }) => (
      <h3 className={cn("mt-8 mb-3 text-xl font-semibold text-foreground", className)} {...props} />
    ),
    p: ({ className, ...props }) => (
      <p className={cn("mb-5 leading-8 text-muted-foreground", className)} {...props} />
    ),
    a: ({ className, ...props }) => (
      <a className={cn("font-medium text-primary underline-offset-4 hover:underline", className)} {...props} />
    ),
    ul: ({ className, ...props }) => (
      <ul className={cn("mb-5 list-disc space-y-2 pl-6 text-muted-foreground", className)} {...props} />
    ),
    ol: ({ className, ...props }) => (
      <ol className={cn("mb-5 list-decimal space-y-2 pl-6 text-muted-foreground", className)} {...props} />
    ),
    li: ({ className, ...props }) => <li className={cn("leading-8", className)} {...props} />,
    code: ({ className, ...props }) => (
      <code
        className={cn("rounded-md border border-border bg-muted px-1.5 py-0.5 text-sm text-foreground", className)}
        {...props}
      />
    ),
    pre: ({ className, ...props }) => (
      <pre
        className={cn("mb-6 overflow-x-auto rounded-lg border border-border bg-slate-950 p-4 text-sm text-slate-50", className)}
        {...props}
      />
    ),
    blockquote: ({ className, ...props }) => (
      <blockquote
        className={cn("mb-6 rounded-lg border border-border bg-secondary px-4 py-3 text-muted-foreground", className)}
        {...props}
      />
    ),
    ...components,
  };
}
```

- [ ] **Step 11: Run typecheck to expose missing project files**

Run:

```bash
bun run typecheck
```

Expected: FAIL because `@/lib/utils` does not exist yet. The error should include `Cannot find module '@/lib/utils'`.

- [ ] **Step 12: Commit scaffold**

Run:

```bash
git add package.json bun.lock next.config.mjs postcss.config.mjs tsconfig.json next-env.d.ts app/globals.css app/layout.tsx mdx-components.tsx
git commit -m "feat: scaffold next mdx site"
```

Expected: commit succeeds.

---

### Task 2: Add UI Primitives, Download Config, and Utilities

**Files:**
- Create: `lib/utils.ts`
- Create: `components/ui/button.tsx`
- Create: `components/ui/card.tsx`
- Create: `components/ui/badge.tsx`
- Create: `components/ui/separator.tsx`
- Create: `config/downloads.ts`

- [ ] **Step 1: Add class name utility**

Create `lib/utils.ts`:

```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

- [ ] **Step 2: Add shadcn/ui-style Button**

Create `components/ui/button.tsx`:

```tsx
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        secondary: "border border-border bg-card text-foreground hover:bg-secondary",
        ghost: "text-muted-foreground hover:bg-secondary hover:text-foreground",
      },
      size: {
        default: "h-11 px-4 py-2",
        sm: "h-9 px-3",
        lg: "h-12 px-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
```

- [ ] **Step 3: Add shadcn/ui-style Card**

Create `components/ui/card.tsx`:

```tsx
import * as React from "react";
import { cn } from "@/lib/utils";

const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("rounded-lg border border-border bg-card text-card-foreground shadow-sm", className)} {...props} />
  ),
);
Card.displayName = "Card";

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn("space-y-1.5 p-5", className)} {...props} />,
);
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3 ref={ref} className={cn("text-lg font-semibold leading-none tracking-normal", className)} {...props} />
  ),
);
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn("text-sm leading-6 text-muted-foreground", className)} {...props} />
  ),
);
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn("p-5 pt-0", className)} {...props} />,
);
CardContent.displayName = "CardContent";

export { Card, CardHeader, CardTitle, CardDescription, CardContent };
```

- [ ] **Step 4: Add shadcn/ui-style Badge**

Create `components/ui/badge.tsx`:

```tsx
import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground",
        className,
      )}
      {...props}
    />
  );
}
```

- [ ] **Step 5: Add shadcn/ui-style Separator**

Create `components/ui/separator.tsx`:

```tsx
import * as React from "react";
import * as SeparatorPrimitive from "@radix-ui/react-separator";
import { cn } from "@/lib/utils";

const Separator = React.forwardRef<
  React.ElementRef<typeof SeparatorPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root>
>(({ className, orientation = "horizontal", decorative = true, ...props }, ref) => (
  <SeparatorPrimitive.Root
    ref={ref}
    decorative={decorative}
    orientation={orientation}
    className={cn(
      "shrink-0 bg-border",
      orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
      className,
    )}
    {...props}
  />
));
Separator.displayName = SeparatorPrimitive.Root.displayName;

export { Separator };
```

- [ ] **Step 6: Add centralized download config**

Create `config/downloads.ts`:

```ts
export const downloads = {
  updaterDownloadUrl: "/docs/install#updater",
  zipDownloadUrl: "/docs/install#zip",
  latestVersion: "即将发布",
  releaseDate: "等待首个公开版本",
} as const;
```

- [ ] **Step 7: Run typecheck**

Run:

```bash
bun run typecheck
```

Expected: PASS.

- [ ] **Step 8: Commit UI foundation**

Run:

```bash
git add lib/utils.ts components/ui/button.tsx components/ui/card.tsx components/ui/badge.tsx components/ui/separator.tsx config/downloads.ts package.json bun.lock
git commit -m "feat: add ui foundation"
```

Expected: commit succeeds.

---

### Task 3: Build Shared Site Components

**Files:**
- Create: `components/SiteHeader.tsx`
- Create: `components/SiteFooter.tsx`
- Create: `components/DownloadButtons.tsx`
- Create: `components/FeatureCard.tsx`
- Create: `components/ProductPreview.tsx`
- Create: `components/Reveal.tsx`

- [ ] **Step 1: Add shared site header**

Create `components/SiteHeader.tsx`:

```tsx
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
```

- [ ] **Step 2: Add shared footer**

Create `components/SiteFooter.tsx`:

```tsx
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
```

- [ ] **Step 3: Add download buttons**

Create `components/DownloadButtons.tsx`:

```tsx
import Link from "next/link";
import { Archive, Download, FileText } from "lucide-react";
import { downloads } from "@/config/downloads";
import { Button } from "@/components/ui/button";

interface DownloadButtonsProps {
  showDocs?: boolean;
}

export function DownloadButtons({ showDocs = true }: DownloadButtonsProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Button asChild size="lg">
        <a href={downloads.updaterDownloadUrl}>
          <Download />
          下载店小七更新器
        </a>
      </Button>
      <Button asChild variant="secondary" size="lg">
        <a href={downloads.zipDownloadUrl}>
          <Archive />
          下载 ZIP 安装包
        </a>
      </Button>
      {showDocs ? (
        <Button asChild variant="ghost" size="lg">
          <Link href="/docs/install">
            <FileText />
            查看安装教程
          </Link>
        </Button>
      ) : null}
    </div>
  );
}
```

- [ ] **Step 4: Add feature card**

Create `components/FeatureCard.tsx`:

```tsx
import type { LucideIcon } from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <Card className="h-full transition-colors hover:border-primary/40">
      <CardHeader>
        <div className="mb-4 flex size-11 items-center justify-center rounded-md bg-secondary text-primary">
          <Icon className="size-5" aria-hidden="true" />
        </div>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
    </Card>
  );
}
```

- [ ] **Step 5: Add product preview visual**

Create `components/ProductPreview.tsx`:

```tsx
import { Badge } from "@/components/ui/badge";

const rows = [
  ["复制商品", "淘宝链接已采集", "草稿已生成"],
  ["商品提审", "今日剩余配额", "规则已启用"],
  ["订单管理", "待发货订单", "淘宝采购单已关联"],
];

export function ProductPreview() {
  return (
    <div className="rounded-xl border border-border bg-card p-3 shadow-2xl shadow-blue-950/10">
      <div className="mb-3 flex items-center justify-between rounded-lg border border-border bg-secondary px-3 py-2">
        <div>
          <p className="text-sm font-semibold text-foreground">店小七工作台</p>
          <p className="text-xs text-muted-foreground">多店铺运营视图</p>
        </div>
        <Badge>本地可控</Badge>
      </div>
      <div className="grid gap-2">
        {rows.map(([module, primary, secondary]) => (
          <div key={module} className="grid grid-cols-[92px_1fr] gap-3 rounded-lg border border-border bg-background/70 p-3">
            <div className="text-sm font-medium text-foreground">{module}</div>
            <div>
              <div className="mb-2 h-2.5 w-full rounded-full bg-muted">
                <div className="h-2.5 w-2/3 rounded-full bg-primary/70" />
              </div>
              <p className="text-xs text-muted-foreground">
                {primary} · {secondary}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 6: Add reduced-motion-aware reveal wrapper**

Create `components/Reveal.tsx`:

```tsx
"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 7: Run typecheck**

Run:

```bash
bun run typecheck
```

Expected: PASS.

- [ ] **Step 8: Commit shared components**

Run:

```bash
git add components/SiteHeader.tsx components/SiteFooter.tsx components/DownloadButtons.tsx components/FeatureCard.tsx components/ProductPreview.tsx components/Reveal.tsx
git commit -m "feat: add shared site components"
```

Expected: commit succeeds.

---

### Task 4: Build Product Homepage

**Files:**
- Create: `app/page.tsx`

- [ ] **Step 1: Add homepage content**

Create `app/page.tsx`:

```tsx
import {
  Boxes,
  CalendarClock,
  ClipboardCheck,
  PackageSearch,
  ShieldCheck,
  ShoppingBag,
  Store,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { DownloadButtons } from "@/components/DownloadButtons";
import { FeatureCard } from "@/components/FeatureCard";
import { ProductPreview } from "@/components/ProductPreview";
import { Reveal } from "@/components/Reveal";

const coreFeatures = [
  {
    icon: PackageSearch,
    title: "复制商品",
    description: "采集淘宝/天猫商品信息，生成微信小店草稿，减少手工搬运和字段遗漏。",
  },
  {
    icon: ClipboardCheck,
    title: "商品提审",
    description: "批量提交草稿审核，跟踪失败原因，并把处理规则沉淀到日常流程里。",
  },
  {
    icon: ShoppingBag,
    title: "订单管理",
    description: "同步多店铺订单，关联淘宝采购单，辅助处理发货和售后退款。",
  },
  {
    icon: ShieldCheck,
    title: "违规词检测",
    description: "扫描商品标题和描述中的风险词，帮助商家在上架前降低合规风险。",
  },
];

const baseFeatures = [
  {
    icon: Store,
    title: "多店铺管理",
    description: "一个工作台管理多个微信小店，账号数据隔离，适合团队持续运营。",
  },
  {
    icon: CalendarClock,
    title: "自动化调度",
    description: "支持定时同步、定时提审和任务运行记录，减少重复检查。",
  },
  {
    icon: Boxes,
    title: "本地可控",
    description: "以浏览器扩展运行，下载和更新方式面向国内使用环境设计。",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <section className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-24">
          <Reveal>
            <div>
              <Badge className="mb-5">微信小店商家的浏览器工作台</Badge>
              <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-normal text-foreground sm:text-5xl">
                把商品搬家、订单处理和店铺任务放进一个扩展里
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground">
                店小七面向微信小店商家，连接淘宝/天猫工作页和微信小店后台，帮助多店铺团队减少重复操作，把日常运营流程做得更稳定。
              </p>
              <div id="download" className="mt-8">
                <DownloadButtons />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ProductPreview />
          </Reveal>
        </section>

        <section id="features" className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
          <div className="mb-8 max-w-2xl">
            <Badge className="mb-4">核心工作流</Badge>
            <h2 className="text-3xl font-semibold tracking-normal text-foreground">围绕微信小店日常运营设计</h2>
            <p className="mt-4 leading-8 text-muted-foreground">
              首版官网先展示产品能力摘要。完整功能文档后续可以继续用 MDX 补充。
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {coreFeatures.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 0.05}>
                <FeatureCard {...feature} />
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
          <Separator className="mb-10" />
          <div className="grid gap-4 md:grid-cols-3">
            {baseFeatures.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 0.05}>
                <FeatureCard {...feature} />
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
          <Reveal>
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h2 className="text-2xl font-semibold tracking-normal text-foreground">准备开始使用店小七？</h2>
                  <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
                    进入安装文档查看更新器安装、ZIP 手动安装和首次店铺配置步骤。
                  </p>
                </div>
                <DownloadButtons showDocs={false} />
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
```

- [ ] **Step 2: Run typecheck**

Run:

```bash
bun run typecheck
```

Expected: PASS.

- [ ] **Step 3: Run build**

Run:

```bash
bun run build
```

Expected: PASS and Next.js reports a successful production build.

- [ ] **Step 4: Commit homepage**

Run:

```bash
git add app/page.tsx
git commit -m "feat: build product homepage"
```

Expected: commit succeeds.

---

### Task 5: Build MDX Install Documentation

**Files:**
- Create: `components/DocsShell.tsx`
- Create: `app/docs/layout.tsx`
- Create: `app/docs/install/page.mdx`

- [ ] **Step 1: Add docs shell**

Create `components/DocsShell.tsx`:

```tsx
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
```

- [ ] **Step 2: Add docs layout metadata and shell**

Create `app/docs/layout.tsx`:

```tsx
import type { Metadata } from "next";
import { DocsShell } from "@/components/DocsShell";

export const metadata: Metadata = {
  title: "安装店小七 - 店小七文档",
  description: "了解如何通过店小七更新器或 ZIP 安装包安装浏览器扩展，并完成首次店铺配置。",
};

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return <DocsShell>{children}</DocsShell>;
}
```

- [ ] **Step 3: Add install MDX tutorial**

Create `app/docs/install/page.mdx`:

```mdx
# 安装店小七

店小七不依赖 Chrome 应用商店。推荐使用店小七更新器完成首次安装和后续更新；如果你的网络或系统环境不适合运行更新器，也可以下载 ZIP 安装包手动加载扩展。

## 安装前准备

- 准备 Chrome、Edge 或其他支持 Chromium 扩展的浏览器。
- 确认浏览器允许开启开发者模式。
- 准备微信小店的 AppID 和 AppSecret，用于首次配置店铺账号。

<h2 id="updater">更新器安装</h2>

1. 点击页面中的“下载店小七更新器”。
2. 运行更新器，并按提示选择安装店小七扩展。
3. 更新器会下载当前版本，并引导你在浏览器中完成扩展加载。
4. 后续有新版本时，继续使用更新器检查并安装更新。

> 推荐大多数用户使用更新器。它会减少手动解压、选择目录和版本替换带来的错误。

<h2 id="zip">ZIP 手动安装</h2>

1. 点击“下载 ZIP 安装包”。
2. 解压 ZIP 文件到一个固定目录，例如 `D:\dianxiaoqi-extension`。
3. 打开浏览器扩展管理页。
4. 开启开发者模式。
5. 点击“加载已解压的扩展程序”。
6. 选择刚才解压出来的扩展目录。

手动安装时不要删除解压目录。浏览器会从这个目录读取扩展文件，删除目录会导致扩展无法继续加载。

<h2 id="first-config">首次配置</h2>

安装完成后，点击浏览器工具栏中的店小七图标，进入店小七工作台。

首次使用建议按以下顺序完成配置：

1. 打开“店铺管理”。
2. 添加微信小店账号。
3. 填写店铺名称、AppID 和 AppSecret。
4. 保存后进入需要使用的功能模块。

<h2 id="troubleshooting">常见问题</h2>

### 浏览器提示无法加载扩展

确认你选择的是解压后的扩展目录，而不是 ZIP 文件本身。手动安装必须选择扩展文件所在的文件夹。

### 更新后扩展不生效

在扩展管理页点击店小七的重新加载按钮，然后刷新正在使用的淘宝、天猫或微信小店页面。

### 找不到店小七入口

打开浏览器扩展管理页，确认店小七已启用。也可以在浏览器工具栏中把店小七固定显示。

<h2 id="updates">后续更新</h2>

如果你使用更新器安装，后续继续通过更新器检查和安装新版本。

如果你使用 ZIP 手动安装，下载新版本 ZIP 后解压覆盖原目录，再到扩展管理页点击重新加载。
```

- [ ] **Step 4: Run typecheck**

Run:

```bash
bun run typecheck
```

Expected: PASS.

- [ ] **Step 5: Run build**

Run:

```bash
bun run build
```

Expected: PASS.

- [ ] **Step 6: Commit docs**

Run:

```bash
git add components/DocsShell.tsx app/docs/layout.tsx app/docs/install/page.mdx
git commit -m "feat: add install documentation"
```

Expected: commit succeeds.

---

### Task 6: Responsive and Accessibility Verification

**Files:**
- Modify only if verification finds a concrete issue.

- [ ] **Step 1: Start the dev server**

Run:

```bash
bun run dev
```

Expected: dev server starts and prints a local URL, usually `http://localhost:3000`.

- [ ] **Step 2: Open homepage in Browser**

Use the Browser plugin to open:

```text
http://localhost:3000
```

Expected visual result:

- Header stays readable.
- Hero content appears above the fold.
- Download buttons are visible.
- Product preview is nonblank.

- [ ] **Step 3: Verify homepage responsive viewports**

Use Browser or Playwright to check:

```text
375x812
768x1024
1440x900
```

Expected:

- No horizontal scroll.
- Button labels fit.
- Feature cards stack cleanly on mobile.
- Text does not overlap the product preview.

- [ ] **Step 4: Verify docs page**

Open:

```text
http://localhost:3000/docs/install
```

Expected:

- MDX title, headings, lists, inline code, and blockquote render with readable spacing.
- Sidebar links scroll to the matching sections.
- On mobile width, sidebar appears before the article and does not squeeze the article text.

- [ ] **Step 5: Run final build and typecheck**

Run:

```bash
bun run typecheck
bun run build
```

Expected: both commands PASS.

- [ ] **Step 6: Stop dev server**

Stop the dev server with `Control+C` in the running terminal session.

Expected: no dev server process remains active for this task.

- [ ] **Step 7: Commit verification fixes**

If verification required CSS or layout changes, run:

```bash
git add app components config lib mdx-components.tsx
git commit -m "fix: polish responsive layout"
```

If no changes were needed, run:

```bash
git status --short
```

Expected: clean working tree or only intentional files already committed.

---

## Self-Review

Spec coverage:

- Homepage introduces product capabilities: Task 4.
- Homepage does not explain install steps: Task 4 keeps install details out of homepage sections.
- Docs page explains install methods: Task 5.
- MDX support: Task 1 and Task 5.
- shadcn/ui-style components, Tailwind, lucide, and Motion: Task 1, Task 2, and Task 3.
- Centralized download URLs: Task 2.
- SEO metadata: Task 1 and Task 5.
- Responsive and accessibility verification: Task 6.

No unsupported scope is included:

- No Chrome Web Store route.
- No auth, backend, payment, or update-service logic.
- No complete feature docs beyond install tutorial.

Verification commands:

```bash
bun run typecheck
bun run build
```

Browser verification targets:

```text
http://localhost:3000
http://localhost:3000/docs/install
```
