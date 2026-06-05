import { useState } from "react";
import API from "../utils/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const FAQS = [
  { q: "How do I apply for a job?", a: "Click on any job listing and press the Apply button. You will be redirected to the official job application page from the original source." },
  { q: "Is EthioSira free to use?", a: "Yes! EthioSira is completely free for job seekers. Create an account, build your profile, and start applying today." },
  { q: "How often are jobs updated?", a: "New jobs are added daily by our admin team from verified Ethiopian company sources and official job boards." },
  { q: "Can I save jobs for later?", a: "Yes! Click the bookmark icon on any job to save it. You can view all your saved jobs from your dashboard." },
  { q: "How do I contact a company directly?", a: "Visit the company profile page and click Visit Website to go to their official website for direct contact." },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await API.post("/contact", form);
      setSubmitted(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    border: "1px solid #e2e8f0",
    backgroundColor: "#F4F7F4",
    color: "#1C2B20",
    width: "100%",
    padding: "12px 16px",
    borderRadius: "12px",
    fontSize: "14px",
    outline: "none",
  };

  return (
    <div style={{ backgroundColor: "#F4F7F4", minHeight: "100vh" }}>
      <Navbar />

      {/* Header */}
      <section style={{ background: "linear-gradient(135deg, #1A3C34 0%, #2D6A4F 100%)" }}
        className="py-14 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-white mb-3">Contact Us</h1>
          <p style={{ color: "rgba(255,255,255,0.7)" }}>
            We're here to help. Send us a message and we'll respond within 24 hours.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">

          {/* Contact Info */}
          <div className="flex flex-col gap-5">
            {[
              { icon: "📍", title: "Address", lines: ["Addis Ababa, Ethiopia", "Bole Sub City"] },
              { icon: "✉️", title: "Email", lines: ["info@ethiosira.com", "support@ethiosira.com"] },
              { icon: "📞", title: "Phone", lines: ["+251 911 000 000", "Mon-Fri, 9am - 6pm"] },
              { icon: "🕐", title: "Working Hours", lines: ["Monday - Friday: 9am - 6pm", "Saturday: 10am - 4pm"] },
            ].map(info => (
              <div key={info.title} className="rounded-2xl p-5"
                style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{info.icon}</span>
                  <h3 className="font-bold" style={{ color: "#1C2B20" }}>{info.title}</h3>
                </div>
                {info.lines.map((line, i) => (
                  <p key={i} className="text-sm" style={{ color: i === 0 ? "#4A5568" : "#A0AEC0" }}>{line}</p>
                ))}
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 rounded-2xl p-8"
            style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}>
            <h2 className="text-xl font-bold mb-2" style={{ color: "#1C2B20" }}>Send a Message</h2>
            <p className="text-sm mb-6" style={{ color: "#718096" }}>
              Fill out the form and our team will get back to you shortly.
            </p>

            {submitted ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">✅</div>
                <h3 className="text-xl font-bold mb-2" style={{ color: "#1C2B20" }}>Message Sent!</h3>
                <p className="text-sm mb-5" style={{ color: "#718096" }}>
                  Thank you for reaching out. We'll get back to you within 24 hours.
                </p>
                <button onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 rounded-xl text-white font-semibold text-sm"
                  style={{ backgroundColor: "#1A3C34" }}>
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Full Name *</label>
                    <input style={inputStyle} placeholder="Your name" required
                      value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                      onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
                      onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
                  </div>
                  <div>
                    <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Email Address *</label>
                    <input type="email" style={inputStyle} placeholder="you@example.com" required
                      value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                      onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
                      onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Subject</label>
                  <select style={inputStyle} value={form.subject}
                    onChange={e => setForm({ ...form, subject: e.target.value })}>
                    <option value="">Select a subject...</option>
                    <option>General Inquiry</option>
                    <option>Job Posting Issue</option>
                    <option>Account Problem</option>
                    <option>Partnership</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-semibold block mb-1" style={{ color: "#1C2B20" }}>Message *</label>
                  <textarea style={{ ...inputStyle, resize: "none" }} rows={5}
                    placeholder="Write your message here..." required
                    value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                    onFocus={e => e.target.style.border = "1.5px solid #2D6A4F"}
                    onBlur={e => e.target.style.border = "1px solid #e2e8f0"} />
                </div>

                {error && (
                  <div className="text-sm px-4 py-3 rounded-xl"
                    style={{ backgroundColor: "#FFF5F5", color: "#C53030", border: "1px solid #FED7D7" }}>
                    {error}
                  </div>
                )}

                <button type="submit" disabled={loading}
                  className="py-3.5 rounded-xl font-bold text-sm transition hover:opacity-90"
                  style={{ backgroundColor: loading ? "#A0AEC0" : "#C9A84C", color: "#1A3C34" }}>
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8" style={{ color: "#1C2B20" }}>
            Frequently Asked Questions
          </h2>
          <div className="flex flex-col gap-3">
            {FAQS.map((faq, i) => (
              <div key={i}
                className="rounded-2xl overflow-hidden cursor-pointer"
                style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0" }}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <div className="flex items-center justify-between px-6 py-4">
                  <p className="font-semibold text-sm" style={{ color: "#1C2B20" }}>{faq.q}</p>
                  <span style={{
                    color: "#C9A84C", fontSize: "20px",
                    transform: openFaq === i ? "rotate(45deg)" : "rotate(0deg)",
                    transition: "transform 0.2s ease",
                    display: "inline-block",
                  }}>+</span>
                </div>
                {openFaq === i && (
                  <div className="px-6 pb-4">
                    <p className="text-sm leading-relaxed" style={{ color: "#718096" }}>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}