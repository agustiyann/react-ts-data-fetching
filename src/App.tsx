import { useEffect, useState, type ReactNode } from "react";
import { get } from "./util/http.ts";
import type { BlogPost } from "./components/BlogPosts.tsx";
import BlogPosts from "./components/BlogPosts.tsx";
import reactImg from "./assets/react.svg"
import z from "zod";
import ErrorMessage from "./components/ErrorMessage.tsx";

const rawDataBlogPostSchema = z.object({
  id: z.number(),
  userId: z.number(),
  title: z.string(),
  body: z.string(),
});

function App() {
  const [fetchedPost, setFetchedPost] = useState<BlogPost[]>();
  const [isFetching, setIsFetching] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    async function fetchedPost() {
      setIsFetching(true)

      try {
        const data = await get('https://jsonplaceholder.typicode.com/posts', z.array(rawDataBlogPostSchema));

        const blogPosts: BlogPost[] = data.map((rawPost) => {
          return {
            id: rawPost.id,
            title: rawPost.title,
            text: rawPost.body,
          };
        });

        setFetchedPost(blogPosts);
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        }
      }

      setIsFetching(false);
    }
    fetchedPost();
  }, []);

  let content: ReactNode;

  if (fetchedPost) {
    content = <BlogPosts posts={fetchedPost} />
  }

  if (isFetching) {
    content = <p id="loading-fallback">Fetching posts...</p>
  }

  if (error != "") {
    content = <ErrorMessage text={error} />
  }

  return <main>
    <img src={reactImg} alt="React logo" />
    {content}
  </main>;
}

export default App;