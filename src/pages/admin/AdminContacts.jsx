import { useEffect, useState } from "react";
import API from "../../utils/api";
import AdminLayout from "../../components/AdminLayout";

export default function AdminContacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => { fetchContacts(); }, []);

  const fetchContacts = async () => {
    setLoading(true);
    try {
      const res = await API.get("/admin/contacts");
      setContacts(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleRead = async (id) => {
    try {
      await API.put(`/admin/contacts/${id}/read`);
      setContacts(prev => prev.map(c => c.id === id ? { ...c, is_read: true } : c));
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/admin/contacts/${id}`);
      setContacts(prev => prev.filter(c => c.id !== id));
      if (selected?.id === id) setSelected(null);
    } catch (err) { alert("Failed to delete"); }
  };

  const unread = contacts.filter(c => !c.is_read).length;

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: "#1C2B20" }}>Contact Messages</h1>
        <p className="text-sm mt-1" style={{ color: "#718096" }}>
          {contacts.length} total · <span style={{ color: "#C53030" }}>{unread} unread</span>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* List */}
        <div className="flex flex-col gap-3">
          {loading ? (
            <div className="text-center py-10" style={{ color: "#718096" }}>Loading...</div>
          ) : contacts.length === 0 ? (
            <div className="rounded-2xl p-12 text-center"
              style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
              <p className="text-4xl mb-3">✉️</p>
              <p className="font-semibold" style={{ color: "#1C2B20" }}>No messages yet</p>
            </div>
          ) : contacts.map(contact => (
            <div
              key={contact.id}
              onClick={() => { setSelected(contact); if (!contact.is_read) handleRead(contact.id); }}
              className="rounded-2xl p-4 cursor-pointer transition hover:shadow-md"
              style={{
                backgroundColor: selected?.id === contact.id ? "#F0FFF4" : "#ffffff",
                border: `1px solid ${!contact.is_read ? "#C9A84C" : "#e2e8f0"}`,
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-white text-sm flex-shrink-0"
                    style={{ backgroundColor: contact.is_read ? "#A0AEC0" : "#2D6A4F" }}>
                    {contact.name?.[0]}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-sm" style={{ color: "#1C2B20" }}>{contact.name}</p>
                      {!contact.is_read && (
                        <span className="w-2 h-2 rounded-full flex-shrink-0"
                          style={{ backgroundColor: "#C9A84C" }} />
                      )}
                    </div>
                    <p className="text-xs" style={{ color: "#718096" }}>{contact.email}</p>
                    {contact.subject && (
                      <p className="text-xs mt-0.5 font-medium" style={{ color: "#4A5568" }}>{contact.subject}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-xs" style={{ color: "#A0AEC0" }}>
                    {new Date(contact.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  </span>
                  <button onClick={e => { e.stopPropagation(); handleDelete(contact.id); }}
                    className="text-xs px-2 py-1 rounded-lg transition hover:opacity-80"
                    style={{ backgroundColor: "#FFF5F5", color: "#C53030" }}>
                    Delete
                  </button>
                </div>
              </div>
              <p className="text-xs mt-2 ml-12 line-clamp-1" style={{ color: "#718096" }}>
                {contact.message}
              </p>
            </div>
          ))}
        </div>

        {/* Detail */}
        <div className="rounded-2xl sticky top-8"
          style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0", height: "fit-content" }}>
          {!selected ? (
            <div className="p-12 text-center">
              <p className="text-4xl mb-3">✉️</p>
              <p className="font-semibold" style={{ color: "#1C2B20" }}>Select a message</p>
              <p className="text-sm mt-1" style={{ color: "#718096" }}>Click any message to read it</p>
            </div>
          ) : (
            <div className="p-6">
              <div className="flex items-start justify-between mb-5">
                <div>
                  <h3 className="font-bold text-lg" style={{ color: "#1C2B20" }}>{selected.name}</h3>
                  <p className="text-sm" style={{ color: "#718096" }}>{selected.email}</p>
                  {selected.subject && (
                    <p className="text-sm font-semibold mt-1" style={{ color: "#2D6A4F" }}>
                      Re: {selected.subject}
                    </p>
                  )}
                </div>
                <span className="text-xs" style={{ color: "#A0AEC0" }}>
                  {new Date(selected.created_at).toLocaleDateString("en-US", {
                    month: "long", day: "numeric", year: "numeric",
                  })}
                </span>
              </div>
              <div className="p-5 rounded-xl mb-5"
                style={{ backgroundColor: "#F4F7F4" }}>
                <p className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: "#2D3748" }}>
                  {selected.message}
                </p>
              </div>
              <a href={`mailto:${selected.email}?subject=Re: ${selected.subject || "Your message"}`}
                className="block text-center py-3 rounded-xl font-bold text-sm transition hover:opacity-90"
                style={{ backgroundColor: "#1A3C34", color: "#ffffff", textDecoration: "none" }}>
                Reply via Email
              </a>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}