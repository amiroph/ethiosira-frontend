import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../utils/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const JOB_CATEGORIES = [
  { icon: "💻", name: "Technology", color: "#EBF8FF", textColor: "#2C5282" },
  { icon: "🏦", name: "Banking & Finance", color: "#F0FFF4", textColor: "#276749" },
  { icon: "🏥", name: "Healthcare", color: "#FFF5F5", textColor: "#C53030" },
  { icon: "⚙️", name: "Engineering", color: "#FFFAF0", textColor: "#C05621" },
  { icon: "📢", name: "Marketing", color: "#FAF5FF", textColor: "#553C9A" },
  { icon: "📚", name: "Education", color: "#FFF8E1", textColor: "#B7791F" },
  { icon: "✈️", name: "Aviation", color: "#E6FFFA", textColor: "#2C7A7B" },
  { icon: "🏗️", name: "Construction", color: "#FED7D7", textColor: "#9B2C2C" },
];

function JobCard({ job }) {
  const navigate = useNavigate();
  const TYPE_COLORS = {
    "full-time":  { bg: "#F0FFF4", color: "#276749" },
    "part-time":  { bg: "#EBF8FF", color: "#2C5282" },
    "contract":   { bg: "#FFF8E1", color: "#B7791F" },
    "internship": { bg: "#FAF5FF", color: "#553C9A" },
    "remote":     { bg: "#E6FFFA", color: "#2C7A7B" },
  };
  const typeStyle = TYPE_COLORS[job.type] || TYPE_COLORS["full-time"];

  return (
    <div
      onClick={() => navigate(`/jobs/${job.slug}`)}
      className="rounded-2xl p-5 cursor-pointer transition hover:shadow-md hover:-translate-y-0.5"
      style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0", transition: "all 0.2s ease" }}
    >
      <div className="flex items-start gap-3 mb-3">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-white text-lg flex-shrink-0 overflow-hidden"
          style={{ backgroundColor: "#2D6A4F" }}
        >
          {job.company_logo ? (
            <img src={job.company_logo} alt={job.company_name} className="w-full h-full object-cover" />
          ) : job.company_name?.[0]}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-sm truncate" style={{ color: "#1C2B20" }}>{job.title}</h3>
          <p className="text-xs mt-0.5" style={{ color: "#718096" }}>{job.company_name}</p>
        </div>
        {job.is_featured && (
          <span className="text-xs px-2 py-0.5 rounded-full font-semibold flex-shrink-0"
            style={{ backgroundColor: "#FFF8E1", color: "#C9A84C" }}>
            ⭐ Featured
          </span>
        )}
      </div>
      <div className="flex flex-wrap gap-2 mb-3">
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
      <div className="flex items-center justify-between">
        <span className="text-xs" style={{ color: "#A0AEC0" }}>
          {new Date(job.posted_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
        </span>
        {job.deadline && (
          <span className="text-xs font-semibold" style={{ color: "#C53030" }}>
            Deadline: {new Date(job.deadline).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
          </span>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ totalJobs: 0, totalCompanies: 0, totalUsers: 0 });
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [featuredCompanies, setFeaturedCompanies] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    fetchData();
  }, []);

  // Auto-advance slides every 4 seconds
  useEffect(() => {
    if (featuredCompanies.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide(prev =>
        prev === featuredCompanies.length - 1 ? 0 : prev + 1
      );
    }, 4000);
    return () => clearInterval(timer);
  }, [featuredCompanies]);

  const fetchData = async () => {
    try {
      const [statsRes, jobsRes, companiesRes] = await Promise.all([
        API.get("/stats"),
        API.get("/featured-jobs"),
        API.get("/featured-companies"),
      ]);
      setStats(statsRes.data);
      setFeaturedJobs(jobsRes.data);
      setFeaturedCompanies(companiesRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/jobs${search ? `?search=${search}` : ""}`);
  };

  return (
    <div style={{ backgroundColor: "#F4F7F4" }}>
      <Navbar />

      {/* ── HERO ──────────────────────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1A3C34 0%, #2D6A4F 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-6 py-24 text-center relative z-10">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
            style={{ backgroundColor: "rgba(201,168,76,0.15)", color: "#C9A84C", border: "1px solid rgba(201,168,76,0.3)" }}
          >
            🇪🇹 Ethiopia's Premier Job Portal
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Find Your Dream<br />
            <span style={{ color: "#C9A84C" }}>Career in Ethiopia</span>
          </h1>
          <p className="text-lg mb-10 max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,0.75)" }}>
            Discover thousands of job opportunities from top Ethiopian companies. Your next career move starts here.
          </p>

          {/* Search */}
          <form onSubmit={handleSearch}
            className="flex flex-col md:flex-row gap-3 max-w-2xl mx-auto mb-10">
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search jobs, companies, or keywords..."
              className="flex-1 px-6 py-4 rounded-2xl text-base outline-none"
              style={{ backgroundColor: "rgba(255,255,255,0.95)", color: "#1C2B20" }}
            />
            <button type="submit"
              className="px-8 py-4 rounded-2xl font-bold text-base transition hover:opacity-90"
              style={{ backgroundColor: "#C9A84C", color: "#1A3C34" }}>
              Search Jobs
            </button>
          </form>

          {/* Popular searches */}
          <div className="flex flex-wrap justify-center gap-2">
            <span className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>Popular:</span>
            {["Software Engineer", "Bank Officer", "Accountant", "Nurse", "Teacher"].map(term => (
              <button key={term}
                onClick={() => navigate(`/jobs?search=${term}`)}
                className="text-sm px-3 py-1 rounded-full transition hover:opacity-80"
                style={{ backgroundColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.8)" }}>
                {term}
              </button>
            ))}
          </div>
        </div>
        <div className="absolute top-10 right-10 w-64 h-64 rounded-full opacity-5"
          style={{ backgroundColor: "#C9A84C" }} />
        <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-5"
          style={{ backgroundColor: "#ffffff" }} />
      </section>

      {/* ── STATS ─────────────────────────────────── */}
      <section style={{ backgroundColor: "#1C2B20" }} className="py-10">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-3 gap-6 text-center">
          {[
            { value: stats.totalJobs + "+", label: "Active Jobs" },
            { value: stats.totalCompanies + "+", label: "Companies" },
            { value: stats.totalUsers + "+", label: "Job Seekers" },
          ].map(s => (
            <div key={s.label}>
              <p className="text-3xl font-bold" style={{ color: "#C9A84C" }}>
                {loading ? "—" : s.value}
              </p>
              <p className="text-sm mt-1" style={{ color: "rgba(255,255,255,0.6)" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── COMPANY SLIDESHOW ─────────────────────── */}
      {!loading && featuredCompanies.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 pt-16 pb-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold" style={{ color: "#1C2B20" }}>
              Companies Hiring Now
            </h2>
            <p className="mt-2" style={{ color: "#718096" }}>
              Ethiopia's top employers looking for talent like you
            </p>
          </div>

          {/* Slideshow */}
          <div className="relative overflow-hidden rounded-3xl shadow-xl" style={{ height: "420px" }}>

            {featuredCompanies.map((company, index) => (
              <div
                key={company.id}
                className="absolute inset-0"
                style={{
                  opacity: index === currentSlide ? 1 : 0,
                  transform: index === currentSlide ? "scale(1)" : "scale(1.02)",
                  transition: "opacity 0.8s ease, transform 0.8s ease",
                  zIndex: index === currentSlide ? 1 : 0,
                }}
              >
                {/* Background */}
                {company.logo ? (
                  <img
                    src={company.logo}
                    alt={company.name}
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ filter: "brightness(0.35)" }}
                  />
                ) : (
                  <div
                    className="absolute inset-0"
                    style={{
                      background: [
                        "linear-gradient(135deg, #1A3C34 0%, #2D6A4F 100%)",
                        "linear-gradient(135deg, #1C2B20 0%, #1A3C34 100%)",
                        "linear-gradient(135deg, #2D6A4F 0%, #C9A84C 100%)",
                        "linear-gradient(135deg, #1A3C34 0%, #1C2B20 100%)",
                        "linear-gradient(135deg, #0f2419 0%, #2D6A4F 100%)",
                        "linear-gradient(135deg, #2D6A4F 0%, #1C2B20 100%)",
                      ][index % 6],
                    }}
                  />
                )}

                {/* Overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.1) 100%)",
                    zIndex: 1,
                  }}
                />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-10" style={{ zIndex: 2 }}>
                  <div className="flex items-end justify-between gap-6">
                    <div>
                      <div className="flex items-center gap-4 mb-4">
                        <div
                          className="w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-white text-2xl overflow-hidden shadow-lg flex-shrink-0"
                          style={{ backgroundColor: "rgba(201,168,76,0.9)", color: "#1A3C34" }}
                        >
                          {company.logo ? (
                            <img src={company.logo} alt={company.name} className="w-full h-full object-cover" />
                          ) : company.name?.[0]}
                        </div>
                        <div>
                          <h3 className="text-3xl font-bold text-white leading-tight">{company.name}</h3>
                          <p className="text-sm mt-1" style={{ color: "rgba(201,168,76,0.9)" }}>
                            {company.industry} · {company.location || "Ethiopia"}
                          </p>
                        </div>
                      </div>
                      <p className="text-sm leading-relaxed max-w-xl mb-5"
                        style={{ color: "rgba(255,255,255,0.75)" }}>
                        {company.description
                          ? company.description.slice(0, 120) + "..."
                          : "One of Ethiopia's leading employers with exciting career opportunities."}
                      </p>
                      <div className="flex gap-3 flex-wrap">
                        <Link to={`/companies/${company.slug}`}
                          className="px-5 py-2.5 rounded-xl font-bold text-sm transition hover:opacity-90"
                          style={{ backgroundColor: "#C9A84C", color: "#1A3C34", textDecoration: "none" }}>
                          View Company →
                        </Link>
                        <Link to={`/jobs?company=${company.id}`}
                          className="px-5 py-2.5 rounded-xl font-bold text-sm transition hover:opacity-80"
                          style={{
                            backgroundColor: "rgba(255,255,255,0.15)",
                            color: "#ffffff",
                            textDecoration: "none",
                            border: "1px solid rgba(255,255,255,0.3)",
                          }}>
                          {company.total_jobs} Open Job{company.total_jobs !== 1 ? "s" : ""}
                        </Link>
                      </div>
                    </div>

                    {/* Slide number */}
                    <div className="hidden md:flex flex-col items-center gap-1 flex-shrink-0">
                      <span className="text-4xl font-bold" style={{ color: "#C9A84C" }}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
                        / {String(featuredCompanies.length).padStart(2, "0")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Dot indicators */}
            <div className="absolute bottom-4 left-1/2 flex gap-2"
              style={{ transform: "translateX(-50%)", zIndex: 10 }}>
              {featuredCompanies.map((_, i) => (
                <button key={i} onClick={() => setCurrentSlide(i)}
                  className="rounded-full transition-all"
                  style={{
                    width: i === currentSlide ? "28px" : "8px",
                    height: "8px",
                    backgroundColor: i === currentSlide ? "#C9A84C" : "rgba(255,255,255,0.4)",
                    transition: "all 0.3s ease",
                  }} />
              ))}
            </div>

            {/* Arrows */}
            <button
              onClick={() => setCurrentSlide(prev => prev === 0 ? featuredCompanies.length - 1 : prev - 1)}
              className="absolute left-4 top-1/2 w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold transition hover:opacity-100"
              style={{
                transform: "translateY(-50%)",
                backgroundColor: "rgba(255,255,255,0.15)",
                color: "#ffffff",
                zIndex: 10,
                opacity: 0.7,
                border: "1px solid rgba(255,255,255,0.2)",
              }}>
              ‹
            </button>
            <button
              onClick={() => setCurrentSlide(prev => prev === featuredCompanies.length - 1 ? 0 : prev + 1)}
              className="absolute right-4 top-1/2 w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold transition hover:opacity-100"
              style={{
                transform: "translateY(-50%)",
                backgroundColor: "rgba(255,255,255,0.15)",
                color: "#ffffff",
                zIndex: 10,
                opacity: 0.7,
                border: "1px solid rgba(255,255,255,0.2)",
              }}>
              ›
            </button>

            {/* Progress bar */}
            <div className="absolute top-0 left-0 h-1 w-full rounded-full"
              style={{ zIndex: 10, backgroundColor: "#C9A84C", animation: "progressBar 4s linear infinite" }} />
          </div>

          {/* Thumbnail strip */}
          <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
            {featuredCompanies.map((company, i) => (
              <button key={company.id} onClick={() => setCurrentSlide(i)}
                className="flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl transition"
                style={{
                  backgroundColor: i === currentSlide ? "#1A3C34" : "#ffffff",
                  border: `1px solid ${i === currentSlide ? "#1A3C34" : "#e2e8f0"}`,
                  transition: "all 0.3s ease",
                }}>
                <div className="w-6 h-6 rounded-lg flex items-center justify-center font-bold text-white text-xs overflow-hidden flex-shrink-0"
                  style={{ backgroundColor: "#2D6A4F" }}>
                  {company.logo ? (
                    <img src={company.logo} alt={company.name} className="w-full h-full object-cover" />
                  ) : company.name?.[0]}
                </div>
                <span className="text-xs font-semibold whitespace-nowrap"
                  style={{ color: i === currentSlide ? "#ffffff" : "#4A5568" }}>
                  {company.name}
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* ── JOB CATEGORIES ─────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold" style={{ color: "#1C2B20" }}>Browse by Category</h2>
          <p className="mt-2" style={{ color: "#718096" }}>Find jobs in your field of expertise</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {JOB_CATEGORIES.map(cat => (
            <button key={cat.name}
              onClick={() => navigate(`/jobs?category=${cat.name}`)}
              className="flex flex-col items-center p-5 rounded-2xl transition hover:shadow-md hover:-translate-y-1"
              style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0", transition: "all 0.2s ease" }}>
              <span className="text-3xl mb-3">{cat.icon}</span>
              <p className="font-semibold text-sm text-center" style={{ color: "#1C2B20" }}>{cat.name}</p>
            </button>
          ))}
        </div>
      </section>

      {/* ── FEATURED JOBS ──────────────────────────── */}
      <section style={{ backgroundColor: "#ffffff" }} className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold" style={{ color: "#1C2B20" }}>Featured Jobs</h2>
              <p className="mt-1" style={{ color: "#718096" }}>Hand-picked opportunities for you</p>
            </div>
            <Link to="/jobs"
              className="px-5 py-2.5 rounded-xl font-semibold text-sm transition hover:opacity-90"
              style={{ backgroundColor: "#1A3C34", color: "#ffffff", textDecoration: "none" }}>
              View All Jobs →
            </Link>
          </div>
          {loading ? (
            <div className="text-center py-10" style={{ color: "#718096" }}>Loading jobs...</div>
          ) : featuredJobs.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-4xl mb-3">💼</p>
              <p style={{ color: "#718096" }}>No jobs posted yet. Check back soon!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {featuredJobs.map(job => <JobCard key={job.id} job={job} />)}
            </div>
          )}
        </div>
      </section>

      {/* ── TOP COMPANIES ──────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold" style={{ color: "#1C2B20" }}>Top Companies Hiring</h2>
            <p className="mt-1" style={{ color: "#718096" }}>Work with Ethiopia's leading organizations</p>
          </div>
          <Link to="/companies"
            className="px-5 py-2.5 rounded-xl font-semibold text-sm transition hover:opacity-90"
            style={{ backgroundColor: "#1A3C34", color: "#ffffff", textDecoration: "none" }}>
            All Companies →
          </Link>
        </div>
        {loading ? (
          <div className="text-center py-10" style={{ color: "#718096" }}>Loading companies...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredCompanies.map(company => (
              <Link key={company.id} to={`/companies/${company.slug}`}
                className="flex items-center gap-4 p-5 rounded-2xl transition hover:shadow-md"
                style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0", textDecoration: "none", transition: "all 0.2s ease" }}>
                <div className="w-14 h-14 rounded-xl flex items-center justify-center font-bold text-white text-xl flex-shrink-0 overflow-hidden"
                  style={{ backgroundColor: "#2D6A4F" }}>
                  {company.logo ? (
                    <img src={company.logo} alt={company.name} className="w-full h-full object-cover" />
                  ) : company.name?.[0]}
                </div>
                <div>
                  <p className="font-bold text-sm" style={{ color: "#1C2B20" }}>{company.name}</p>
                  <p className="text-xs mt-0.5" style={{ color: "#718096" }}>{company.industry}</p>
                  <p className="text-xs mt-1 font-semibold" style={{ color: "#2D6A4F" }}>
                    {company.total_jobs} open position{company.total_jobs !== 1 ? "s" : ""}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* ── CTA ────────────────────────────────────── */}
      <section
        className="py-20 text-center"
        style={{ background: "linear-gradient(135deg, #1A3C34 0%, #2D6A4F 100%)" }}
      >
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Start Your Career Journey?
          </h2>
          <p className="text-lg mb-8" style={{ color: "rgba(255,255,255,0.75)" }}>
            Join thousands of professionals who found their dream jobs through EthioSira.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/register"
              className="px-8 py-4 rounded-2xl font-bold text-lg transition hover:opacity-90"
              style={{ backgroundColor: "#C9A84C", color: "#1A3C34", textDecoration: "none" }}>
              Create Free Account
            </Link>
            <Link to="/jobs"
              className="px-8 py-4 rounded-2xl font-bold text-lg transition hover:opacity-80"
              style={{ border: "2px solid rgba(255,255,255,0.4)", color: "#ffffff", textDecoration: "none" }}>
              Browse Jobs
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}