import { ViewTransition, type ReactNode } from "react";

/** Wraps every page: the new one is cut in over the old one. */
export function Page({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <main id="content" tabIndex={-1} className={`min-h-[80svh] bg-studio outline-none ${className}`}>
        {children}
      </main>
    </ViewTransition>
  );
}
