import { useEffect, useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import API from "../utils/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Pagination from "../components/Pagination";
import { useAuth } from "../context/AuthContext";

const TYPE_COLORS = {
  "full-time":  { bg: "#F0FFF4", color: "#276749" },
  "part-time":  { bg: "#EBF8FF", color: "#2C5282" },
  "contract":   { bg: "#FFF8E1", color: "#B7791F" },
  "internship": { bg: "#FAF5FF", color: "#553C9A" },
  "remote":     { bg: "#E6FFFA", color: "#2C7A7B" },
};

const EXP_COLORS = {
  "entry":     { bg: "#F0FFF4", color: "#276749" },
  "mid":       { bg: "#EBF8FF", color: "#2C5282" },
  "senior":    { bg: "#FFF8E1", color: "#B7791F" },
  "executive": { bg: "#FFF5F5", color: "#C53030" },
};

export default function Jobs() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const params = new URLSearchParams(location.search);
  const [jobs, setJobs] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [savedIds, setSavedIds] = useState([]);
  const [filters, setFilters] = useState({
    search: params.get("search") || "",
    category: params.get("category") || "",
    type: "",
    experience: "",
    location: "",
  });
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetchJobs(1);
    if (user) fetchSaved();
  }, [filters]);

  const fetchJobs = async (page = 1) => {
    setLoading(true);
    try {
      const res = await API.get("/jobs", { params: { ...filters, page } });
      setJobs(res.data.data);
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

  const fetchSaved = async () => {
    try {
      const res = await API.get("/user/saved-jobs");
      setSavedIds(res.data.map(j => j.job_id));
    } catch (err) {
      console.error(err);
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    fetchJobs(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSave = async (e, jobId) => {
    e.stopPropagation();
    if (!user) { navigate("/login"); return; }
    try {
      if (savedIds.includes(jobId)) {
        await API.delete(`/user/saved-jobs/${jobId}`);
        setSavedIds(prev => prev.filter(id => id !== jobId));
      } else {
        await API.post("/user/saved-jobs", { job_id: jobId });
        setSavedIds(prev => [...prev, jobId]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs(1);
  };

  const CATEGORIES = ["Technology", "Banking & Finance", "Healthcare", "Engineering", "Marketing", "Education", "Aviation", "Construction"];
  const TYPES = ["full-time", "part-time", "contract", "internship", "remote"];
  const EXPERIENCES = ["entry", "mid", "senior", "executive"];

  return (
    <div style={{ backgroundColor: "#F4F7F4", minHeight: "100vh" }}>
      <Navbar />

      {/* Header */}
      <section style={{ background: "linear-gradient(135deg, #1A3C34 0%, #2D6A4F 100%)" }}
        className="py-14 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-white mb-3">Find Your Perfect Job</h1>
          <p className="mb-8" style={{ color: "rgba(255,255,255,0.7)" }}>
            {pagination.total} opportunities waiting for you
          </p>
          <form onSubmit={handleSearch}
            className="flex flex-col md:flex-row gap-3 max-w-2xl mx-auto">
            <input
              type="text"
              value={filters.search}
              onChange={e => setFilters({ ...filters, search: e.target.value })}
              placeholder="Job title, keyword or company..."
              className="flex-1 px-5 py-3.5 rounded-xl text-sm outline-none"
              style={{ backgroundColor: "rgba(255,255,255,0.95)", color: "#1C2B20" }}
            />
            <input
              type="text"
              value={filters.location}
              onChange={e => setFilters({ ...filters, location: e.target.value })}
              placeholder="Location..."
              className="w-40 px-5 py-3.5 rounded-xl text-sm outline-none"
              style={{ backgroundColor: "rgba(255,255,255,0.95)", color: "#1C2B20" }}
            />
            <button type="submit"
              className="px-6 py-3.5 rounded-xl font-bold text-sm transition hover:opacity-90"
              style={{ backgroundColor: "#C9A84C", color: "#1A3C34" }}>
              Search
            </button>
          </form>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-10 flex gap-8">

        {/* Sidebar Filters */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <div className="rounded-2xl p-5 sticky top-24"
            style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold" style={{ color: "#1C2B20" }}>Filters</h3>
              <button
                onClick={() => setFilters({ search: "", category: "", type: "", experience: "", location: "" })}
                className="text-xs font-semibold"
                style={{ color: "#2D6A4F" }}>
                Clear all
              </button>
            </div>

            {/* Category */}
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-wide mb-3" style={{ color: "#718096" }}>Category</p>
              <div className="flex flex-col gap-1.5">
                {CATEGORIES.map(cat => (
                  <button key={cat}
                    onClick={() => setFilters({ ...filters, category: filters.category === cat ? "" : cat })}
                    className="text-left text-sm px-3 py-2 rounded-xl transition"
                    style={{
                      backgroundColor: filters.category === cat ? "#1A3C34" : "transparent",
                      color: filters.category === cat ? "#ffffff" : "#4A5568",
                    }}>
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Type */}
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-wide mb-3" style={{ color: "#718096" }}>Job Type</p>
              <div className="flex flex-col gap-1.5">
                {TYPES.map(type => (
                  <button key={type}
                    onClick={() => setFilters({ ...filters, type: filters.type === type ? "" : type })}
                    className="text-left text-sm px-3 py-2 rounded-xl transition capitalize"
                    style={{
                      backgroundColor: filters.type === type ? "#1A3C34" : "transparent",
                      color: filters.type === type ? "#ffffff" : "#4A5568",
                    }}>
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wide mb-3" style={{ color: "#718096" }}>Experience</p>
              <div className="flex flex-col gap-1.5">
                {EXPERIENCES.map(exp => (
                  <button key={exp}
                    onClick={() => setFilters({ ...filters, experience: filters.experience === exp ? "" : exp })}
                    className="text-left text-sm px-3 py-2 rounded-xl transition capitalize"
                    style={{
                      backgroundColor: filters.experience === exp ? "#1A3C34" : "transparent",
                      color: filters.experience === exp ? "#ffffff" : "#4A5568",
                    }}>
                    {exp} level
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Job Listings */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-5">
            <p className="text-sm" style={{ color: "#718096" }}>
              Showing <strong>{jobs.length}</strong> of <strong>{pagination.total}</strong> jobs
              {filters.category && ` in ${filters.category}`}
            </p>
          </div>

          {loading ? (
            <div className="text-center py-20" style={{ color: "#718096" }}>Loading jobs...</div>
          ) : jobs.length === 0 ? (
            <div className="rounded-2xl p-16 text-center"
              style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
              <p className="text-5xl mb-4">🔍</p>
              <p className="font-bold text-lg mb-2" style={{ color: "#1C2B20" }}>No jobs found</p>
              <p className="text-sm mb-4" style={{ color: "#718096" }}>Try different keywords or clear filters</p>
              <button
                onClick={() => setFilters({ search: "", category: "", type: "", experience: "", location: "" })}
                className="px-5 py-2.5 rounded-xl text-white font-semibold text-sm"
                style={{ backgroundColor: "#1A3C34" }}>
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-4">
                {jobs.map(job => {
                  const typeStyle = TYPE_COLORS[job.type] || TYPE_COLORS["full-time"];
                  const expStyle = EXP_COLORS[job.experience_level] || EXP_COLORS["mid"];
                  const isSaved = savedIds.includes(job.id);
                  return (
                    <div
                      key={job.id}
                      onClick={() => navigate(`/jobs/${job.slug}`)}
                      className="rounded-2xl p-6 cursor-pointer transition hover:shadow-md"
                      style={{
                        backgroundColor: "#ffffff",
                        border: `1px solid ${job.is_featured ? "#C9A84C" : "#e2e8f0"}`,
                        transition: "all 0.2s ease",
                      }}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className="w-14 h-14 rounded-xl flex items-center justify-center font-bold text-white text-xl flex-shrink-0 overflow-hidden"
                          style={{ backgroundColor: "#2D6A4F" }}
                        >
                          {job.company_logo ? (
                            <img src={job.company_logo} alt={job.company_name} className="w-full h-full object-cover" />
                          ) : job.company_name?.[0]}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <h3 className="font-bold text-base" style={{ color: "#1C2B20" }}>{job.title}</h3>
                                {job.is_featured && (
                                  <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
                                    style={{ backgroundColor: "#FFF8E1", color: "#C9A84C" }}>
                                    ⭐ Featured
                                  </span>
                                )}
                              </div>
                              <Link
                                to={`/companies/${job.company_slug}`}
                                onClick={e => e.stopPropagation()}
                                className="text-sm font-medium hover:underline"
                                style={{ color: "#2D6A4F", textDecoration: "none" }}
                              >
                                {job.company_name}
                              </Link>
                            </div>
                            <button
                              onClick={e => handleSave(e, job.id)}
                              className="text-xl transition hover:scale-110 flex-shrink-0"
                            >
                              {isSaved ? "🔖" : "🏷️"}
                            </button>
                          </div>

                          <div className="flex flex-wrap gap-2 mt-3">
                            <span className="text-xs px-2.5 py-1 rounded-full font-semibold capitalize"
                              style={{ backgroundColor: typeStyle.bg, color: typeStyle.color }}>
                              {job.type}
                            </span>
                            <span className="text-xs px-2.5 py-1 rounded-full font-semibold capitalize"
                              style={{ backgroundColor: expStyle.bg, color: expStyle.color }}>
                              {job.experience_level}
                            </span>
                            <span className="text-xs px-2.5 py-1 rounded-full"
                              style={{ backgroundColor: "#F4F7F4", color: "#4A5568" }}>
                              📍 {job.location || "Ethiopia"}
                            </span>
                            {job.salary_range && (
                              <span className="text-xs px-2.5 py-1 rounded-full"
                                style={{ backgroundColor: "#F4F7F4", color: "#4A5568" }}>
                                💰 {job.salary_range}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center justify-between mt-3">
                            <span className="text-xs" style={{ color: "#A0AEC0" }}>
                              {new Date(job.posted_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                              {job.source_name && ` · via ${job.source_name}`}
                            </span>
                            {job.deadline && (
                              <span className="text-xs font-semibold" style={{ color: "#C53030" }}>
                                Deadline: {new Date(job.deadline).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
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
      </div>

      <Footer />
    </div>
  );
}