import { useState } from "react";
import { Link } from "react-router-dom";
function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contact Form:", formData);
    // Connect your Spring Boot API here
  };

  const inputClass =
    "w-full rounded-lg border border-white/10 bg-[#080d1b]/80 px-4 py-3 text-xs text-white outline-none transition placeholder:text-gray-600 focus:border-blue-400/50 focus:ring-1 focus:ring-blue-400/20";

  const labelClass = "mb-2 block text-[11px] font-medium text-gray-300";

  return (
    <main
      className="relative min-h-screen overflow-hidden bg-[#050509] px-4 pb-10 pt-7 text-white pl-10"
      id="contact"
    >
      {/* Background Glow */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-40 top-10 h-[450px] w-[450px] rounded-full bg-blue-700/20 blur-[150px]" />
        <div className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-indigo-700/20 blur-[150px]" />
      </div>

      {/* Grid */}
      <div
        className="pointer-events-none fixed inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(180,180,195,0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(180,180,195,0.15) 1px, transparent 1px)
          `,
          backgroundSize: "35px 35px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 85%)",
        }}
      />

      <section className="relative z-10 mx-auto max-w-[1100px]">
        {/* Heading */}
        <div className="mb-10 text-left">
          <span className="text-[10px] font-semibold uppercase tracking-[3px] text-blue-400">
            Get In Touch
          </span>

          <h1 className="mt-3 text-2xl font-bold tracking-tight md:text-3xl">
            Let's Start a
            <span className="block bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-700 bg-clip-text text-transparent">
              Conversation.
            </span>
          </h1>

          <p className="mx-auto mt-4 text-xs leading-6 text-gray-400">
            Have a question, need assistance, or want to know more about
            FreelanceGo? We'd love to hear from you.
          </p>
        </div>

        {/* Main Card */}
        <div className="grid overflow-hidden rounded-2xl border border-blue-400/20 bg-[#0c1225]/80 shadow-[0_0_60px_rgba(37,99,235,0.10)] backdrop-blur-2xl md:grid-cols-[0.85fr_1.15fr]">
          {/* Left Information */}
          <div className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#162a58] to-[#02040c] p-7 md:border-b-0 md:border-r md:p-9">
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-blue-600/20 blur-[90px]" />

            <div className="relative">
              {/* Logo */}
              <Link
                to="/"
                className="inline-block cursor-pointer text-2xl font-bold tracking-tight text-white"
              >
                Freelance
                <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
                  Go
                </span>
                <span className="text-blue-400">.</span>
              </Link>

              <p className="mt-2 text-[11px] leading-5 text-gray-400">
                Connecting great talent with amazing opportunities.
              </p>

              {/* Features */}
              <div className="mt-7">
                <h3 className="text-sm font-semibold text-white">
                  What FreelanceGo Offers
                </h3>

                <div className="mt-5 space-y-5">
                  {/* Feature 1 */}
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-400/20 bg-blue-500/10 text-lg">
                      💼
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-white">
                        Freelance Opportunities
                      </p>
                      <p className="mt-1 text-[10px] text-gray-400">
                        Discover projects that match your skills.
                      </p>
                    </div>
                  </div>

                  {/* Feature 2 */}
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-400/20 bg-blue-500/10 text-lg">
                      🤝
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-white">
                        Smart Bidding System
                      </p>
                      <p className="mt-1 text-[10px] text-gray-400">
                        Submit proposals and compare offers.
                      </p>
                    </div>
                  </div>

                  {/* Feature 3 */}
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-400/20 bg-blue-500/10 text-lg">
                      🔒
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-white">
                        Secure Payments
                      </p>
                      <p className="mt-1 text-[10px] text-gray-400">
                        Payment protection throughout projects.
                      </p>
                    </div>
                  </div>

                  {/* Feature 4 */}
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-400/20 bg-blue-500/10 text-lg">
                      ✨
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-white">
                        AI-Powered Matching
                      </p>
                      <p className="mt-1 text-[10px] text-gray-400">
                        Find relevant projects and skilled talent.
                      </p>
                    </div>
                  </div>

                  {/* Feature 5 */}
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-400/20 bg-blue-500/10 text-lg">
                      ⭐
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-white">
                        Ratings & Reviews
                      </p>
                      <p className="mt-1 text-[10px] text-gray-400">
                        Build trust through work and feedback.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="my-7 h-px bg-gradient-to-r from-blue-400/30 via-white/10 to-transparent" />

              {/* Bottom Message */}
              <div className="mt-7 rounded-xl border border-blue-400/15 bg-blue-500/[0.06] p-4">
                <p className="text-xs font-semibold text-blue-300">
                  Need quick assistance?
                </p>
                <p className="mt-2 text-[10px] leading-5 text-gray-400">
                  Send us a message and our support team will get back to you.
                </p>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="p-7 md:p-9">
            <h2 className="text-xl font-semibold">Send Us a Message</h2>

            <p className="mt-2 text-[11px] text-gray-500">
              Fill in the details below to get in touch.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div>
                <label className={labelClass}>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Your Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows="4"
                  className={`${inputClass} resize-none`}
                  required
                />
              </div>

              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-700 py-3 text-xs font-semibold text-white shadow-lg shadow-blue-900/30 transition duration-300 hover:-translate-y-0.5 hover:shadow-blue-500/30"
              >
                Send Message
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
