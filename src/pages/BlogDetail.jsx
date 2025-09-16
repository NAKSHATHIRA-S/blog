import { useParams } from "react-router-dom";

export default function BlogDetail({ blogs }) {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === Number(id));

  if (!blog) return <p>Blog not found!</p>;

  return (
    <div>
      <h2>{blog.title}</h2>
      {blog.image && <img src={blog.image} alt="blog" style={{ width: "300px" }} />}
      <p>{blog.description}</p>
    </div>
  );
}
