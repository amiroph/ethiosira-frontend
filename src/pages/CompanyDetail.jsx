import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import API from "../utils/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const TYPE_COLORS = {
  "full-time":  { bg: "#F0FFF4", color: "#276749" },
  "part-time":  { bg: "#EBF8FF", color: "#2C5282" },
  "contract":   { bg: "#FFF8E1", color: "#B7791F" },
  "internship": { bg: "#FAF5FF", color: "#553C9A" },
  "remote":     { bg: "#E6FFFA", color: "#2C7A7B" },
};

export default function CompanyDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCompany();
  }, [slug]);

  const fetchCompany = async () => {
    setLoading(true);
    try {
      const res = await API.get(`/companies/${slug}`);
      setCompany(res.data);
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
        <p style={{ color: "#718096" }}>Loading company...</p>
      </div>
    </div>
  );

  if (!company) return (
    <div style={{ backgroundColor: "#F4F7F4", minHeight: "100vh" }}>
      <Navbar />
      <div className="flex items-center justify-center py-20">
        <p style={{ color: "#718096" }}>Company not found.</p>
      </div>
    </div>
  );

  return (
    <div style={{ backgroundColor: "#F4F7F4", minHeight: "100vh" }}>
      <Navbar />

      {/* Company Header */}
      <section style={{ background: "linear-gradient(135deg, #1A3C34 0%, #2D6A4F 100%)" }}
        className="py-14 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8">
          <div className="w-24 h-24 rounded-2xl flex items-center justify-center font-bold text-white text-4xl flex-shrink-0"
            style={{ backgroundColor: "rgba(255,255,255,0.15)" }}>
            {company.logo ? (
              <img src={company.logo} alt={company.name} className="w-full h-full object-cover rounded-2xl" />
            ) : company.name?.[0]}
          </div>
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-bold text-white mb-2">{company.name}</h1>
            <p className="text-lg mb-3" style={{ color: "rgba(255,255,255,0.75)" }}>{company.industry}</p>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              {company.location && (
                <span className="text-sm px-3 py-1 rounded-full"
                  style={{ backgroundColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.8)" }}>
                  📍 {company.location}
                </span>
              )}
              {company.founded_year && (
                <span className="text-sm px-3 py-1 rounded-full"
                  style={{ backgroundColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.8)" }}>
                  🏗️ Founded {company.founded_year}
                </span>
              )}
              {company.company_size && (
                <span className="text-sm px-3 py-1 rounded-full"
                  style={{ backgroundColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.8)" }}>
                  👥 {company.company_size}
                </span>
              )}
            </div>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold" style={{ color: "#C9A84C" }}>{company.jobs?.length || 0}</p>
            <p className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>Open Positions</p>
            {company.website && (
              <a href={company.website} target="_blank" rel="noreferrer"
                className="mt-3 inline-block px-5 py-2 rounded-xl text-sm font-semibold transition hover:opacity-90"
                style={{ backgroundColor: "#C9A84C", color: "#1A3C34", textDecoration: "none" }}>
                Visit Website →
              </a>
            )}
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Jobs List */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold mb-5" style={{ color: "#1C2B20" }}>
              Open Positions ({company.jobs?.length || 0})
            </h2>
            {!company.jobs || company.jobs.length === 0 ? (
              <div className="rounded-2xl p-12 text-center"
                style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
                <p className="text-4xl mb-3">💼</p>
                <p className="font-semibold" style={{ color: "#1C2B20" }}>No open positions</p>
                <p className="text-sm mt-1" style={{ color: "#718096" }}>Check back later for new opportunities</p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {company.jobs.map(job => {
                  const typeStyle = TYPE_COLORS[job.type] || TYPE_COLORS["full-time"];
                  return (
                    <Link
                      key={job.id}
                      to={`/jobs/${job.slug}`}
                      className="rounded-2xl p-5 flex items-center justify-between transition hover:shadow-md"
                      style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0", textDecoration: "none", transition: "all 0.2s ease" }}
                    >
                      <div>
                        <h3 className="font-bold text-sm" style={{ color: "#1C2B20" }}>{job.title}</h3>
                        <div className="flex flex-wrap gap-2 mt-2">
                          <span className="text-xs px-2.5 py-1 rounded-full font-semibold capitalize"
                            style={{ backgroundColor: typeStyle.bg, color: typeStyle.color }}>
                            {job.type}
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
                        {job.deadline && (
                          <p className="text-xs mt-2 font-semibold" style={{ color: "#C53030" }}>
                            Deadline: {new Date(job.deadline).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                          </p>
                        )}
                      </div>
                      <span className="text-sm font-semibold flex-shrink-0 ml-4" style={{ color: "#C9A84C" }}>
                        Apply →
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Company Info */}
          <div className="flex flex-col gap-5">
            <div className="rounded-2xl p-6"
              style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
              <h3 className="font-bold mb-4" style={{ color: "#1C2B20" }}>About {company.name}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "#4A5568" }}>
                {company.description || "No description available."}
              </p>
            </div>

            <div className="rounded-2xl p-6"
              style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
              <h3 className="font-bold mb-4" style={{ color: "#1C2B20" }}>Company Details</h3>
              <div className="flex flex-col gap-3">
                {[
                  { icon: "🏢", label: "Industry", value: company.industry },
                  { icon: "📍", label: "Location", value: company.location },
                  { icon: "👥", label: "Company Size", value: company.company_size },
                  { icon: "🏗️", label: "Founded", value: company.founded_year },
                  { icon: "✉️", label: "Email", value: company.email },
                  { icon: "📞", label: "Phone", value: company.phone },
                ].filter(item => item.value).map(item => (
                  <div key={item.label} className="flex items-start gap-3">
                    <span className="text-lg w-6 flex-shrink-0">{item.icon}</span>
                    <div>
                      <p className="text-xs" style={{ color: "#A0AEC0" }}>{item.label}</p>
                      <p className="text-sm font-semibold" style={{ color: "#1C2B20" }}>{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
              {company.website && (
                <a href={company.website} target="_blank" rel="noreferrer"
                  className="mt-4 block text-center py-2.5 rounded-xl text-sm font-semibold transition hover:opacity-90"
                  style={{ backgroundColor: "#1A3C34", color: "#ffffff", textDecoration: "none" }}>
                  🌐 Visit Website
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}