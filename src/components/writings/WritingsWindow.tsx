import { useState, useEffect } from "react";
import "./WritingsWindow.scss";
import * as Dialog from "@radix-ui/react-dialog";
import type { Post } from "./types";
import PostList from "./PostList";

export default function WritingsWindow() {
  const [isOpen, setIsOpen] = useState(false);
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    if (!isOpen || posts !== null) {
      return;
    }
    setIsLoading(true);
    setError(null);
    fetch("/writings/index.json")
      .then((res) => {
        if (!res.ok) throw new Error("failed to load writings");
        return res.json();
      })
      .then((data: Post[]) => {
        if (!ignore) {
          setPosts(data);
          setIsLoading(false);
        }
      })
      .catch((err) => {
        if (!ignore) {
          setError(err.message);
          setIsLoading(false);
        }
      });
    return () => {
      ignore = true;
    };
  }, [isOpen, posts]);
  return (
    <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
      <Dialog.Trigger asChild>
        <button type="button">Writings</button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="writings-overlay" />
        <Dialog.Content
          aria-describedby={undefined}
          className="writings-content"
        >
          <div className="writings-header">
            <Dialog.Title>Writings</Dialog.Title>
            <Dialog.Close asChild>
              <button type="button" aria-label="Close">
                x
              </button>
            </Dialog.Close>
          </div>
          {isLoading && <p>loading posts...</p>}
          {error && <p>error, {error}</p>}
          {!isLoading && !error && (
            <div className="writings-header">
              {!isLoading && !error && posts !== null && (
                <PostList posts={posts} />
              )}
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
