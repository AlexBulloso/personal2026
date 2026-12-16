import type { Post } from "./types";

interface PostListProps {
  posts: Post[];
}

export default function PostList({ posts }: PostListProps) {
  if (posts.length === 0) {
    return <p>empty...</p>;
  }
  return (
    <ul>
      {posts.map((post) => {
        const dateFormatted = new Date(post.pubDate).toLocaleDateString(
          "en-GB",
          {
            day: "numeric",
            month: "short",
            year: "numeric",
            timeZone: "UTC",
          },
        );
        return (
          <li key={post.slug}>
            <a href={`/writings/${post.slug}`}>{post.title}</a>
            <p>{post.description}</p>
            <time dateTime={post.pubDate}>{dateFormatted}</time>
            {post.tags.length > 0 && (
              <ul>
                {post.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
}
