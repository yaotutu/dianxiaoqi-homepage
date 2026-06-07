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
