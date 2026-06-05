import { useEffect, useState } from "react";
import API from "../../utils/api";
import AdminLayout from "../../components/AdminLayout";

export default function AdminJobs() {
  const [jobs, setJobs] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [jobsRes, companiesRes] = await Promise.all([
        API.get("/admin/jobs"),
        API.get("/admin/companies"),
      ]);
      setJobs(jobsRes.data);
      setCompanies(companiesRes.data.filter(c => c.is_active));
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleDelete = async () => {
    try {
      await API.delete(`/admin/jobs/${deleteId}`);
      setJobs(prev => prev.filter(j => j.id !== deleteId));
      setDeleteId(null);
    } catch (err) { alert("Failed to delete"); }
  };

  const handleToggle = async (job) => {
    try {
      await API.put(`/admin/jobs/${job.id}`, { ...job, is_active: !job.is_active });
      setJobs(prev => prev.map(j => j.id === job.id ? { ...j, is_active: !j.is_active } : j));
    } catch (err) { alert("Failed to update"); }
  };

  const filtered = jobs.filter(j => {
    const matchSearch = !search ||
      j.title?.toLowerCase().includes(search.toLowerCase()) ||
      j.company_name?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = !filterStatus ||
      (filterStatus === "active" && j.is_active) ||
      (filterStatus === "inactive" && !j.is_active) ||
      (filterStatus === "featured" && j.is_featured);
    return matchSearch && matchStatus;
  });

  const TYPE_COLORS = {
    "full-time":  { bg: "#F0FFF4", color: "#276749" },
    "part-time":  { bg: "#EBF8FF", color: "#2C5282" },
    "contract":   { bg: "#FFF8E1", color: "#B7791F" },
    "internship": { bg: "#FAF5FF", color: "#553C9A" },
    "remote":     { bg: "#E6FFFA", color: "#2C7A7B" },
  };

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "#1C2B20" }}>Jobs</h1>
          <p className="text-sm mt-1" style={{ color: "#718096" }}>{jobs.length} total jobs</p>
        </div>
        <button onClick={() => { setEditData(null); setShowModal(true); }}
          className="px-5 py-2.5 rounded-xl text-white font-semibold text-sm transition hover:opacity-90"
          style={{ backgroundColor: "#1A3C34" }}>
          ➕ Post New Job
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-wrap mb-5">
        <input type="text" value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search jobs or companies..."
          className="px-4 py-2.5 rounded-xl text-sm outline-none flex-1 min-w-48"
          style={{ border: "1px solid #e2e8f0", backgroundColor: "#ffffff", color: "#1C2B20" }}
          onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
          onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
        {["", "active", "inactive", "featured"].map(s => (
          <button key={s}
            onClick={() => setFilterStatus(s)}
            className="px-4 py-2.5 rounded-xl text-sm font-semibold transition capitalize"
            style={{
              backgroundColor: filterStatus === s ? "#1A3C34" : "#ffffff",
              color: filterStatus === s ? "#ffffff" : "#718096",
              border: "1px solid #e2e8f0",
            }}>
            {s === "" ? `All (${jobs.length})` : s}
          </button>
        ))}
      </div>

      {/* Jobs Table */}
      <div className="rounded-2xl overflow-hidden"
        style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
        <table className="w-full">
          <thead>
            <tr style={{ backgroundColor: "#F4F7F4", borderBottom: "1px solid #e2e8f0" }}>
              {["Job", "Company", "Type", "Location", "Status", "Actions"].map(h => (
                <th key={h} className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide"
                  style={{ color: "#718096" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="6" className="px-5 py-12 text-center" style={{ color: "#718096" }}>Loading...</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan="6" className="px-5 py-12 text-center">
                <p className="text-3xl mb-2">💼</p>
                <p style={{ color: "#718096" }}>No jobs found</p>
              </td></tr>
            ) : filtered.map((job, i) => {
              const typeStyle = TYPE_COLORS[job.type] || TYPE_COLORS["full-time"];
              return (
                <tr key={job.id}
                  style={{ borderBottom: i < filtered.length - 1 ? "1px solid #e2e8f0" : "none" }}
                  className="hover:bg-gray-50 transition">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div>
                        <p className="font-semibold text-sm" style={{ color: "#1C2B20" }}>{job.title}</p>
                        <div className="flex gap-1 mt-0.5">
                          {job.is_featured && (
                            <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold"
                              style={{ backgroundColor: "#FFF8E1", color: "#C9A84C" }}>⭐</span>
                          )}
                          <span className="text-xs" style={{ color: "#A0AEC0" }}>
                            {new Date(job.posted_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                          </span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm" style={{ color: "#4A5568" }}>{job.company_name}</td>
                  <td className="px-5 py-4">
                    <span className="text-xs px-2.5 py-1 rounded-full font-semibold capitalize"
                      style={{ backgroundColor: typeStyle.bg, color: typeStyle.color }}>
                      {job.type}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-sm" style={{ color: "#4A5568" }}>{job.location || "—"}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleToggle(job)}>
                      <div className="w-9 h-5 rounded-full relative transition-all"
                        style={{ backgroundColor: job.is_active ? "#2D6A4F" : "#CBD5E0" }}>
                        <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 shadow-sm transition-all"
                          style={{ left: job.is_active ? "20px" : "2px" }} />
                      </div>
                      <span className="text-xs font-semibold"
                        style={{ color: job.is_active ? "#276749" : "#C53030" }}>
                        {job.is_active ? "Active" : "Off"}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex gap-2">
                      <button onClick={() => { setEditData(job); setShowModal(true); }}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold transition hover:opacity-80"
                        style={{ backgroundColor: "#EBF4FF", color: "#1A3C34" }}>Edit</button>
                      <button onClick={() => setDeleteId(job.id)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold transition hover:opacity-80"
                        style={{ backgroundColor: "#FFF5F5", color: "#C53030", border: "1px solid #FED7D7" }}>Delete</button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {showModal && (
        <JobModal
          editData={editData}
          companies={companies}
          onClose={() => setShowModal(false)}
          onSuccess={() => { setShowModal(false); fetchData(); }}
        />
      )}

      {deleteId && (
        <div className="fixed inset-0 flex items-center justify-center z-50"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="rounded-2xl p-8 max-w-sm w-full mx-4" style={{ backgroundColor: "#ffffff" }}>
            <p className="text-4xl text-center mb-4">⚠️</p>
            <h3 className="text-lg font-bold text-center mb-2" style={{ color: "#1C2B20" }}>Delete Job?</h3>
            <p className="text-sm text-center mb-6" style={{ color: "#718096" }}>This cannot be undone.</p>
            <div className="flex gap-3">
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

function JobModal({ editData, companies, onClose, onSuccess }) {
  const [form, setForm] = useState({
    company_id: editData?.company_id || "",
    title: editData?.title || "",
    description: editData?.description || "",
    requirements: editData?.requirements || "",
    responsibilities: editData?.responsibilities || "",
    location: editData?.location || "",
    type: editData?.type || "full-time",
    category: editData?.category || "",
    experience_level: editData?.experience_level || "mid",
    salary_range: editData?.salary_range || "",
    source_url: editData?.source_url || "",
    source_name: editData?.source_name || "",
    deadline: editData?.deadline ? editData.deadline.split("T")[0] : "",
    is_active: editData?.is_active ?? true,
    is_featured: editData?.is_featured ?? false,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (editData) {
        await API.put(`/admin/jobs/${editData.id}`, form);
      } else {
        await API.post("/admin/jobs", form);
      }
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save job");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    border: "1px solid #e2e8f0", backgroundColor: "#F4F7F4", color: "#1C2B20",
    width: "100%", padding: "10px 14px", borderRadius: "10px", fontSize: "14px", outline: "none",
  };

  const CATEGORIES = ["Technology", "Banking & Finance", "Healthcare", "Engineering", "Aviation", "Telecommunications", "Education", "Construction", "Marketing", "Other"];

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 px-4"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="w-full max-w-3xl rounded-2xl p-8 max-h-screen overflow-y-auto"
        style={{ backgroundColor: "#ffffff" }}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold" style={{ color: "#1C2B20" }}>
            {editData ? "Edit Job" : "Post New Job"}
          </h2>
          <button onClick={onClose} style={{ color: "#718096", fontSize: "20px" }}>✕</button>
        </div>

        {!editData && companies.length === 0 && (
          <div className="px-4 py-3 rounded-xl mb-4 text-sm"
            style={{ backgroundColor: "#FFF5F5", color: "#C53030", border: "1px solid #FED7D7" }}>
            ⚠️ No active companies found. Please add a company first before posting a job.
          </div>
        )}

        {error && (
          <div className="text-sm px-4 py-3 rounded-xl mb-4"
            style={{ backgroundColor: "#FFF5F5", color: "#C53030", border: "1px solid #FED7D7" }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">

          {!editData && (
            <div className="col-span-2">
              <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>
                Company * <span className="font-normal text-xs" style={{ color: "#718096" }}>
                  (company must be registered first)
                </span>
              </label>
              <select style={inputStyle} required value={form.company_id}
                onChange={e => setForm({ ...form, company_id: e.target.value })}>
                <option value="">Select company...</option>
                {companies.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
          )}

          <div className="col-span-2">
            <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Job Title *</label>
            <input style={inputStyle} required placeholder="e.g. Senior Software Engineer"
              value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
              onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
              onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
          </div>

          <div>
            <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Job Type</label>
            <select style={inputStyle} value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
              {["full-time", "part-time", "contract", "internship", "remote"].map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Category</label>
            <select style={inputStyle} value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
              <option value="">Select category...</option>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Experience Level</label>
            <select style={inputStyle} value={form.experience_level}
              onChange={e => setForm({ ...form, experience_level: e.target.value })}>
              {["entry", "mid", "senior", "executive"].map(l => (
                <option key={l} value={l}>{l} level</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Location</label>
            <input style={inputStyle} placeholder="e.g. Addis Ababa"
              value={form.location} onChange={e => setForm({ ...form, location: e.target.value })}
              onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
              onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
          </div>

          <div>
            <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Salary Range</label>
            <input style={inputStyle} placeholder="e.g. ETB 25,000 - 40,000"
              value={form.salary_range} onChange={e => setForm({ ...form, salary_range: e.target.value })}
              onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
              onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
          </div>

          <div>
            <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Deadline</label>
            <input type="date" style={inputStyle} value={form.deadline}
              onChange={e => setForm({ ...form, deadline: e.target.value })}
              onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
              onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
          </div>

          <div className="col-span-2">
            <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>
              Source URL * <span className="font-normal text-xs" style={{ color: "#718096" }}>
                (official application link — users will be redirected here)
              </span>
            </label>
            <input style={inputStyle} required placeholder="https://company.com/careers/job-id"
              value={form.source_url} onChange={e => setForm({ ...form, source_url: e.target.value })}
              onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
              onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
          </div>

          <div>
            <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Source Name</label>
            <input style={inputStyle} placeholder="e.g. LinkedIn, Company Website"
              value={form.source_name} onChange={e => setForm({ ...form, source_name: e.target.value })}
              onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
              onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
          </div>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.is_featured}
                onChange={e => setForm({ ...form, is_featured: e.target.checked })}
                className="w-4 h-4 rounded" />
              <span className="text-sm font-semibold" style={{ color: "#1C2B20" }}>⭐ Featured</span>
            </label>
            {editData && (
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.is_active}
                  onChange={e => setForm({ ...form, is_active: e.target.checked })}
                  className="w-4 h-4 rounded" />
                <span className="text-sm font-semibold" style={{ color: "#1C2B20" }}>Active</span>
              </label>
            )}
          </div>

          <div className="col-span-2">
            <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Job Description *</label>
            <textarea style={{ ...inputStyle, resize: "none" }} rows={5} required
              placeholder="Describe the role, team, and what the candidate will do..."
              value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
              onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
              onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
          </div>

          <div className="col-span-2">
            <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Requirements</label>
            <textarea style={{ ...inputStyle, resize: "none" }} rows={4}
              placeholder="List the qualifications and skills required..."
              value={form.requirements} onChange={e => setForm({ ...form, requirements: e.target.value })}
              onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
              onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
          </div>

          <div className="col-span-2">
            <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Responsibilities</label>
            <textarea style={{ ...inputStyle, resize: "none" }} rows={4}
              placeholder="List the key responsibilities..."
              value={form.responsibilities} onChange={e => setForm({ ...form, responsibilities: e.target.value })}
              onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
              onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
          </div>

          <div className="col-span-2 flex gap-3 mt-2">
            <button type="submit" disabled={loading || (!editData && companies.length === 0)}
              className="flex-1 py-3 rounded-xl text-white font-bold text-sm transition hover:opacity-90"
              style={{ backgroundColor: loading || (!editData && companies.length === 0) ? "#A0AEC0" : "#1A3C34" }}>
              {loading ? "Saving..." : editData ? "Update Job" : "Post Job"}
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