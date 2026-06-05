import { useEffect, useState, useRef } from "react";
import API from "../../utils/api";
import AdminLayout from "../../components/AdminLayout";

export default function AdminBlog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => { fetchPosts(); }, []);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await API.get("/admin/blogs");
      setPosts(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleDelete = async () => {
    try {
      await API.delete(`/admin/blogs/${deleteId}`);
      setPosts(prev => prev.filter(p => p.id !== deleteId));
      setDeleteId(null);
    } catch (err) { alert("Failed to delete"); }
  };

  const handleTogglePublish = async (post) => {
    try {
      await API.put(`/admin/blogs/${post.id}`, { ...post, is_published: !post.is_published });
      setPosts(prev => prev.map(p => p.id === post.id ? { ...p, is_published: !p.is_published } : p));
    } catch (err) { alert("Failed to update"); }
  };

  const CATEGORIES = ["Career Tips", "Interview", "Resume", "Job Market", "Salary", "Other"];

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "#1C2B20" }}>Blog Posts</h1>
          <p className="text-sm mt-1" style={{ color: "#718096" }}>{posts.length} articles</p>
        </div>
        <button onClick={() => { setEditData(null); setShowModal(true); }}
          className="px-5 py-2.5 rounded-xl text-white font-semibold text-sm transition hover:opacity-90"
          style={{ backgroundColor: "#1A3C34" }}>
          ➕ New Post
        </button>
      </div>

      <div className="flex flex-col gap-4">
        {loading ? (
          <div className="text-center py-10" style={{ color: "#718096" }}>Loading...</div>
        ) : posts.length === 0 ? (
          <div className="rounded-2xl p-12 text-center"
            style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
            <p className="text-4xl mb-3">📝</p>
            <p className="font-semibold" style={{ color: "#1C2B20" }}>No blog posts yet</p>
          </div>
        ) : posts.map(post => (
          <div key={post.id} className="rounded-2xl p-5 flex items-center justify-between gap-4"
            style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
            <div className="flex items-center gap-4 flex-1">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                style={{ background: "linear-gradient(135deg, #1A3C34, #2D6A4F)" }}>
                📝
              </div>
              <div>
                <p className="font-bold text-sm" style={{ color: "#1C2B20" }}>{post.title}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  {post.category && (
                    <span className="text-xs px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: "#F0FFF4", color: "#276749" }}>
                      {post.category}
                    </span>
                  )}
                  <span className="text-xs" style={{ color: "#A0AEC0" }}>
                    {new Date(post.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </span>
                  <span className="text-xs" style={{ color: "#A0AEC0" }}>👁️ {post.views}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleTogglePublish(post)}>
                <div className="w-9 h-5 rounded-full relative"
                  style={{ backgroundColor: post.is_published ? "#2D6A4F" : "#CBD5E0" }}>
                  <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 shadow-sm transition-all"
                    style={{ left: post.is_published ? "20px" : "2px" }} />
                </div>
                <span className="text-xs font-semibold"
                  style={{ color: post.is_published ? "#276749" : "#C53030" }}>
                  {post.is_published ? "Published" : "Draft"}
                </span>
              </div>
              <button onClick={() => { setEditData(post); setShowModal(true); }}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                style={{ backgroundColor: "#EBF4FF", color: "#1A3C34" }}>Edit</button>
              <button onClick={() => setDeleteId(post.id)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                style={{ backgroundColor: "#FFF5F5", color: "#C53030", border: "1px solid #FED7D7" }}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <BlogModal editData={editData} categories={CATEGORIES}
          onClose={() => setShowModal(false)}
          onSuccess={() => { setShowModal(false); fetchPosts(); }} />
      )}

      {deleteId && (
        <div className="fixed inset-0 flex items-center justify-center z-50"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="rounded-2xl p-8 max-w-sm w-full mx-4" style={{ backgroundColor: "#ffffff" }}>
            <p className="text-4xl text-center mb-4">⚠️</p>
            <h3 className="text-lg font-bold text-center mb-2" style={{ color: "#1C2B20" }}>Delete Post?</h3>
            <div className="flex gap-3 mt-4">
              <button onClick={handleDelete}
                className="flex-1 py-3 rounded-xl text-white font-bold text-sm"
                style={{ backgroundColor: "#C53030" }}>Delete</button>
              <button onClick={() => setDeleteId(null)}
                className="flex-1 py-3 rounded-xl text-sm font-semibold"
                style={{ backgroundColor: "#F4F7F4", color: "#718096", border: "1px solid #e2e8f0" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

function BlogModal({ editData, categories, onClose, onSuccess }) {
  const [form, setForm] = useState({
    title: editData?.title || "",
    content: editData?.content || "",
    excerpt: editData?.excerpt || "",
    category: editData?.category || "",
    is_published: editData?.is_published ?? false,
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(editData?.image || null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setError("Image must be under 10MB");
      return;
    }
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setError("");
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value);
      });
      if (imageFile) {
        formData.append("image", imageFile);
      }

      if (editData) {
        await API.put(`/admin/blogs/${editData.id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await API.post("/admin/blogs", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save post");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    border: "1px solid #e2e8f0", backgroundColor: "#F4F7F4", color: "#1C2B20",
    width: "100%", padding: "10px 14px", borderRadius: "10px", fontSize: "14px", outline: "none",
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 px-4"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="w-full max-w-2xl rounded-2xl p-8 max-h-screen overflow-y-auto"
        style={{ backgroundColor: "#ffffff" }}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold" style={{ color: "#1C2B20" }}>
            {editData ? "Edit Post" : "New Blog Post"}
          </h2>
          <button onClick={onClose} style={{ color: "#718096", fontSize: "20px" }}>✕</button>
        </div>

        {error && (
          <div className="text-sm px-4 py-3 rounded-xl mb-4"
            style={{ backgroundColor: "#FFF5F5", color: "#C53030", border: "1px solid #FED7D7" }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          {/* Cover Image Upload */}
          <div>
            <label className="text-sm font-semibold block mb-2" style={{ color: "#1C2B20" }}>
              Cover Image
            </label>

            {imagePreview ? (
              <div className="relative rounded-xl overflow-hidden mb-2" style={{ height: "200px" }}>
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
                {/* Overlay buttons */}
                <div className="absolute inset-0 flex items-center justify-center gap-3"
                  style={{ backgroundColor: "rgba(0,0,0,0.4)" }}>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current.click()}
                    className="px-4 py-2 rounded-xl text-sm font-semibold transition hover:opacity-90"
                    style={{ backgroundColor: "#C9A84C", color: "#1A3C34" }}
                  >
                    📷 Change
                  </button>
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="px-4 py-2 rounded-xl text-sm font-semibold transition hover:opacity-90"
                    style={{ backgroundColor: "rgba(255,255,255,0.9)", color: "#C53030" }}
                  >
                    🗑️ Remove
                  </button>
                </div>
              </div>
            ) : (
              <div
                onClick={() => fileInputRef.current.click()}
                className="flex flex-col items-center justify-center gap-3 rounded-xl cursor-pointer transition hover:opacity-80"
                style={{
                  height: "160px",
                  border: "2px dashed #e2e8f0",
                  backgroundColor: "#F4F7F4",
                }}
              >
                <span className="text-4xl">🖼️</span>
                <p className="text-sm font-semibold" style={{ color: "#2D6A4F" }}>
                  Click to upload cover image
                </p>
                <p className="text-xs" style={{ color: "#A0AEC0" }}>
                  JPG, PNG or WebP · Max 10MB · Recommended 1200×630px
                </p>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </div>

          {/* Title */}
          <div>
            <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>
              Title *
            </label>
            <input style={inputStyle} required placeholder="Post title..."
              value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
              onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
              onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
          </div>

          {/* Category */}
          <div>
            <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>
              Category
            </label>
            <select style={inputStyle} value={form.category}
              onChange={e => setForm({ ...form, category: e.target.value })}>
              <option value="">Select category...</option>
              {categories.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>

          {/* Excerpt */}
          <div>
            <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>
              Excerpt
              <span className="font-normal text-xs ml-1" style={{ color: "#718096" }}>
                (short description shown in listings)
              </span>
            </label>
            <textarea style={{ ...inputStyle, resize: "none" }} rows={2}
              placeholder="Write a short summary of the post..."
              value={form.excerpt} onChange={e => setForm({ ...form, excerpt: e.target.value })}
              onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
              onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
          </div>

          {/* Content */}
          <div>
            <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>
              Content *
            </label>
            <textarea style={{ ...inputStyle, resize: "none" }} rows={12} required
              placeholder="Write your full blog post here..."
              value={form.content} onChange={e => setForm({ ...form, content: e.target.value })}
              onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
              onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
          </div>

          {/* Publish toggle */}
          <label className="flex items-center gap-3 cursor-pointer p-3 rounded-xl"
            style={{ backgroundColor: "#F4F7F4" }}>
            <div
              onClick={() => setForm({ ...form, is_published: !form.is_published })}
              className="w-10 h-5 rounded-full relative transition-all flex-shrink-0"
              style={{ backgroundColor: form.is_published ? "#2D6A4F" : "#CBD5E0", cursor: "pointer" }}
            >
              <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 shadow-sm transition-all"
                style={{ left: form.is_published ? "22px" : "2px" }} />
            </div>
            <div>
              <p className="text-sm font-semibold" style={{ color: "#1C2B20" }}>
                {form.is_published ? "Published" : "Draft"}
              </p>
              <p className="text-xs" style={{ color: "#718096" }}>
                {form.is_published
                  ? "Post is visible to all visitors"
                  : "Post is hidden from public"}
              </p>
            </div>
          </label>

          {/* Buttons */}
          <div className="flex gap-3 mt-2">
            <button type="submit" disabled={loading}
              className="flex-1 py-3 rounded-xl text-white font-bold text-sm transition hover:opacity-90"
              style={{ backgroundColor: loading ? "#A0AEC0" : "#1A3C34" }}>
              {loading ? "Saving..." : editData ? "Update Post" : "Create Post"}
            </button>
            <button type="button" onClick={onClose}
              className="px-6 py-3 rounded-xl text-sm font-semibold"
              style={{ backgroundColor: "#F4F7F4", color: "#718096", border: "1px solid #e2e8f0" }}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}