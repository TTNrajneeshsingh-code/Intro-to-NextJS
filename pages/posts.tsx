import { GetServerSideProps } from "next";

type Post = {
  id: number;
  title: string;
  body: string;
};

interface PostsProps {
  posts: Post[];
}

export const getServerSideProps: GetServerSideProps = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");

  const posts: Post[] = await res.json();

  return {
    props: { posts },
  };
};

export default function Posts({ posts }: PostsProps) {
  return (
    <div>
      <h1>Posts Page</h1>

      {posts.slice(0, 10).map((post: Post) => (
        <div key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}
