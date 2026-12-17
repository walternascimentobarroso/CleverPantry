import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://cleverpantry.app";

export default function sitemap(): MetadataRoute.Sitemap {
	return [{ url: SITE_URL }];
}
