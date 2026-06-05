import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const NAV_LINKS = [
    { label: "Home", path: "/" },
    { label: "Jobs", path: "/jobs" },
    { label: "Companies", path: "/companies" },
    { label: "Blog", path: "/blog" },
    { label: "Contact", path: "/contact" },
  ];

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate("/");
    setDropdownOpen(false);
  };

  // Reusable avatar component
  const Avatar = ({ size = 8 }) => (
    <div
      className={`w-${size} h-${size} rounded-full flex items-center justify-center font-bold text-sm overflow-hidden flex-shrink-0`}
      style={{ backgroundColor: "#C9A84C", color: "#1A3C34", minWidth: size * 4, minHeight: size * 4 }}
    >
      {user?.avatar ? (
        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
      ) : (
        user?.name?.[0]?.toUpperCase()
      )}
    </div>
  );

  return (
    <nav className="sticky top-0 z-50 shadow-sm" style={{ backgroundColor: "#1A3C34" }}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2" style={{ textDecoration: "none" }}>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm"
            style={{ backgroundColor: "#C9A84C", color: "#1A3C34" }}>
            ES
          </div>
          <span className="text-xl font-bold text-white">
            Ethio<span style={{ color: "#C9A84C" }}>Sira</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex items-center gap-8 list-none m-0 p-0">
          {NAV_LINKS.map(link => (
            <li key={link.path}>
              <Link to={link.path}
                className="text-sm font-medium transition"
                style={{
                  color: isActive(link.path) ? "#C9A84C" : "rgba(255,255,255,0.8)",
                  textDecoration: "none",
                  borderBottom: isActive(link.path) ? "2px solid #C9A84C" : "2px solid transparent",
                  paddingBottom: "4px",
                }}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl transition hover:opacity-80"
                style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
              >
                {/* Avatar */}
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm overflow-hidden flex-shrink-0"
                  style={{ backgroundColor: "#C9A84C", color: "#1A3C34" }}
                >
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                  ) : user.name?.[0]?.toUpperCase()}
                </div>
                <span className="text-white text-sm font-medium">{user.name?.split(" ")[0]}</span>
                <span className="text-white opacity-60 text-xs">▾</span>
              </button>

              {dropdownOpen && (
                <div
                  className="absolute right-0 mt-2 w-56 rounded-2xl shadow-xl overflow-hidden z-50"
                  style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}
                >
                  {/* User info */}
                  <div className="px-4 py-3 border-b flex items-center gap-3"
                    style={{ borderColor: "#e2e8f0" }}>
                    <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 flex items-center justify-center font-bold text-sm"
                      style={{ backgroundColor: "#C9A84C", color: "#1A3C34" }}>
                      {user.avatar ? (
                        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                      ) : user.name?.[0]?.toUpperCase()}
                    </div>
                    <div>
                      <p className="font-semibold text-sm" style={{ color: "#1C2B20" }}>{user.name}</p>
                      <p className="text-xs" style={{ color: "#718096" }}>{user.email}</p>
                    </div>
                  </div>

                  {user.role === "admin" ? (
                    <>
                      <Link to="/admin/dashboard" onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-3 text-sm transition hover:bg-gray-50"
                        style={{ color: "#1C2B20", textDecoration: "none" }}>
                        📊 Admin Dashboard
                      </Link>
                      <Link to="/admin/companies" onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-3 text-sm transition hover:bg-gray-50"
                        style={{ color: "#1C2B20", textDecoration: "none" }}>
                        🏢 Companies
                      </Link>
                      <Link to="/admin/jobs" onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-3 text-sm transition hover:bg-gray-50"
                        style={{ color: "#1C2B20", textDecoration: "none" }}>
                        💼 Jobs
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link to="/dashboard" onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-3 text-sm transition hover:bg-gray-50"
                        style={{ color: "#1C2B20", textDecoration: "none" }}>
                        📊 Dashboard
                      </Link>
                      <Link to="/profile" onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-3 text-sm transition hover:bg-gray-50"
                        style={{ color: "#1C2B20", textDecoration: "none" }}>
                        👤 My Profile
                      </Link>
                      <Link to="/saved-jobs" onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-3 text-sm transition hover:bg-gray-50"
                        style={{ color: "#1C2B20", textDecoration: "none" }}>
                        🔖 Saved Jobs
                      </Link>
                    </>
                  )}

                  <div className="border-t" style={{ borderColor: "#e2e8f0" }}>
                    <button onClick={handleLogout}
                      className="flex items-center gap-2 px-4 py-3 text-sm w-full text-left transition hover:bg-gray-50"
                      style={{ color: "#C53030" }}>
                      🚪 Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login"
                className="px-4 py-2 rounded-xl text-sm font-semibold transition hover:opacity-80"
                style={{ color: "#ffffff", border: "1px solid rgba(255,255,255,0.3)", textDecoration: "none" }}>
                Login
              </Link>
              <Link to="/register"
                className="px-4 py-2 rounded-xl text-sm font-semibold transition hover:opacity-90"
                style={{ backgroundColor: "#C9A84C", color: "#1A3C34", textDecoration: "none" }}>
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white text-2xl">
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-6 flex flex-col gap-3" style={{ backgroundColor: "#1A3C34" }}>
          {NAV_LINKS.map(link => (
            <Link key={link.path} to={link.path} onClick={() => setMenuOpen(false)}
              className="text-sm font-medium py-2 border-b"
              style={{
                color: isActive(link.path) ? "#C9A84C" : "rgba(255,255,255,0.8)",
                textDecoration: "none",
                borderColor: "rgba(255,255,255,0.1)",
              }}>
              {link.label}
            </Link>
          ))}
          {user ? (
            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full overflow-hidden flex items-center justify-center font-bold text-sm flex-shrink-0"
                  style={{ backgroundColor: "#C9A84C", color: "#1A3C34" }}>
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                  ) : user.name?.[0]?.toUpperCase()}
                </div>
                <span className="text-white text-sm font-medium">{user.name?.split(" ")[0]}</span>
              </div>
              <button onClick={handleLogout}
                className="px-4 py-2 rounded-xl text-sm font-semibold"
                style={{ backgroundColor: "rgba(255,255,255,0.1)", color: "#ffffff" }}>
                Logout
              </button>
            </div>
          ) : (
            <div className="flex gap-3 mt-2">
              <Link to="/login" onClick={() => setMenuOpen(false)}
                className="flex-1 py-2 rounded-xl text-sm font-semibold text-center"
                style={{ border: "1px solid rgba(255,255,255,0.3)", color: "#ffffff", textDecoration: "none" }}>
                Login
              </Link>
              <Link to="/register" onClick={() => setMenuOpen(false)}
                className="flex-1 py-2 rounded-xl text-sm font-semibold text-center"
                style={{ backgroundColor: "#C9A84C", color: "#1A3C34", textDecoration: "none" }}>
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}