import type { DetailedHTMLProps, ScriptHTMLAttributes } from "react";

type HeadScript = DetailedHTMLProps<ScriptHTMLAttributes<HTMLScriptElement>, HTMLScriptElement> & {
  children?: string;
};

export function buildPageHead({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  scripts,
}: {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  scripts?: HeadScript[];
}) {
  const resolvedOgTitle = ogTitle ?? title;
  const resolvedOgDescription = ogDescription ?? description;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: resolvedOgTitle },
      { property: "og:description", content: resolvedOgDescription },
      { property: "og:url", content: path },
      { name: "twitter:title", content: resolvedOgTitle },
      { name: "twitter:description", content: resolvedOgDescription },
    ],
    links: [{ rel: "canonical", href: path }],
    ...(scripts ? { scripts } : {}),
  };
}
