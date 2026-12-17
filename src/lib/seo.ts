import type { DetailedHTMLProps, ScriptHTMLAttributes } from "react";
import { OG_IMAGE_URL, absoluteUrl } from "./site";

type HeadScript = DetailedHTMLProps<ScriptHTMLAttributes<HTMLScriptElement>, HTMLScriptElement> & {
  children?: string;
};

export function buildPageHead({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  includeCanonical = true,
  scripts,
}: {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  includeCanonical?: boolean;
  scripts?: HeadScript[];
}) {
  const resolvedOgTitle = ogTitle ?? title;
  const resolvedOgDescription = ogDescription ?? description;
  const canonicalUrl = absoluteUrl(path);

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: resolvedOgTitle },
      { property: "og:description", content: resolvedOgDescription },
      { property: "og:url", content: canonicalUrl },
      { property: "og:image", content: OG_IMAGE_URL },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "ARPCODE — Terminal AI Coding Assistant" },
      { name: "twitter:title", content: resolvedOgTitle },
      { name: "twitter:description", content: resolvedOgDescription },
      { name: "twitter:image", content: OG_IMAGE_URL },
    ],
    ...(includeCanonical ? { links: [{ rel: "canonical", href: canonicalUrl }] } : {}),
    ...(scripts ? { scripts } : {}),
  };
}
