import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../utils/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function BlogDetail() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPost();
  }, [slug]);

  const fetchPost = async () => {
    setLoading(true);
    try {
      const res = await API.get(`/blogs/${slug}`);
      setPost(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div style={{ backgroundColor: "#F4F7F4", minHeight: "100vh" }}>
      <Navbar />
      <div className="flex items-center justify-center py-20">
        <p style={{ color: "#718096" }}>Loading article...</p>
      </div>
    </div>
  );

  if (!post) return (
    <div style={{ backgroundColor: "#F4F7F4", minHeight: "100vh" }}>
      <Navbar />
      <div className="flex items-center justify-center py-20">
        <p style={{ color: "#718096" }}>Article not found.</p>
      </div>
    </div>
  );

  return (
    <div style={{ backgroundColor: "#F4F7F4", minHeight: "100vh" }}>
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-10">
        <Link to="/blog"
          className="flex items-center gap-2 text-sm font-semibold mb-6 transition hover:opacity-70"
          style={{ color: "#2D6A4F", textDecoration: "none" }}>
          ← Back to Blog
        </Link>

        <div className="rounded-2xl overflow-hidden"
          style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>

          {/* Cover */}
          <div className="h-64 flex items-center justify-center text-6xl"
            style={{ background: "linear-gradient(135deg, #1A3C34, #2D6A4F)" }}>
            {post.image ? (
              <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
            ) : "📝"}
          </div>

          <div className="p-8 md:p-12">
            <div className="flex items-center gap-3 mb-4">
              {post.category && (
                <span className="text-xs px-3 py-1.5 rounded-full font-semibold"
                  style={{ backgroundColor: "#F0FFF4", color: "#276749" }}>
                  {post.category}
                </span>
              )}
              <span className="text-xs" style={{ color: "#A0AEC0" }}>
                {new Date(post.created_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
              </span>
              <span className="text-xs" style={{ color: "#A0AEC0" }}>
                👁️ {post.views} views
              </span>
            </div>

            <h1 className="text-3xl font-bold mb-4" style={{ color: "#1C2B20" }}>{post.title}</h1>

            {post.excerpt && (
              <p className="text-lg mb-8 pb-8 leading-relaxed font-medium"
                style={{ color: "#4A5568", borderBottom: "1px solid #e2e8f0" }}>
                {post.excerpt}
              </p>
            )}

            <div
              className="text-base leading-relaxed whitespace-pre-wrap"
              style={{ color: "#2D3748", lineHeight: "1.9" }}
            >
              {post.content}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}