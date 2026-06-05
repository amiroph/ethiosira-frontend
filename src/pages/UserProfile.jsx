import { useEffect, useState, useRef } from "react";
import API from "../utils/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";

export default function UserProfile() {
  const { user, updateUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [avatarUploading, setAvatarUploading] = useState(false);
  const [msg, setMsg] = useState("");
  const [form, setForm] = useState({
    name: "", phone: "", location: "", bio: "", skills: "", experience: ""
  });
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const res = await API.get("/user/profile");
      setProfile(res.data);
      setForm({
        name: res.data.name || "",
        phone: res.data.phone || "",
        location: res.data.location || "",
        bio: res.data.bio || "",
        skills: res.data.skills || "",
        experience: res.data.experience || "",
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    try {
      const res = await API.put("/user/profile", form);
      setMsg("✅ Profile updated successfully!");
      setEditing(false);
      // Sync user in context + localStorage
      updateUser({ name: form.name });
      fetchProfile();
    } catch (err) {
      setMsg("❌ Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setMsg("❌ Image must be under 5MB");
      return;
    }
    setAvatarUploading(true);
    setMsg("");
    try {
      const formData = new FormData();
      formData.append("avatar", file);
      const res = await API.put("/user/avatar", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      // Update avatar in context so navbar updates instantly
      updateUser({ avatar: res.data.avatar });
      setProfile(prev => ({ ...prev, avatar: res.data.avatar }));
      setMsg("✅ Profile picture updated!");
    } catch (err) {
      setMsg("❌ Failed to upload image.");
    } finally {
      setAvatarUploading(false);
    }
  };

  const handleRemoveAvatar = async () => {
    if (!window.confirm("Remove your profile picture?")) return;
    setAvatarUploading(true);
    try {
      await API.delete("/user/avatar");
      updateUser({ avatar: null });
      setProfile(prev => ({ ...prev, avatar: null }));
      setMsg("✅ Profile picture removed.");
    } catch (err) {
      setMsg("❌ Failed to remove image.");
    } finally {
      setAvatarUploading(false);
    }
  };

  const inputStyle = {
    border: "1px solid #e2e8f0", backgroundColor: "#F4F7F4", color: "#1C2B20",
    width: "100%", padding: "12px 16px", borderRadius: "12px", fontSize: "14px", outline: "none",
  };

  if (loading) return (
    <div style={{ backgroundColor: "#F4F7F4", minHeight: "100vh" }}>
      <Navbar />
      <div className="flex items-center justify-center py-20">
        <p style={{ color: "#718096" }}>Loading profile...</p>
      </div>
    </div>
  );

  return (
    <div style={{ backgroundColor: "#F4F7F4", minHeight: "100vh" }}>
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="mb-6">
          <h1 className="text-2xl font-bold" style={{ color: "#1C2B20" }}>My Profile</h1>
          <p className="text-sm mt-1" style={{ color: "#718096" }}>
            Manage your personal information and career details
          </p>
        </div>

        {/* Profile Header with Avatar Upload */}
        <div
          className="rounded-2xl p-8 mb-6"
          style={{ background: "linear-gradient(135deg, #1A3C34 0%, #2D6A4F 100%)" }}
        >
          <div className="flex flex-col md:flex-row items-center gap-6">

            {/* Avatar */}
            <div className="relative flex-shrink-0">
              <div
                className="w-24 h-24 rounded-2xl flex items-center justify-center font-bold text-white text-4xl overflow-hidden"
                style={{ backgroundColor: "rgba(255,255,255,0.15)" }}
              >
                {avatarUploading ? (
                  <div className="text-2xl animate-pulse">⏳</div>
                ) : profile?.avatar ? (
                  <img
                    src={profile.avatar}
                    alt={profile.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  profile?.name?.[0]?.toUpperCase()
                )}
              </div>

              {/* Camera icon button */}
              <button
                onClick={() => fileInputRef.current.click()}
                disabled={avatarUploading}
                className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center text-sm transition hover:opacity-90 shadow-lg"
                style={{ backgroundColor: "#C9A84C", color: "#1A3C34" }}
                title="Change profile picture"
              >
                📷
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
              />
            </div>

            {/* Info */}
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-xl font-bold text-white">{profile?.name}</h2>
              <p style={{ color: "rgba(255,255,255,0.7)" }}>{profile?.email}</p>
              {profile?.location && (
                <p className="text-sm mt-1" style={{ color: "rgba(255,255,255,0.6)" }}>
                  📍 {profile.location}
                </p>
              )}
              <div className="flex gap-3 mt-3 justify-center md:justify-start flex-wrap">
                <button
                  onClick={() => fileInputRef.current.click()}
                  disabled={avatarUploading}
                  className="px-4 py-1.5 rounded-xl text-xs font-semibold transition hover:opacity-90"
                  style={{ backgroundColor: "#C9A84C", color: "#1A3C34" }}
                >
                  {avatarUploading ? "Uploading..." : "📷 Change Photo"}
                </button>
                {profile?.avatar && (
                  <button
                    onClick={handleRemoveAvatar}
                    disabled={avatarUploading}
                    className="px-4 py-1.5 rounded-xl text-xs font-semibold transition hover:opacity-80"
                    style={{ backgroundColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.8)" }}
                  >
                    Remove Photo
                  </button>
                )}
              </div>
            </div>

            <p className="text-sm flex-shrink-0" style={{ color: "rgba(255,255,255,0.5)" }}>
              Member since {new Date(profile?.created_at).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            </p>
          </div>
        </div>

        {/* Msg */}
        {msg && (
          <div className="text-sm px-4 py-3 rounded-xl mb-5"
            style={{
              backgroundColor: msg.includes("✅") ? "#F0FFF4" : "#FFF5F5",
              color: msg.includes("✅") ? "#276749" : "#C53030",
              border: `1px solid ${msg.includes("✅") ? "#9AE6B4" : "#FED7D7"}`,
            }}>
            {msg}
          </div>
        )}

        {/* Profile Details */}
        <div className="rounded-2xl p-8"
          style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg" style={{ color: "#1C2B20" }}>Profile Information</h3>
            {!editing && (
              <button
                onClick={() => setEditing(true)}
                className="px-4 py-2 rounded-xl text-sm font-semibold transition hover:opacity-90"
                style={{ backgroundColor: "#EBF4FF", color: "#1A3C34" }}>
                ✏️ Edit Profile
              </button>
            )}
          </div>

          {editing ? (
            <form onSubmit={handleSave} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Full Name</label>
                  <input style={inputStyle} value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
                    onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
                </div>
                <div>
                  <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Phone</label>
                  <input style={inputStyle} value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                    placeholder="+251 9XX XXX XXX"
                    onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
                    onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
                </div>
                <div>
                  <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Location</label>
                  <input style={inputStyle} value={form.location}
                    onChange={e => setForm({ ...form, location: e.target.value })}
                    placeholder="e.g. Addis Ababa, Ethiopia"
                    onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
                    onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
                </div>
                <div>
                  <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Skills</label>
                  <input style={inputStyle} value={form.skills}
                    onChange={e => setForm({ ...form, skills: e.target.value })}
                    placeholder="e.g. JavaScript, React, Node.js"
                    onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
                    onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Bio</label>
                <textarea style={{ ...inputStyle, resize: "none" }} rows={3}
                  value={form.bio}
                  onChange={e => setForm({ ...form, bio: e.target.value })}
                  placeholder="Tell employers about yourself..."
                  onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
                  onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
              </div>
              <div>
                <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Experience</label>
                <textarea style={{ ...inputStyle, resize: "none" }} rows={4}
                  value={form.experience}
                  onChange={e => setForm({ ...form, experience: e.target.value })}
                  placeholder="Describe your work experience..."
                  onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
                  onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
              </div>
              <div className="flex gap-3">
                <button type="submit" disabled={saving}
                  className="px-6 py-2.5 rounded-xl text-sm font-bold transition hover:opacity-90"
                  style={{ backgroundColor: saving ? "#A0AEC0" : "#1A3C34", color: "#ffffff" }}>
                  {saving ? "Saving..." : "Save Changes"}
                </button>
                <button type="button" onClick={() => setEditing(false)}
                  className="px-6 py-2.5 rounded-xl text-sm font-semibold"
                  style={{ backgroundColor: "#F4F7F4", color: "#718096", border: "1px solid #e2e8f0" }}>
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="flex flex-col gap-4">
              {[
                { label: "Full Name", value: profile?.name },
                { label: "Email", value: profile?.email },
                { label: "Phone", value: profile?.phone || "Not provided" },
                { label: "Location", value: profile?.location || "Not provided" },
                { label: "Skills", value: profile?.skills || "Not provided" },
              ].map(item => (
                <div key={item.label} className="flex items-start gap-4 p-4 rounded-xl"
                  style={{ backgroundColor: "#F4F7F4" }}>
                  <p className="text-sm font-semibold w-28 flex-shrink-0" style={{ color: "#718096" }}>{item.label}</p>
                  <p className="text-sm font-semibold" style={{ color: "#1C2B20" }}>{item.value}</p>
                </div>
              ))}
              {profile?.bio && (
                <div className="p-4 rounded-xl" style={{ backgroundColor: "#F4F7F4" }}>
                  <p className="text-sm font-semibold mb-2" style={{ color: "#718096" }}>Bio</p>
                  <p className="text-sm" style={{ color: "#1C2B20" }}>{profile.bio}</p>
                </div>
              )}
              {profile?.experience && (
                <div className="p-4 rounded-xl" style={{ backgroundColor: "#F4F7F4" }}>
                  <p className="text-sm font-semibold mb-2" style={{ color: "#718096" }}>Experience</p>
                  <p className="text-sm whitespace-pre-wrap" style={{ color: "#1C2B20" }}>{profile.experience}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}