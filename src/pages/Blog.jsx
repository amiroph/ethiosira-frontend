import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../utils/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Pagination from "../components/Pagination";

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetchPosts(1);
  }, []);

  const fetchPosts = async (page = 1) => {
    setLoading(true);
    try {
      const res = await API.get("/blogs", { params: { page } });
      setPosts(res.data.data);
      setPagination({
        page: res.data.page,
        totalPages: res.data.totalPages,
        total: res.data.total,
      });
      setCurrentPage(res.data.page);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    fetchPosts(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filtered = posts.filter(p =>
    p.title?.toLowerCase().includes(search.toLowerCase()) ||
    p.category?.toLowerCase().includes(search.toLowerCase())
  );

  const CATEGORY_COLORS = {
    "Career Tips": { bg: "#F0FFF4", color: "#276749" },
    "Interview":   { bg: "#EBF8FF", color: "#2C5282" },
    "Resume":      { bg: "#FFF8E1", color: "#B7791F" },
    "Job Market":  { bg: "#FAF5FF", color: "#553C9A" },
    "Salary":      { bg: "#E6FFFA", color: "#2C7A7B" },
    "default":     { bg: "#F4F7F4", color: "#4A5568" },
  };

  return (
    <div style={{ backgroundColor: "#F4F7F4", minHeight: "100vh" }}>
      <Navbar />

      {/* Header */}
      <section style={{ background: "linear-gradient(135deg, #1A3C34 0%, #2D6A4F 100%)" }}
        className="py-14 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-white mb-3">Career Insights & Tips</h1>
          <p className="mb-8" style={{ color: "rgba(255,255,255,0.7)" }}>
            {pagination.total} articles to boost your career
          </p>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search articles..."
            className="px-6 py-3.5 rounded-xl text-sm outline-none w-full max-w-md"
            style={{ backgroundColor: "rgba(255,255,255,0.95)", color: "#1C2B20" }}
          />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {loading ? (
          <div className="text-center py-20" style={{ color: "#718096" }}>Loading articles...</div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl p-16 text-center"
            style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
            <p className="text-5xl mb-4">📝</p>
            <p className="font-bold text-lg" style={{ color: "#1C2B20" }}>No articles yet</p>
            <p className="text-sm mt-1" style={{ color: "#718096" }}>Check back soon</p>
          </div>
        ) : (
          <>
            {/* Featured post — only on page 1 */}
            {currentPage === 1 && filtered[0] && (
              <Link to={`/blog/${filtered[0].slug}`}
                className="block rounded-2xl overflow-hidden mb-8 transition hover:shadow-lg"
                style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0", textDecoration: "none", transition: "all 0.2s ease" }}>
                <div className="flex flex-col md:flex-row">
                  <div
                    className="md:w-96 h-48 md:h-auto flex items-center justify-center text-6xl flex-shrink-0"
                    style={{ background: "linear-gradient(135deg, #1A3C34, #2D6A4F)" }}>
                    {filtered[0].image ? (
                      <img src={filtered[0].image} alt={filtered[0].title} className="w-full h-full object-cover" />
                    ) : "📝"}
                  </div>
                  <div className="p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs px-2.5 py-1 rounded-full font-semibold"
                        style={{ backgroundColor: "#FFF8E1", color: "#C9A84C" }}>
                        ⭐ Featured
                      </span>
                      {filtered[0].category && (
                        <span className="text-xs px-2.5 py-1 rounded-full font-semibold"
                          style={{
                            backgroundColor: (CATEGORY_COLORS[filtered[0].category] || CATEGORY_COLORS.default).bg,
                            color: (CATEGORY_COLORS[filtered[0].category] || CATEGORY_COLORS.default).color,
                          }}>
                          {filtered[0].category}
                        </span>
                      )}
                    </div>
                    <h2 className="text-2xl font-bold mb-3" style={{ color: "#1C2B20" }}>{filtered[0].title}</h2>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: "#718096" }}>
                      {filtered[0].excerpt || "Read this article for insights and tips..."}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs" style={{ color: "#A0AEC0" }}>
                        {new Date(filtered[0].created_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                      </span>
                      <span className="text-sm font-semibold" style={{ color: "#2D6A4F" }}>Read more →</span>
                    </div>
                  </div>
                </div>
              </Link>
            )}

            {/* Rest of posts */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {(currentPage === 1 ? filtered.slice(1) : filtered).map(post => {
                const catStyle = CATEGORY_COLORS[post.category] || CATEGORY_COLORS.default;
                return (
                  <Link key={post.id} to={`/blog/${post.slug}`}
                    className="rounded-2xl overflow-hidden transition hover:shadow-md hover:-translate-y-0.5"
                    style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0", textDecoration: "none", transition: "all 0.2s ease" }}>
                    <div className="h-40 flex items-center justify-center text-4xl"
                      style={{ background: "linear-gradient(135deg, #1A3C34, #2D6A4F)" }}>
                      {post.image ? (
                        <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                      ) : "📝"}
                    </div>
                    <div className="p-5">
                      {post.category && (
                        <span className="text-xs px-2.5 py-1 rounded-full font-semibold"
                          style={{ backgroundColor: catStyle.bg, color: catStyle.color }}>
                          {post.category}
                        </span>
                      )}
                      <h3 className="font-bold mt-3 mb-2" style={{ color: "#1C2B20" }}>{post.title}</h3>
                      <p className="text-sm leading-relaxed mb-4" style={{ color: "#718096" }}>
                        {post.excerpt ? post.excerpt.slice(0, 100) + "..." : "Read this article..."}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs" style={{ color: "#A0AEC0" }}>
                          {new Date(post.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                        </span>
                        <span className="text-xs font-semibold" style={{ color: "#2D6A4F" }}>Read →</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={pagination.totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </div>

      <Footer />
    </div>
  );
}