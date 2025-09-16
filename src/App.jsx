import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import BlogDetail from "./pages/BlogDetail";
import AddBlog from "./pages/AddBlog";

function App() {
  const [blogs, setBlogs] = useState([
    { id: 1, title: "blogg 1", description: "its blog 1 hello everyone.", image: "" },
  ]);

  return (
    <Router>
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        
        <Navbar />

        <main style={{ flex: 1, padding: "20px", background: "#fafafa" }}>
          <Routes>
            <Route path="/" element={<Home blogs={blogs} />} />
            <Route path="/blog/:id" element={<BlogDetail blogs={blogs} />} />
            <Route path="/add" element={<AddBlog blogs={blogs} setBlogs={setBlogs} />} />
          </Routes>
        </main>
        <footer style={{ background: "#444", color: "white", textAlign: "center", padding: "10px" }}>
          © {new Date().getFullYear()} Simple Blog App
        </footer>
      </div>
    </Router>
  );
}

export default App;
