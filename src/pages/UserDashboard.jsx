import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../utils/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";

const TYPE_COLORS = {
  "full-time":  { bg: "#F0FFF4", color: "#276749" },
  "part-time":  { bg: "#EBF8FF", color: "#2C5282" },
  "contract":   { bg: "#FFF8E1", color: "#B7791F" },
  "internship": { bg: "#FAF5FF", color: "#553C9A" },
  "remote":     { bg: "#E6FFFA", color: "#2C7A7B" },
};

export default function UserDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSavedJobs();
  }, []);

  const fetchSavedJobs = async () => {
    setLoading(true);
    try {
      const res = await API.get("/user/saved-jobs");
      setSavedJobs(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUnsave = async (jobId) => {
    try {
      await API.delete(`/user/saved-jobs/${jobId}`);
      setSavedJobs(prev => prev.filter(j => j.job_id !== jobId));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ backgroundColor: "#F4F7F4", minHeight: "100vh" }}>
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-10">

        {/* Welcome */}
        <div
          className="rounded-2xl p-8 mb-8 flex flex-col md:flex-row items-center gap-6"
          style={{ background: "linear-gradient(135deg, #1A3C34 0%, #2D6A4F 100%)" }}
        >
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-bold text-white flex-shrink-0"
            style={{ backgroundColor: "rgba(255,255,255,0.15)" }}
          >
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-2xl font-bold text-white">Welcome, {user?.name?.split(" ")[0]}! 👋</h1>
            <p style={{ color: "rgba(255,255,255,0.7)" }}>{user?.email}</p>
          </div>
          <div className="flex gap-3">
            <Link to="/profile"
              className="px-5 py-2.5 rounded-xl font-semibold text-sm transition hover:opacity-90"
              style={{ backgroundColor: "#C9A84C", color: "#1A3C34", textDecoration: "none" }}>
              Edit Profile
            </Link>
            <Link to="/jobs"
              className="px-5 py-2.5 rounded-xl font-semibold text-sm transition hover:opacity-80"
              style={{ border: "1px solid rgba(255,255,255,0.3)", color: "#ffffff", textDecoration: "none" }}>
              Browse Jobs
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {[
            { label: "Saved Jobs", value: savedJobs.length, icon: "🔖", color: "#2D6A4F", bg: "#F0FFF4" },
            { label: "Active Jobs", value: savedJobs.filter(j => j.is_active).length, icon: "✅", color: "#276749", bg: "#F0FFF4" },
            { label: "Expiring Soon", value: savedJobs.filter(j => j.deadline && new Date(j.deadline) < new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)).length, icon: "⏰", color: "#B7791F", bg: "#FFF8E1" },
          ].map(s => (
            <div key={s.label} className="rounded-2xl p-5"
              style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-3"
                style={{ backgroundColor: s.bg }}>
                {s.icon}
              </div>
              <p className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</p>
              <p className="text-sm mt-1" style={{ color: "#718096" }}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Saved Jobs */}
        <div className="rounded-2xl overflow-hidden"
          style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
          <div className="flex items-center justify-between px-6 py-4 border-b"
            style={{ borderColor: "#e2e8f0" }}>
            <h2 className="font-bold text-base" style={{ color: "#1C2B20" }}>
              Saved Jobs ({savedJobs.length})
            </h2>
            <Link to="/jobs"
              className="text-sm font-semibold"
              style={{ color: "#2D6A4F", textDecoration: "none" }}>
              Browse more →
            </Link>
          </div>

          {loading ? (
            <div className="p-10 text-center" style={{ color: "#718096" }}>Loading...</div>
          ) : savedJobs.length === 0 ? (
            <div className="p-16 text-center">
              <p className="text-5xl mb-4">🔖</p>
              <p className="font-bold text-lg mb-2" style={{ color: "#1C2B20" }}>No saved jobs yet</p>
              <p className="text-sm mb-5" style={{ color: "#718096" }}>
                Browse jobs and click the bookmark icon to save them here
              </p>
              <Link to="/jobs"
                className="inline-block px-5 py-2.5 rounded-xl text-white font-semibold text-sm"
                style={{ backgroundColor: "#1A3C34", textDecoration: "none" }}>
                Browse Jobs
              </Link>
            </div>
          ) : (
            <div className="divide-y" style={{ borderColor: "#e2e8f0" }}>
              {savedJobs.map(job => {
                const typeStyle = TYPE_COLORS[job.type] || TYPE_COLORS["full-time"];
                const isExpiringSoon = job.deadline &&
                  new Date(job.deadline) < new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
                return (
                  <div key={job.id} className="px-6 py-5 flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-white flex-shrink-0"
                      style={{ backgroundColor: "#2D6A4F" }}
                    >
                      {job.company_logo ? (
                        <img src={job.company_logo} alt={job.company_name} className="w-full h-full object-cover rounded-xl" />
                      ) : job.company_name?.[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link to={`/jobs/${job.slug}`}
                        className="font-bold text-sm hover:underline"
                        style={{ color: "#1C2B20", textDecoration: "none" }}>
                        {job.title}
                      </Link>
                      <p className="text-xs mt-0.5" style={{ color: "#718096" }}>{job.company_name}</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="text-xs px-2 py-0.5 rounded-full font-semibold capitalize"
                          style={{ backgroundColor: typeStyle.bg, color: typeStyle.color }}>
                          {job.type}
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded-full"
                          style={{ backgroundColor: "#F4F7F4", color: "#4A5568" }}>
                          📍 {job.location || "Ethiopia"}
                        </span>
                        {isExpiringSoon && (
                          <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
                            style={{ backgroundColor: "#FFF5F5", color: "#C53030" }}>
                            ⏰ Expires soon
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Link to={`/jobs/${job.slug}`}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold transition hover:opacity-90"
                        style={{ backgroundColor: "#C9A84C", color: "#1A3C34", textDecoration: "none" }}>
                        View
                      </Link>
                      <button
                        onClick={() => handleUnsave(job.job_id)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold transition hover:opacity-80"
                        style={{ backgroundColor: "#FFF5F5", color: "#C53030", border: "1px solid #FED7D7" }}>
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}