import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      if (user.role === "admin") navigate("/admin/dashboard");
      else navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ backgroundColor: "#F4F7F4", minHeight: "100vh" }}>
      <Navbar />
      <div className="flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-5xl flex rounded-3xl overflow-hidden shadow-xl">

          {/* Left Panel */}
          <div
            className="hidden md:flex flex-col justify-center items-center w-1/2 px-12 py-16"
            style={{ background: "linear-gradient(135deg, #1A3C34 0%, #2D6A4F 100%)" }}
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold mb-6"
              style={{ backgroundColor: "#C9A84C", color: "#1A3C34" }}
            >
              ES
            </div>
            <h2 className="text-3xl font-bold text-white text-center mb-4">
              Welcome Back to <span style={{ color: "#C9A84C" }}>EthioSira</span>
            </h2>
            <p className="text-center mb-10" style={{ color: "rgba(255,255,255,0.7)" }}>
              Your gateway to thousands of career opportunities across Ethiopia.
            </p>
            <div className="flex flex-col gap-4 w-full max-w-xs">
              {["1,000+ Active Jobs", "Top Ethiopian Companies", "Free to Register", "Easy Application"].map(item => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                    style={{ backgroundColor: "#C9A84C", color: "#1A3C34" }}>✓</div>
                  <span className="text-sm text-white opacity-80">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Panel */}
          <div className="flex flex-col justify-center w-full md:w-1/2 px-8 py-16"
            style={{ backgroundColor: "#ffffff" }}>
            <div className="max-w-sm mx-auto w-full">
              <h1 className="text-2xl font-bold mb-1" style={{ color: "#1C2B20" }}>Sign In</h1>
              <p className="text-sm mb-8" style={{ color: "#718096" }}>
                Don't have an account?{" "}
                <Link to="/register" style={{ color: "#2D6A4F", fontWeight: "600", textDecoration: "none" }}>
                  Register here
                </Link>
              </p>

              {error && (
                <div className="text-sm px-4 py-3 rounded-xl mb-5"
                  style={{ backgroundColor: "#FFF5F5", color: "#C53030", border: "1px solid #FED7D7" }}>
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    required
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                    style={{ border: "1px solid #e2e8f0", backgroundColor: "#F4F7F4", color: "#1C2B20" }}
                    onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
                    onBlur={e => e.target.style.border = "1px solid #e2e8f0"}
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>
                    Password
                  </label>
                  <input
                    type="password"
                    value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    placeholder="Enter your password"
                    required
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                    style={{ border: "1px solid #e2e8f0", backgroundColor: "#F4F7F4", color: "#1C2B20" }}
                    onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
                    onBlur={e => e.target.style.border = "1px solid #e2e8f0"}
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-xl font-bold text-sm transition hover:opacity-90"
                  style={{ backgroundColor: loading ? "#A0AEC0" : "#1A3C34", color: "#ffffff" }}
                >
                  {loading ? "Signing in..." : "Sign In"}
                </button>
              </form>

              <div className="mt-6 p-4 rounded-xl text-xs" style={{ backgroundColor: "#F4F7F4" }}>
                <p className="font-semibold mb-1" style={{ color: "#1C2B20" }}>Test Account:</p>
                <p style={{ color: "#718096" }}>admin@ethiosira.com / password</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}