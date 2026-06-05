import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#1A3C34" }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm"
                style={{ backgroundColor: "#C9A84C", color: "#1A3C34" }}>
                ES
              </div>
              <span className="text-xl font-bold text-white">
                Ethio<span style={{ color: "#C9A84C" }}>Sira</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
              Your Career, Our Mission. Connecting talented Ethiopians with top employers across the country.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {[
                { label: "Browse Jobs", path: "/jobs" },
                { label: "Companies", path: "/companies" },
                { label: "Blog", path: "/blog" },
                { label: "Contact Us", path: "/contact" },
              ].map(link => (
                <Link key={link.path} to={link.path}
                  className="text-sm transition hover:opacity-100"
                  style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none" }}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Job Categories */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Categories</h4>
            <div className="flex flex-col gap-2">
              {["Technology", "Banking & Finance", "Healthcare", "Engineering", "Marketing"].map(cat => (
                <Link key={cat} to={`/jobs?category=${cat}`}
                  className="text-sm transition hover:opacity-100"
                  style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none" }}>
                  {cat}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <div className="flex flex-col gap-3">
              {[
                { icon: "📍", text: "Addis Ababa, Ethiopia" },
                { icon: "✉️", text: "info@ethiosira.com" },
                { icon: "📞", text: "+251 911 000 000" },
              ].map(item => (
                <div key={item.text} className="flex items-center gap-2">
                  <span>{item.icon}</span>
                  <span className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
        >
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
            © 2026 EthioSira. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(item => (
              <span key={item} className="text-sm cursor-pointer transition hover:opacity-100"
                style={{ color: "rgba(255,255,255,0.5)" }}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}