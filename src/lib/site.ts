export const SITE_URL = "https://arpofficialweb.vercel.app";
export const GITHUB_REPO_URL = "https://github.com/ravitejam2007-code/arpofficialweb";
export const NPM_PACKAGE_URL = "https://www.npmjs.com/package/arp-code";
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}
