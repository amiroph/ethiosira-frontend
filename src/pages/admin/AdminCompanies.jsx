import { useEffect, useState } from "react";
import API from "../../utils/api";
import AdminLayout from "../../components/AdminLayout";

export default function AdminCompanies() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => { fetchCompanies(); }, []);

  const fetchCompanies = async () => {
    setLoading(true);
    try {
      const res = await API.get("/admin/companies");
      setCompanies(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleDelete = async () => {
    try {
      await API.delete(`/admin/companies/${deleteId}`);
      setCompanies(prev => prev.filter(c => c.id !== deleteId));
      setDeleteId(null);
    } catch (err) { alert(err.response?.data?.message || "Failed to delete"); }
  };

  const handleToggle = async (id, current) => {
    try {
      const company = companies.find(c => c.id === id);
      await API.put(`/admin/companies/${id}`, { ...company, is_active: !current });
      setCompanies(prev => prev.map(c => c.id === id ? { ...c, is_active: !current } : c));
    } catch (err) { alert("Failed to update"); }
  };

  const filtered = companies.filter(c =>
    c.name?.toLowerCase().includes(search.toLowerCase()) ||
    c.industry?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "#1C2B20" }}>Companies</h1>
          <p className="text-sm mt-1" style={{ color: "#718096" }}>{companies.length} companies registered</p>
        </div>
        <button onClick={() => { setEditData(null); setShowModal(true); }}
          className="px-5 py-2.5 rounded-xl text-white font-semibold text-sm transition hover:opacity-90"
          style={{ backgroundColor: "#1A3C34" }}>
          ➕ Add Company
        </button>
      </div>

      {/* Search */}
      <div className="mb-5">
        <input type="text" value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search companies..."
          className="px-4 py-2.5 rounded-xl text-sm outline-none w-full max-w-sm"
          style={{ border: "1px solid #e2e8f0", backgroundColor: "#ffffff", color: "#1C2B20" }}
          onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
          onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden"
        style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
        <table className="w-full">
          <thead>
            <tr style={{ backgroundColor: "#F4F7F4", borderBottom: "1px solid #e2e8f0" }}>
              {["Company", "Industry", "Location", "Jobs", "Status", "Actions"].map(h => (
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
                <p className="text-3xl mb-2">🏢</p>
                <p style={{ color: "#718096" }}>No companies found</p>
              </td></tr>
            ) : filtered.map((c, i) => (
              <tr key={c.id}
                style={{ borderBottom: i < filtered.length - 1 ? "1px solid #e2e8f0" : "none" }}
                className="hover:bg-gray-50 transition">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-white text-sm flex-shrink-0"
                      style={{ backgroundColor: "#2D6A4F" }}>
                      {c.name?.[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-sm" style={{ color: "#1C2B20" }}>{c.name}</p>
                      {c.website && (
                        <a href={c.website} target="_blank" rel="noreferrer"
                          className="text-xs hover:underline"
                          style={{ color: "#718096" }}>
                          {c.website.replace("https://", "").replace("http://", "").slice(0, 30)}
                        </a>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4 text-sm" style={{ color: "#4A5568" }}>{c.industry || "—"}</td>
                <td className="px-5 py-4 text-sm" style={{ color: "#4A5568" }}>{c.location || "—"}</td>
                <td className="px-5 py-4">
                  <span className="font-bold text-sm" style={{ color: "#2D6A4F" }}>{c.total_jobs}</span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleToggle(c.id, c.is_active)}>
                    <div className="w-10 h-5 rounded-full relative transition-all"
                      style={{ backgroundColor: c.is_active ? "#2D6A4F" : "#CBD5E0" }}>
                      <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 shadow-sm transition-all"
                        style={{ left: c.is_active ? "22px" : "2px" }} />
                    </div>
                    <span className="text-xs font-semibold" style={{ color: c.is_active ? "#276749" : "#C53030" }}>
                      {c.is_active ? "Active" : "Inactive"}
                    </span>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <div className="flex gap-2">
                    <button onClick={() => { setEditData(c); setShowModal(true); }}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold transition hover:opacity-80"
                      style={{ backgroundColor: "#EBF4FF", color: "#1A3C34" }}>Edit</button>
                    <button onClick={() => setDeleteId(c.id)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold transition hover:opacity-80"
                      style={{ backgroundColor: "#FFF5F5", color: "#C53030", border: "1px solid #FED7D7" }}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <CompanyModal
          editData={editData}
          onClose={() => setShowModal(false)}
          onSuccess={() => { setShowModal(false); fetchCompanies(); }}
        />
      )}

      {deleteId && (
        <div className="fixed inset-0 flex items-center justify-center z-50"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="rounded-2xl p-8 max-w-sm w-full mx-4"
            style={{ backgroundColor: "#ffffff" }}>
            <p className="text-4xl text-center mb-4">⚠️</p>
            <h3 className="text-lg font-bold text-center mb-2" style={{ color: "#1C2B20" }}>Delete Company?</h3>
            <p className="text-sm text-center mb-6" style={{ color: "#718096" }}>
              This will also delete all jobs posted by this company.
            </p>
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

function CompanyModal({ editData, onClose, onSuccess }) {
  const [form, setForm] = useState({
    name: editData?.name || "",
    website: editData?.website || "",
    industry: editData?.industry || "",
    location: editData?.location || "",
    description: editData?.description || "",
    email: editData?.email || "",
    phone: editData?.phone || "",
    founded_year: editData?.founded_year || "",
    company_size: editData?.company_size || "",
    is_active: editData?.is_active ?? true,
  });
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(editData?.logo || null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be under 5MB");
      return;
    }
    setLogoFile(file);
    setLogoPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      // Use FormData for file upload
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value);
      });
      if (logoFile) {
        formData.append("logo", logoFile);
      }

      if (editData) {
        await API.put(`/admin/companies/${editData.id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await API.post("/admin/companies", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save company");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    border: "1px solid #e2e8f0", backgroundColor: "#F4F7F4", color: "#1C2B20",
    width: "100%", padding: "10px 14px", borderRadius: "10px", fontSize: "14px", outline: "none",
  };

  const SIZES = ["1-10", "11-50", "51-200", "201-500", "500-1000", "1000+"];
  const INDUSTRIES = ["Technology", "Banking & Finance", "Healthcare", "Engineering", "Aviation", "Telecommunications", "Education", "Construction", "Marketing", "Manufacturing", "Other"];

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 px-4"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="w-full max-w-2xl rounded-2xl p-8 max-h-screen overflow-y-auto"
        style={{ backgroundColor: "#ffffff" }}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold" style={{ color: "#1C2B20" }}>
            {editData ? "Edit Company" : "Add New Company"}
          </h2>
          <button onClick={onClose} style={{ color: "#718096", fontSize: "20px" }}>✕</button>
        </div>

        {error && (
          <div className="text-sm px-4 py-3 rounded-xl mb-4"
            style={{ backgroundColor: "#FFF5F5", color: "#C53030", border: "1px solid #FED7D7" }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">

          {/* Logo Upload */}
          <div className="col-span-2">
            <label className="text-sm font-semibold block mb-2" style={{ color: "#1C2B20" }}>
              Company Logo
            </label>
            <div className="flex items-center gap-5">
              {/* Preview */}
              <div
                className="w-20 h-20 rounded-xl flex items-center justify-center font-bold text-white text-2xl flex-shrink-0 overflow-hidden"
                style={{ backgroundColor: "#2D6A4F", border: "2px dashed #e2e8f0" }}
              >
                {logoPreview ? (
                  <img src={logoPreview} alt="Logo preview" className="w-full h-full object-cover" />
                ) : (form.name?.[0] || "🏢")}
              </div>
              <div className="flex-1">
                <label
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl cursor-pointer transition hover:opacity-80 text-sm font-semibold"
                  style={{ backgroundColor: "#F4F7F4", color: "#1A3C34", border: "2px dashed #e2e8f0" }}
                >
                  📁 {logoFile ? logoFile.name : "Choose Image"}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoChange}
                    className="hidden"
                  />
                </label>
                <p className="text-xs mt-1.5" style={{ color: "#A0AEC0" }}>
                  JPG, PNG, WebP or SVG · Max 5MB · Recommended 400×400px
                </p>
              </div>
            </div>
          </div>

          <div className="col-span-2">
            <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>
              Company Name *
            </label>
            <input style={inputStyle} required placeholder="e.g. Ethio Telecom"
              value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
              onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
              onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
          </div>

          <div>
            <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Industry</label>
            <select style={inputStyle} value={form.industry}
              onChange={e => setForm({ ...form, industry: e.target.value })}>
              <option value="">Select industry...</option>
              {INDUSTRIES.map(i => <option key={i}>{i}</option>)}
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
            <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Website</label>
            <input style={inputStyle} placeholder="https://..."
              value={form.website} onChange={e => setForm({ ...form, website: e.target.value })}
              onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
              onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
          </div>

          <div>
            <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Email</label>
            <input type="email" style={inputStyle} placeholder="contact@company.com"
              value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
              onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
              onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
          </div>

          <div>
            <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Phone</label>
            <input style={inputStyle} placeholder="+251 ..."
              value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
              onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
              onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
          </div>

          <div>
            <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Founded Year</label>
            <input type="number" style={inputStyle} placeholder="e.g. 1995"
              value={form.founded_year} onChange={e => setForm({ ...form, founded_year: e.target.value })}
              onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
              onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
          </div>

          <div>
            <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Company Size</label>
            <select style={inputStyle} value={form.company_size}
              onChange={e => setForm({ ...form, company_size: e.target.value })}>
              <option value="">Select size...</option>
              {SIZES.map(s => <option key={s}>{s} employees</option>)}
            </select>
          </div>

          <div className="col-span-2">
            <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Description</label>
            <textarea style={{ ...inputStyle, resize: "none" }} rows={3}
              placeholder="Brief company description..."
              value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
              onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
              onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
          </div>

          {editData && (
            <div className="col-span-2">
              <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Status</label>
              <select style={inputStyle} value={form.is_active ? "active" : "inactive"}
                onChange={e => setForm({ ...form, is_active: e.target.value === "active" })}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          )}

          <div className="col-span-2 flex gap-3 mt-2">
            <button type="submit" disabled={loading}
              className="flex-1 py-3 rounded-xl text-white font-bold text-sm transition hover:opacity-90"
              style={{ backgroundColor: loading ? "#A0AEC0" : "#1A3C34" }}>
              {loading ? "Saving..." : editData ? "Update Company" : "Add Company"}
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