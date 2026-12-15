
import { useState } from "react";
import { Link } from "react-router-dom";

function FreelancerProfile() {
  const [activeTab, setActiveTab] = useState("Overview");

  const skills = [
    "Java",
    "Spring Boot",
    "Hibernate",
    "React.js",
    "JavaScript",
    "MySQL",
    "REST API",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "Git",
    "GitHub",
  ];

  const projects = [
    {
      title: "Freelance Marketplace",
      category: "Full Stack Development",
      description:
        "A freelance platform where clients can post projects and freelancers can submit proposals and manage contracts.",
      technologies: ["React", "Spring Boot", "MySQL"],
      github: "https://github.com/",
      live: "https://example.com",
      icon: "💻",
    },
    {
      title: "Library Management System",
      category: "Backend Development",
      description:
        "A library management application to manage books, students, issue records and book returns.",
      technologies: ["Java", "Spring Boot", "MySQL"],
      github: "https://github.com/",
      live: "https://example.com",
      icon: "📚",
    },
    {
      title: "E-commerce Website",
      category: "Web Development",
      description:
        "An online shopping platform with product browsing, user authentication and order management.",
      technologies: ["React", "Java", "MySQL"],
      github: "https://github.com/",
      live: "https://example.com",
      icon: "🛒",
    },
  ];

  const experiences = [
    {
      role: "Java Developer Intern",
      company: "ABC Technologies",
      type: "Internship",
      duration: "Jan 2025 – Jun 2025",
      location: "Pune, India",
      description:
        "Worked on backend development, REST API integration and database management.",
      skills: ["Java", "Spring Boot", "MySQL"],
    },
    {
      role: "Junior Web Developer",
      company: "XYZ Solutions",
      type: "Full-time",
      duration: "Jul 2025 – Present",
      location: "Remote",
      description:
        "Developing web applications and building responsive user interfaces.",
      skills: ["React", "JavaScript", "REST API"],
    },
  ];

  const certifications = [
    {
      name: "Java Programming Certification",
      issuer: "Oracle Academy",
      date: "March 2025",
      credential: "JAVA-2025-001",
    },
    {
      name: "Full Stack Web Development",
      issuer: "ABC Learning",
      date: "August 2025",
      credential: "FSWD-2025-012",
    },
  ];

  const reviews = [
    {
      name: "Rahul Sharma",
      role: "Project Client",
      rating: 5,
      comment:
        "Excellent communication and quality work. Delivered the project on time.",
      initials: "RS",
    },
    {
      name: "Priya Mehta",
      role: "Startup Founder",
      rating: 5,
      comment:
        "Very professional developer. Understood the requirements and provided great results.",
      initials: "PM",
    },
  ];

  const navItems = [
    "Overview",
    "Portfolio",
    "Experience",
    "Education",
    "Certifications",
    "Reviews",
  ];

  const sectionIds = {
    Overview: "overview",
    Portfolio: "portfolio",
    Experience: "experience",
    Education: "education",
    Certifications: "certifications",
    Reviews: "reviews",
  };

  const scrollToSection = (tab) => {
    setActiveTab(tab);
    document.getElementById(sectionIds[tab])?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const sectionClass =
    "scroll-mt-28 rounded-2xl border border-blue-400/15 bg-[#0c1225]/80 p-6 shadow-[0_0_35px_rgba(37,99,235,0.05)] backdrop-blur-xl md:p-7";

  const headingClass =
    "text-lg font-semibold tracking-tight text-white";

//   const mutedClass = "text-xs leading-6 text-gray-400";

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050509] px-4 pb-16 pt-28 text-white md:px-8">

      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-40 top-10 h-[450px] w-[450px] rounded-full bg-blue-700/15 blur-[150px]" />
        <div className="absolute -right-40 top-[40%] h-[450px] w-[450px] rounded-full bg-indigo-700/15 blur-[150px]" />
      </div>

      {/* GRID */}
      <div
        className="pointer-events-none fixed inset-0 opacity-15"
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

      <div className="relative z-10 mx-auto max-w-[1090px]">

        {/* PAGE HEADING */}
        <div className="mb-7">
          <p className="text-[10px] font-semibold uppercase tracking-[3px] text-blue-400">
            Freelancer Workspace
          </p>
          <h1 className="mt-2 text-2xl font-bold md:text-3xl font-outfit1 ">
            My <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-600 bg-clip-text text-transparent">Profile.</span>
          </h1>
          <p className="mt-2 text-xs text-gray-400">
            Showcase your skills, experience and professional achievements.
          </p>
        </div>

        {/* PROFILE HEADER */}
        <section className="relative overflow-hidden rounded-2xl border border-blue-400/20 bg-gradient-to-br from-[#101d3b] to-[#0b1020] p-6 shadow-[0_0_50px_rgba(37,99,235,0.10)] md:p-8">

          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-blue-500/15 blur-[100px]" />

          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

              {/* PROFILE IMAGE */}
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-blue-400/30 bg-gradient-to-br from-blue-500/30 to-indigo-700/30 text-4xl shadow-lg shadow-blue-900/30">
                👨‍💻
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-2xl font-bold font-outfit1 ">Alex Morgan</h2>
                  <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-2 py-1 text-[9px] font-semibold text-blue-300">
                    VERIFIED
                  </span>
                </div>

                <p className="mt-1 text-sm text-blue-300">
                  Full Stack Java Developer
                </p>

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[10px] text-gray-400">
                  <span>📍 Pune, India</span>
                  <span>💼 2+ Years Experience</span>
                  <span>🌐 Remote</span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <span className="flex items-center gap-1 text-xs text-amber-400">
                    ★★★★★ <span className="text-gray-300">5.0 (12 reviews)</span>
                  </span>
                  <span className="text-[10px] text-gray-500">
                    15 Projects Completed
                  </span>
                </div>
              </div>
            </div>

            {/* PROFILE ACTIONS */}
            <div className="flex flex-wrap gap-2">
              <Link
                to="/freelancer/edit-profile"
                className="rounded-lg border border-blue-400/30 bg-blue-500/10 px-4 py-2.5 text-xs font-semibold text-blue-300 transition hover:bg-blue-500/20"
              >
                ✎ Edit Profile
              </Link>

              <button
                onClick={() => window.print()}
                className="rounded-lg bg-gradient-to-r from-blue-500 to-indigo-700 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-900/30 transition hover:-translate-y-0.5"
              >
                ↓ Download Profile
              </button>
            </div>

          </div>

          {/* PROFILE STATS */}
          <div className="relative mt-8 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 md:grid-cols-4">

            {[
              ["15", "Projects Completed"],
              ["12", "Client Reviews"],
              ["12", "Skills Listed"],
              ["98%", "Profile Strength"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-xl border border-white/5 bg-white/[0.03] p-3 text-center">
                <p className="text-xl font-bold text-blue-300">{value}</p>
                <p className="mt-1 text-[10px] text-gray-500">{label}</p>
              </div>
            ))}

          </div>
        </section>

        {/* PROFILE NAVIGATION */}
        <div className="sticky top-[75px] z-30 my-6 overflow-x-auto rounded-xl border border-white/10 bg-[#0c1225]/95 p-2 shadow-xl backdrop-blur-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex min-w-max gap-1">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`rounded-lg px-4 py-2.5 text-[11px] font-medium transition ${
                  activeTab === item
                    ? "bg-blue-500/20 text-blue-300 shadow-inner shadow-blue-500/10"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">

          {/* OVERVIEW */}
          <section id="overview" className={sectionClass}>
            <div className="flex items-center justify-between">
              <h2 className={headingClass}>About Me</h2>
              <span className="text-lg text-blue-400">✦</span>
            </div>

            <p className="mt-4 text-xs leading-7 text-gray-300">
              I am a passionate Full Stack Java Developer interested in
              building scalable web applications and modern digital
              experiences. I work with Java, Spring Boot, React and MySQL
              to develop secure backend systems and responsive frontend
              interfaces. I enjoy solving problems, learning new
              technologies and collaborating with clients to turn ideas
              into working products.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["Professional Title", "Full Stack Java Developer"],
                ["Experience", "2+ Years"],
                ["Availability", "Available for work"],
                ["Hourly Rate", "$20 / hour"],
                ["Work Preference", "Remote / Hybrid"],
                ["Languages", "English, Hindi, Marathi"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-white/5 bg-white/[0.03] p-3">
                  <p className="text-[10px] text-gray-500">{label}</p>
                  <p className="mt-1 text-xs font-medium text-gray-200">{value}</p>
                </div>
              ))}
            </div>

            {/* SKILLS */}
            <div className="mt-7">
              <h3 className="text-sm font-semibold text-white">Technical Skills</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-blue-400/15 bg-blue-500/[0.08] px-3 py-2 text-[10px] font-medium text-blue-200 transition hover:border-blue-400/40 hover:bg-blue-500/15"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* SOCIAL LINKS */}
            <div className="mt-7 border-t border-white/10 pt-6">
              <h3 className="text-sm font-semibold">Professional Links</h3>

              <div className="mt-4 flex flex-wrap gap-3">
                {[
                  ["LinkedIn", "https://linkedin.com/", "in"],
                  ["GitHub", "https://github.com/", "GH"],
                  ["Portfolio", "https://example.com", "↗"],
                  ["GitLab", "https://gitlab.com/", "GL"],
                ].map(([name, url, icon]) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-[10px] text-gray-300 transition hover:border-blue-400/30 hover:text-blue-300"
                  >
                    <span className="font-bold text-blue-400">{icon}</span>
                    {name}
                    <span>↗</span>
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* PORTFOLIO */}
          <section id="portfolio" className={sectionClass}>
            <div className="flex items-center justify-between">
              <div>
                <h2 className={headingClass}>Portfolio Projects</h2>
                <p className="mt-1 text-[10px] text-gray-500">
                  A showcase of my recent work.
                </p>
              </div>
              <span className="text-[10px] text-blue-300">03 Projects</span>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <div
                  key={project.title}
                  className="group overflow-hidden rounded-xl border border-white/10 bg-[#101a35]/70 transition duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:shadow-lg hover:shadow-blue-900/20"
                >
                  <div className="flex h-32 items-center justify-center bg-gradient-to-br from-blue-950 to-[#11152d] text-5xl">
                    {project.icon}
                  </div>

                  <div className="p-4">
                    <p className="text-[9px] uppercase tracking-wider text-blue-400">
                      {project.category}
                    </p>
                    <h3 className="mt-2 text-sm font-semibold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2 min-h-[65px] text-[10px] leading-5 text-gray-400">
                      {project.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="rounded-md bg-blue-500/10 px-2 py-1 text-[9px] text-blue-300">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex gap-4 border-t border-white/10 pt-3">
                      <a href={project.github} target="_blank" rel="noreferrer" className="text-[10px] text-gray-400 hover:text-blue-300">
                        GitHub ↗
                      </a>
                      <a href={project.live} target="_blank" rel="noreferrer" className="text-[10px] text-gray-400 hover:text-blue-300">
                        Live Demo ↗
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* EXPERIENCE */}
          <section id="experience" className={sectionClass}>
            <h2 className={headingClass}>Work Experience & Internships</h2>

            <div className="mt-6 space-y-6">
              {experiences.map((exp) => (
                <div key={exp.role} className="relative border-l border-blue-400/30 pl-6">
                  <div className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full border-2 border-blue-400 bg-[#0c1225]" />

                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold">{exp.role}</h3>
                      <p className="mt-1 text-xs text-blue-300">{exp.company}</p>
                    </div>
                    <span className="rounded-md border border-blue-400/20 bg-blue-500/10 px-2 py-1 text-[9px] text-blue-300">
                      {exp.type}
                    </span>
                  </div>

                  <p className="mt-2 text-[10px] text-gray-500">
                    {exp.duration} · {exp.location}
                  </p>
                  <p className="mt-3 text-[11px] leading-6 text-gray-400">
                    {exp.description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span key={skill} className="text-[9px] text-gray-400">
                        #{skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

         

          {/* CERTIFICATIONS */}
          <section id="certifications" className={sectionClass}>
            <h2 className={headingClass}>Certifications</h2>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {certifications.map((cert) => (
                <div key={cert.credential} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-xl">
                      🏅
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold">{cert.name}</h3>
                      <p className="mt-1 text-[10px] text-blue-300">{cert.issuer}</p>
                    </div>
                  </div>
                  <div className="mt-4 border-t border-white/10 pt-3">
                    <p className="text-[10px] text-gray-500">
                      Issued: {cert.date}
                    </p>
                    <p className="mt-1 text-[9px] text-gray-600">
                      Credential ID: {cert.credential}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

         
          {/* REVIEWS */}
          <section id="reviews" className={sectionClass}>
            <div className="flex items-center justify-between">
              <h2 className={headingClass}>Client Reviews</h2>
              <span className="text-xs text-amber-400">★ 5.0 / 5.0</span>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {reviews.map((review) => (
                <div key={review.initials} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="text-sm text-amber-400">
                    {"★".repeat(review.rating)}
                  </div>
                  <p className="mt-3 text-[11px] leading-6 text-gray-300">
                    "{review.comment}"
                  </p>
                  <div className="mt-4 flex items-center gap-3 border-t border-white/10 pt-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-500/15 text-[10px] font-bold text-blue-300">
                      {review.initials}
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold">{review.name}</p>
                      <p className="mt-1 text-[9px] text-gray-500">{review.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* BOTTOM */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 rounded-xl border border-blue-400/15 bg-blue-500/[0.05] p-5 sm:flex-row">
          <div>
            <h3 className="text-sm font-semibold">Ready for your next project?</h3>
            <p className="mt-1 text-[10px] text-gray-400">
              Keep your profile updated to attract better opportunities.
            </p>
          </div>
          <Link
            to="/projects"
            className="rounded-lg bg-gradient-to-r from-blue-500 to-indigo-700 px-5 py-2.5 text-xs font-semibold text-white transition hover:-translate-y-0.5"
          >
            Explore Projects →
          </Link>
        </div>

      </div>
    </main>
  );
}

export default FreelancerProfile;
