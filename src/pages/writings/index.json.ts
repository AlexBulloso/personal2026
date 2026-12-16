import { getCollection } from "astro:content";

export async function GET() {
  const posts = (await getCollection("writings")).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
  const postsObj = posts.map((post) => ({
    title: post.data.title,
    description: post.data.description,
    pubDate: post.data.pubDate,
    tags: post.data.tags,
    slug: post.id,
  }));

  return new Response(JSON.stringify(postsObj), {
    headers: { "Content-Type": "application/json" },
  });
}
