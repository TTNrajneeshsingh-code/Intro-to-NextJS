export default async function Posts() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts",
    { cache: "no-store" }, // SSR
  );

  const posts = await res.json();

  return (
    <div>
      <h1>Posts Page</h1>

      {posts.slice(0, 10).map((post: any) => (
        <div key={post.id} style={{ marginBottom: "20px" }}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}
