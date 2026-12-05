"use client";

import { Fragment, useLayoutEffect, useState, type ReactNode } from "react";

/**
 * With cacheComponents, Next.js hides visited routes in React <Activity> instead of unmounting them, so a
 * finished reading or เซียมซี slip would still be there when the visitor comes back. When Activity hides this
 * subtree (layout-effect cleanup), bump the key so it remounts fresh the next time the route is shown.
 * See node_modules/next/dist/docs/app/guides/preserving-ui-state.md.
 */
export function FreshOnReturn({ children }: { children: ReactNode }) {
  const [generation, setGeneration] = useState(0);
  useLayoutEffect(() => () => setGeneration((value) => value + 1), []);
  return <Fragment key={generation}>{children}</Fragment>;
}
