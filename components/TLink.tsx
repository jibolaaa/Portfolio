"use client";

import NextLink from "next/link";
import { forwardRef, type ComponentProps } from "react";

/* Change page behind the curtain. */
export function go(url: string) {
  window.dispatchEvent(new CustomEvent("curtain-go", { detail: url }));
}

/* Internal links: the curtain rises with the next page's name, the page changes behind it, then it lifts. */
export const Link = forwardRef<HTMLAnchorElement, ComponentProps<typeof NextLink>>(function Link({ href, onClick, ...rest }, ref) {
  return (
    <NextLink
      ref={ref}
      href={href}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || rest.target === "_blank") return;
        e.preventDefault();
        go(typeof href === "string" ? href : href.pathname || "/");
      }}
    />
  );
});
