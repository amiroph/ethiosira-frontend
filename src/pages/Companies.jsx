import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../utils/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Pagination from "../components/Pagination";

const INDUSTRIES = [
  "All", "Technology", "Banking & Finance", "Healthcare",
  "Engineering", "Aviation", "Telecommunications", "Education",
  "Construction", "Marketing", "Manufacturing",
];

export default function Companies() {
  const [companies, setCompanies] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [industry, setIndustry] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetchCompanies(1);
  }, [industry]);

  const fetchCompanies = async (page = 1) => {
    setLoading(true);
    try {
      const params = { page };
      if (industry && industry !== "All") params.industry = industry;
      if (search) params.search = search;
      const res = await API.get("/companies", { params });
      setCompanies(res.data.data);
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

  const handleSearch = (e) => {
    e.preventDefault();
    fetchCompanies(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    fetchCompanies(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div style={{ backgroundColor: "#F4F7F4", minHeight: "100vh" }}>
      <Navbar />

      {/* Header */}
      <section
        style={{ background: "linear-gradient(135deg, #1A3C34 0%, #2D6A4F 100%)" }}
        className="py-14 px-6"
      >
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-white mb-3">Top Ethiopian Companies</h1>
          <p className="mb-8" style={{ color: "rgba(255,255,255,0.7)" }}>
            {pagination.total} companies hiring right now
          </p>
          <form onSubmit={handleSearch} className="flex gap-3 max-w-xl mx-auto">
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search companies..."
              className="flex-1 px-5 py-3.5 rounded-xl text-sm outline-none"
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

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Industry Filter */}
        <div className="flex gap-2 flex-wrap mb-8">
          {INDUSTRIES.map(ind => (
            <button key={ind}
              onClick={() => setIndustry(ind === "All" ? "" : ind)}
              className="px-4 py-2 rounded-xl text-sm font-semibold transition"
              style={{
                backgroundColor: (industry === ind || (ind === "All" && !industry)) ? "#1A3C34" : "#ffffff",
                color: (industry === ind || (ind === "All" && !industry)) ? "#ffffff" : "#4A5568",
                border: "1px solid #e2e8f0",
              }}>
              {ind}
            </button>
          ))}
        </div>

        <p className="text-sm mb-6" style={{ color: "#718096" }}>
          Showing <strong>{companies.length}</strong> of <strong>{pagination.total}</strong> companies
          {industry && ` in ${industry}`}
        </p>

        {loading ? (
          <div className="text-center py-20" style={{ color: "#718096" }}>Loading companies...</div>
        ) : companies.length === 0 ? (
          <div className="rounded-2xl p-16 text-center"
            style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
            <p className="text-5xl mb-4">🏢</p>
            <p className="font-bold text-lg" style={{ color: "#1C2B20" }}>No companies found</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {companies.map(company => (
                <Link
                  key={company.id}
                  to={`/companies/${company.slug}`}
                  className="rounded-2xl p-6 flex flex-col transition hover:shadow-md hover:-translate-y-0.5"
                  style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0", textDecoration: "none", transition: "all 0.2s ease" }}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center font-bold text-white text-xl flex-shrink-0 overflow-hidden"
                      style={{ backgroundColor: "#2D6A4F" }}
                    >
                      {company.logo ? (
                        <img src={company.logo} alt={company.name} className="w-full h-full object-cover" />
                      ) : company.name?.[0]}
                    </div>
                    <div>
                      <h3 className="font-bold text-base" style={{ color: "#1C2B20" }}>{company.name}</h3>
                      <p className="text-sm mt-0.5" style={{ color: "#2D6A4F" }}>{company.industry}</p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: "#718096" }}>
                    {company.description
                      ? company.description.slice(0, 100) + "..."
                      : "No description available."}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {company.location && (
                      <span className="text-xs px-2.5 py-1 rounded-full"
                        style={{ backgroundColor: "#F4F7F4", color: "#4A5568" }}>
                        📍 {company.location}
                      </span>
                    )}
                    {company.company_size && (
                      <span className="text-xs px-2.5 py-1 rounded-full"
                        style={{ backgroundColor: "#F4F7F4", color: "#4A5568" }}>
                        👥 {company.company_size}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-4"
                    style={{ borderTop: "1px solid #e2e8f0" }}>
                    <span className="text-sm font-bold" style={{ color: "#2D6A4F" }}>
                      {company.total_jobs} open job{company.total_jobs !== 1 ? "s" : ""}
                    </span>
                    <span className="text-sm font-semibold" style={{ color: "#C9A84C" }}>
                      View Jobs →
                    </span>
                  </div>
                </Link>
              ))}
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