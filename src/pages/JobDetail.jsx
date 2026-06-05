import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import API from "../utils/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";

export default function JobDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchJob();
  }, [slug]);

  const fetchJob = async () => {
    setLoading(true);
    try {
      const res = await API.get(`/jobs/${slug}`);
      setJob(res.data);
      if (user) {
        const savedRes = await API.get("/user/saved-jobs");
        setIsSaved(savedRes.data.some(j => j.job_id === res.data.id));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!user) { navigate("/login"); return; }
    setSaving(true);
    try {
      if (isSaved) {
        await API.delete(`/user/saved-jobs/${job.id}`);
        setIsSaved(false);
      } else {
        await API.post("/user/saved-jobs", { job_id: job.id });
        setIsSaved(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleApply = () => {
    if (!user) { navigate("/login"); return; }
    window.open(job.source_url, "_blank");
  };

  const TYPE_COLORS = {
    "full-time": { bg: "#F0FFF4", color: "#276749" },
    "part-time": { bg: "#EBF8FF", color: "#2C5282" },
    "contract":  { bg: "#FFF8E1", color: "#B7791F" },
    "internship":{ bg: "#FAF5FF", color: "#553C9A" },
    "remote":    { bg: "#E6FFFA", color: "#2C7A7B" },
  };

  if (loading) return (
    <div style={{ backgroundColor: "#F4F7F4", minHeight: "100vh" }}>
      <Navbar />
      <div className="flex items-center justify-center py-20">
        <p style={{ color: "#718096" }}>Loading job details...</p>
      </div>
    </div>
  );

  if (!job) return (
    <div style={{ backgroundColor: "#F4F7F4", minHeight: "100vh" }}>
      <Navbar />
      <div className="flex items-center justify-center py-20">
        <p style={{ color: "#718096" }}>Job not found.</p>
      </div>
    </div>
  );

  const typeStyle = TYPE_COLORS[job.type] || TYPE_COLORS["full-time"];

  return (
    <div style={{ backgroundColor: "#F4F7F4", minHeight: "100vh" }}>
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-10">

        {/* Back */}
        <button onClick={() => navigate("/jobs")}
          className="flex items-center gap-2 text-sm font-semibold mb-6 transition hover:opacity-70"
          style={{ color: "#2D6A4F" }}>
          ← Back to Jobs
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main Content */}
          <div className="lg:col-span-2 flex flex-col gap-6">

            {/* Job Header */}
            <div className="rounded-2xl p-7"
              style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
              <div className="flex items-start gap-5">
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center font-bold text-white text-2xl flex-shrink-0"
                  style={{ backgroundColor: "#2D6A4F" }}
                >
                  {job.company_logo ? (
                    <img src={job.company_logo} alt={job.company_name} className="w-full h-full object-cover rounded-xl" />
                  ) : job.company_name?.[0]}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h1 className="text-2xl font-bold" style={{ color: "#1C2B20" }}>{job.title}</h1>
                      <Link to={`/companies/${job.company_slug}`}
                        className="text-base font-semibold hover:underline"
                        style={{ color: "#2D6A4F", textDecoration: "none" }}>
                        {job.company_name}
                      </Link>
                    </div>
                    {job.is_featured && (
                      <span className="px-3 py-1 rounded-full text-xs font-bold flex-shrink-0"
                        style={{ backgroundColor: "#FFF8E1", color: "#C9A84C" }}>
                        ⭐ Featured
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 mt-4">
                    <span className="text-xs px-3 py-1.5 rounded-full font-semibold capitalize"
                      style={{ backgroundColor: typeStyle.bg, color: typeStyle.color }}>
                      {job.type}
                    </span>
                    <span className="text-xs px-3 py-1.5 rounded-full capitalize"
                      style={{ backgroundColor: "#F4F7F4", color: "#4A5568" }}>
                      📍 {job.location || "Ethiopia"}
                    </span>
                    {job.salary_range && (
                      <span className="text-xs px-3 py-1.5 rounded-full"
                        style={{ backgroundColor: "#F4F7F4", color: "#4A5568" }}>
                        💰 {job.salary_range}
                      </span>
                    )}
                    <span className="text-xs px-3 py-1.5 rounded-full capitalize"
                      style={{ backgroundColor: "#F4F7F4", color: "#4A5568" }}>
                      🎯 {job.experience_level} level
                    </span>
                    {job.category && (
                      <span className="text-xs px-3 py-1.5 rounded-full"
                        style={{ backgroundColor: "#F4F7F4", color: "#4A5568" }}>
                        {job.category}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="rounded-2xl p-7"
              style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
              <h2 className="text-lg font-bold mb-4" style={{ color: "#1C2B20" }}>Job Description</h2>
              <div className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: "#4A5568" }}>
                {job.description}
              </div>
            </div>

            {/* Requirements */}
            {job.requirements && (
              <div className="rounded-2xl p-7"
                style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
                <h2 className="text-lg font-bold mb-4" style={{ color: "#1C2B20" }}>Requirements</h2>
                <div className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: "#4A5568" }}>
                  {job.requirements}
                </div>
              </div>
            )}

            {/* Responsibilities */}
            {job.responsibilities && (
              <div className="rounded-2xl p-7"
                style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
                <h2 className="text-lg font-bold mb-4" style={{ color: "#1C2B20" }}>Responsibilities</h2>
                <div className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: "#4A5568" }}>
                  {job.responsibilities}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-5">

            {/* Apply Card */}
            <div className="rounded-2xl p-6"
              style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
              <h3 className="font-bold mb-4" style={{ color: "#1C2B20" }}>Apply for this Job</h3>

              {job.deadline && (
                <div className="flex items-center gap-2 mb-4 p-3 rounded-xl"
                  style={{ backgroundColor: "#FFF5F5" }}>
                  <span>⏰</span>
                  <div>
                    <p className="text-xs font-semibold" style={{ color: "#C53030" }}>Application Deadline</p>
                    <p className="text-sm font-bold" style={{ color: "#C53030" }}>
                      {new Date(job.deadline).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                    </p>
                  </div>
                </div>
              )}

              <button
                onClick={handleApply}
                className="w-full py-3.5 rounded-xl font-bold text-sm transition hover:opacity-90 mb-3"
                style={{ backgroundColor: "#C9A84C", color: "#1A3C34" }}
              >
                {user ? "Apply Now →" : "Login to Apply"}
              </button>

              <button
                onClick={handleSave}
                disabled={saving}
                className="w-full py-3.5 rounded-xl font-bold text-sm transition hover:opacity-80"
                style={{
                  backgroundColor: isSaved ? "#F0FFF4" : "#F4F7F4",
                  color: isSaved ? "#276749" : "#4A5568",
                  border: `1px solid ${isSaved ? "#9AE6B4" : "#e2e8f0"}`,
                }}
              >
                {isSaved ? "🔖 Saved" : "🏷️ Save Job"}
              </button>

              {!user && (
                <p className="text-xs text-center mt-3" style={{ color: "#A0AEC0" }}>
                  <Link to="/register" style={{ color: "#2D6A4F" }}>Create a free account</Link> to apply
                </p>
              )}

              {job.source_name && (
                <p className="text-xs text-center mt-3" style={{ color: "#A0AEC0" }}>
                  Source: {job.source_name}
                </p>
              )}
            </div>

            {/* Job Overview */}
            <div className="rounded-2xl p-6"
              style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
              <h3 className="font-bold mb-4" style={{ color: "#1C2B20" }}>Job Overview</h3>
              <div className="flex flex-col gap-3">
                {[
                  { icon: "📅", label: "Posted", value: new Date(job.posted_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) },
                  { icon: "💼", label: "Type", value: job.type },
                  { icon: "📍", label: "Location", value: job.location || "Ethiopia" },
                  { icon: "🎯", label: "Experience", value: job.experience_level + " level" },
                  { icon: "🏷️", label: "Category", value: job.category || "General" },
                  { icon: "👁️", label: "Views", value: job.views + " views" },
                ].map(item => (
                  <div key={item.label} className="flex items-center gap-3">
                    <span className="text-lg w-7 flex-shrink-0">{item.icon}</span>
                    <div>
                      <p className="text-xs" style={{ color: "#A0AEC0" }}>{item.label}</p>
                      <p className="text-sm font-semibold capitalize" style={{ color: "#1C2B20" }}>{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Company Card */}
            <div className="rounded-2xl p-6"
              style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
              <h3 className="font-bold mb-4" style={{ color: "#1C2B20" }}>About the Company</h3>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-white"
                  style={{ backgroundColor: "#2D6A4F" }}>
                  {job.company_name?.[0]}
                </div>
                <div>
                  <p className="font-bold text-sm" style={{ color: "#1C2B20" }}>{job.company_name}</p>
                  <p className="text-xs" style={{ color: "#718096" }}>{job.company_industry}</p>
                </div>
              </div>
              {job.company_description && (
                <p className="text-sm leading-relaxed mb-4" style={{ color: "#4A5568" }}>
                  {job.company_description.slice(0, 150)}...
                </p>
              )}
              <div className="flex flex-col gap-2 text-xs" style={{ color: "#718096" }}>
                {job.company_location && <span>📍 {job.company_location}</span>}
                {job.company_size && <span>👥 {job.company_size}</span>}
                {job.founded_year && <span>🏗️ Founded {job.founded_year}</span>}
              </div>
              <Link to={`/companies/${job.company_slug}`}
                className="mt-4 block text-center py-2.5 rounded-xl text-sm font-semibold transition hover:opacity-90"
                style={{ backgroundColor: "#F4F7F4", color: "#1A3C34", textDecoration: "none" }}>
                View Company Profile →
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}