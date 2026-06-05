import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../utils/api";
import AdminLayout from "../../components/AdminLayout";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({});
  const [recentJobs, setRecentJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, jobsRes] = await Promise.all([
        API.get("/admin/stats"),
        API.get("/admin/jobs"),
      ]);
      setStats(statsRes.data);
      setRecentJobs(jobsRes.data.slice(0, 5));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const STAT_CARDS = [
    { label: "Total Jobs", value: stats.totalJobs, icon: "💼", color: "#2D6A4F", bg: "#F0FFF4", path: "/admin/jobs" },
    { label: "Active Jobs", value: stats.activeJobs, icon: "✅", color: "#276749", bg: "#F0FFF4", path: "/admin/jobs" },
    { label: "Companies", value: stats.totalCompanies, icon: "🏢", color: "#1A3C34", bg: "#EBF4FF", path: "/admin/companies" },
    { label: "Users", value: stats.totalUsers, icon: "👥", color: "#2C5282", bg: "#EBF8FF", path: "/admin/users" },
    { label: "Blog Posts", value: stats.totalBlogs, icon: "📝", color: "#B7791F", bg: "#FFF8E1", path: "/admin/blog" },
    { label: "Unread Messages", value: stats.unreadContacts, icon: "✉️", color: "#C53030", bg: "#FFF5F5", path: "/admin/contacts" },
  ];

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: "#1C2B20" }}>Dashboard</h1>
        <p className="text-sm mt-1" style={{ color: "#718096" }}>
          Welcome back! Here's your EthioSira overview.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mb-8">
        {STAT_CARDS.map(card => (
          <div key={card.label}
            onClick={() => navigate(card.path)}
            className="rounded-2xl p-5 cursor-pointer transition hover:shadow-md"
            style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
            <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-3"
              style={{ backgroundColor: card.bg }}>
              {card.icon}
            </div>
            <p className="text-2xl font-bold" style={{ color: card.color }}>
              {loading ? "—" : card.value ?? 0}
            </p>
            <p className="text-sm mt-1" style={{ color: "#718096" }}>{card.label}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {[
          { label: "Add New Company", icon: "🏢", path: "/admin/companies", color: "#1A3C34" },
          { label: "Post New Job", icon: "💼", path: "/admin/jobs", color: "#2D6A4F" },
          { label: "Write Blog Post", icon: "📝", path: "/admin/blog", color: "#C9A84C" },
        ].map(action => (
          <button key={action.label}
            onClick={() => navigate(action.path)}
            className="flex items-center gap-4 p-5 rounded-2xl text-left transition hover:shadow-md"
            style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
            <div className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
              style={{ backgroundColor: action.color + "15" }}>
              {action.icon}
            </div>
            <div>
              <p className="font-semibold text-sm" style={{ color: "#1C2B20" }}>{action.label}</p>
              <p className="text-xs mt-0.5" style={{ color: "#718096" }}>Click to manage →</p>
            </div>
          </button>
        ))}
      </div>

      {/* Recent Jobs */}
      <div className="rounded-2xl" style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
        <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: "#e2e8f0" }}>
          <h2 className="font-bold" style={{ color: "#1C2B20" }}>Recent Jobs</h2>
          <button onClick={() => navigate("/admin/jobs")}
            className="text-sm font-semibold" style={{ color: "#2D6A4F" }}>
            View all →
          </button>
        </div>
        {loading ? (
          <div className="p-8 text-center" style={{ color: "#718096" }}>Loading...</div>
        ) : recentJobs.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-4xl mb-3">💼</p>
            <p className="font-semibold" style={{ color: "#1C2B20" }}>No jobs posted yet</p>
            <button onClick={() => navigate("/admin/jobs")}
              className="mt-3 px-4 py-2 rounded-xl text-white text-sm font-semibold"
              style={{ backgroundColor: "#1A3C34" }}>
              Post First Job
            </button>
          </div>
        ) : (
          <div className="divide-y" style={{ borderColor: "#e2e8f0" }}>
            {recentJobs.map(job => (
              <div key={job.id} className="px-6 py-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-sm" style={{ color: "#1C2B20" }}>{job.title}</p>
                  <p className="text-xs mt-0.5" style={{ color: "#718096" }}>
                    {job.company_name} · {job.type} · {job.location || "Ethiopia"}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs px-2.5 py-1 rounded-full font-semibold"
                    style={{
                      backgroundColor: job.is_active ? "#F0FFF4" : "#FFF5F5",
                      color: job.is_active ? "#276749" : "#C53030",
                    }}>
                    {job.is_active ? "Active" : "Inactive"}
                  </span>
                  {job.is_featured && (
                    <span className="text-xs px-2.5 py-1 rounded-full font-semibold"
                      style={{ backgroundColor: "#FFF8E1", color: "#C9A84C" }}>
                      ⭐ Featured
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}