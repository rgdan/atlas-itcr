export const siteUrl = `${(process.env.NEXT_PUBLIC_SITE_URL || "https://rgdan.github.io").replace(/\/$/, "")}${process.env.NEXT_PUBLIC_BASE_PATH || ""}`;

export function pageMetadata(title, description, path = "/", image = "atlas") {
  const url = `${siteUrl}${path}`;
  const imageUrl = `${siteUrl}/og/${image}.png`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Atlas ITCR",
      locale: "es_CR",
      type: "website",
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
