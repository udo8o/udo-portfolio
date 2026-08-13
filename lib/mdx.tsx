import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import type { ComponentType } from "react";

/**
 * next-mdx-remote@6's compileMDX was silently dropping every JSX
 * expression prop to undefined — `images={[...]}`, even `images={5}`.
 * @mdx-js/mdx, which next-mdx-remote wraps, handles the exact same
 * source correctly on its own. Rather than work around a bug in a
 * dependency, this cuts the dependency: one small function, one
 * fewer package, and it's the thing that was actually doing the
 * compilation the whole time.
 */
export async function MDXContent({
  source,
  components,
}: {
  source: string;
  components?: Record<string, ComponentType<any>>;
}) {
  const { default: Content } = await evaluate(source, {
    ...runtime,
    Fragment: runtime.Fragment,
  });

  return <Content components={components} />;
}
