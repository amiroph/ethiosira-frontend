import { useEffect, useState } from "react";
import API from "../../utils/api";
import AdminLayout from "../../components/AdminLayout";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await API.get("/admin/users");
      setUsers(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleToggle = async (id) => {
    try {
      await API.put(`/admin/users/${id}/toggle`);
      setUsers(prev => prev.map(u => u.id === id ? { ...u, is_active: !u.is_active } : u));
    } catch (err) { alert("Failed to update"); }
  };

  const filtered = users.filter(u =>
    u.name?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: "#1C2B20" }}>Users</h1>
        <p className="text-sm mt-1" style={{ color: "#718096" }}>{users.filter(u => u.role === "user").length} registered job seekers</p>
      </div>

      <div className="mb-5">
        <input type="text" value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search users..."
          className="px-4 py-2.5 rounded-xl text-sm outline-none w-full max-w-sm"
          style={{ border: "1px solid #e2e8f0", backgroundColor: "#ffffff", color: "#1C2B20" }}
          onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
          onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
      </div>

      <div className="rounded-2xl overflow-hidden"
        style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
        <table className="w-full">
          <thead>
            <tr style={{ backgroundColor: "#F4F7F4", borderBottom: "1px solid #e2e8f0" }}>
              {["User", "Phone", "Role", "Joined", "Status"].map(h => (
                <th key={h} className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide"
                  style={{ color: "#718096" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="5" className="px-5 py-12 text-center" style={{ color: "#718096" }}>Loading...</td></tr>
            ) : filtered.map((u, i) => (
              <tr key={u.id}
                style={{ borderBottom: i < filtered.length - 1 ? "1px solid #e2e8f0" : "none" }}
                className="hover:bg-gray-50 transition">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-white text-sm flex-shrink-0"
                      style={{ backgroundColor: u.is_active ? "#2D6A4F" : "#A0AEC0" }}>
                      {u.name?.[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-sm" style={{ color: "#1C2B20" }}>{u.name}</p>
                      <p className="text-xs" style={{ color: "#718096" }}>{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4 text-sm" style={{ color: "#4A5568" }}>{u.phone || "—"}</td>
                <td className="px-5 py-4">
                  <span className="text-xs px-2.5 py-1 rounded-full font-semibold capitalize"
                    style={{
                      backgroundColor: u.role === "admin" ? "#FFF8E1" : "#F0FFF4",
                      color: u.role === "admin" ? "#C9A84C" : "#276749",
                    }}>
                    {u.role}
                  </span>
                </td>
                <td className="px-5 py-4 text-sm" style={{ color: "#4A5568" }}>
                  {new Date(u.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </td>
                <td className="px-5 py-4">
                  {u.role !== "admin" && (
                    <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleToggle(u.id)}>
                      <div className="w-9 h-5 rounded-full relative"
                        style={{ backgroundColor: u.is_active ? "#2D6A4F" : "#CBD5E0" }}>
                        <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 shadow-sm transition-all"
                          style={{ left: u.is_active ? "20px" : "2px" }} />
                      </div>
                      <span className="text-xs font-semibold"
                        style={{ color: u.is_active ? "#276749" : "#C53030" }}>
                        {u.is_active ? "Active" : "Blocked"}
                      </span>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}