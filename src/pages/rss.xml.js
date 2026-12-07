import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { SITE } from "../config";

/**
 * One feed for all writing: dated posts plus evergreen guides.
 * A guide appears at its last-updated date, so a revised guide resurfaces.
 */
export async function GET(context) {
  const posts = (await getCollection("blog"))
    .filter((p) => !p.data.draft)
    .map((post) => ({
      title: post.data.title,
      description: post.data.description ?? "",
      pubDate: post.data.pubDate,
      link: `/writing/${post.id}/`,
    }));

  const guides = (await getCollection("guides"))
    .filter((g) => !g.data.draft)
    .map((guide) => ({
      title: `Guide: ${guide.data.title}`,
      description: guide.data.description ?? "",
      pubDate: guide.data.updatedDate,
      link: `/writing/guides/${guide.id}/`,
    }));

  const items = [...posts, ...guides].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  return rss({
    title: `${SITE.name} — Writing`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items,
  });
}
