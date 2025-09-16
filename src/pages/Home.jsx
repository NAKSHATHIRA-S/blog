import { Link } from "react-router-dom";

export default function Home({ blogs }) {
  return (
    <div>
      <h2 style={{ textAlign: "center" }}>All Blogs</h2>
      {blogs.map((blog) => (
        <div
          key={blog.id}
          style={{
            border: "1px solid #ccc",
            borderRadius: "6px",
            padding: "10px",
            margin: "10px 0"
          }}
        >
          <h3>{blog.title}</h3>
          <p>{blog.description.substring(0, 50)}...</p>
          <Link to={`/blog/${blog.id}`} style={{ color: "blue" }}>Read More</Link>
        </div>
      ))}
    </div>
  );
}
