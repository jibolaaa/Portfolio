"use client";

import NextLink from "next/link";
import { useTransitionRouter } from "next-view-transitions";
import { forwardRef, type ComponentProps } from "react";
import { readPick } from "@/lib/preview";

/* Change page with a fade (a view transition) or behind the curtain, whichever is picked on the preview. */
export function useNav() {
  const router = useTransitionRouter();
  return (url: string) => {
    if (readPick("pages") === "curtain") window.dispatchEvent(new CustomEvent("curtain-go", { detail: url }));
    else router.push(url);
  };
}

/* Internal links. They change pages with a fade (a view transition) or behind a curtain, whichever is picked. */
export const Link = forwardRef<HTMLAnchorElement, ComponentProps<typeof NextLink>>(function Link({ href, onClick, ...rest }, ref) {
  const nav = useNav();
  return (
    <NextLink
      ref={ref}
      href={href}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || rest.target === "_blank") return;
        const url = typeof href === "string" ? href : href.pathname || "/";
        e.preventDefault();
        nav(url);
      }}
    />
  );
});
