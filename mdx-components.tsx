import type { MDXComponents } from "mdx/types";
import { Todo } from "@/components/Todo";

/*
 * Components available inside every case-study .mdx file without importing.
 * Typography is handled by the .prose-note wrapper in globals.css.
 */
const components: MDXComponents = {
  Todo,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
