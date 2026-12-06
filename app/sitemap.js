import { siteUrl } from "./site";
export const dynamic = "force-static";
export default function sitemap() {
  return ["/", "/me/", "/itcr/"].map((path) => ({ url: `${siteUrl}${path}` }));
}
