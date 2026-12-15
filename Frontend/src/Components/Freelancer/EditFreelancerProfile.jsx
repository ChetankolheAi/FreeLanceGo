
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  UserRound,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Award,
  FolderKanban,

  Plus,
  X,
  Camera,
  Save,
  Trash2,

  Clock3,

  CheckCircle2,
} from "lucide-react";

function EditFreelancerProfile() {
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState("personal");
  const [profileImage, setProfileImage] = useState("");

  const [profile, setProfile] = useState({
    fullName: "Alex Morgan",
    email: "alex.morgan@example.com",
    phone: "+91 98765 43210",
    title: "Full Stack Java Developer",
    location: "Pune, India",
    experience: "2",
    hourlyRate: "20",
    availability: "AVAILABLE",
    workPreference: "REMOTE",
    languages: "English, Hindi, Marathi",
    about:
      "I am a passionate Full Stack Java Developer interested in building scalable web applications and modern digital experiences. I work with Java, Spring Boot, React and MySQL to develop secure backend systems and responsive frontend interfaces.",
    linkedin: "https://linkedin.com/",
    github: "https://github.com/",
    portfolio: "https://example.com",
    gitlab: "https://gitlab.com/",
  });

  const [skills, setSkills] = useState([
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
  ]);

  const [newSkill, setNewSkill] = useState("");

  const [experiences, setExperiences] = useState([
    {
      role: "Java Developer Intern",
      company: "ABC Technologies",
      type: "Internship",
      duration: "Jan 2025 – Jun 2025",
      location: "Pune, India",
      description:
        "Worked on backend development, REST API integration and database management.",
    },
    {
      role: "Junior Web Developer",
      company: "XYZ Solutions",
      type: "Full-time",
      duration: "Jul 2025 – Present",
      location: "Remote",
      description:
        "Developing web applications and building responsive user interfaces.",
    },
  ]);

  const [education, setEducation] = useState([
    {
      college: "ABC Institute of Technology",
      degree: "Bachelor of Engineering - Computer Engineering",
      from: "2021",
      to: "2025",
      description: "Graduated in Computer Engineering.",
    },
  ]);

  const [certifications, setCertifications] = useState([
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
  ]);

  const [projects, setProjects] = useState([
    {
      title: "Freelance Marketplace",
      category: "Full Stack Development",
      description:
        "A freelance platform where clients can post projects and freelancers can submit proposals and manage contracts.",
      technologies: "React, Spring Boot, MySQL",
      github: "https://github.com/",
      live: "https://example.com",
    },
    {
      title: "Library Management System",
      category: "Backend Development",
      description:
        "A library management application to manage books, students, issue records and book returns.",
      technologies: "Java, Spring Boot, MySQL",
      github: "https://github.com/",
      live: "https://example.com",
    },
  ]);

  const [saved, setSaved] = useState(false);

  const sections = [
    { id: "personal", label: "Personal Info", icon: UserRound },
    { id: "professional", label: "Professional", icon: BriefcaseBusiness },
    { id: "skills", label: "Skills & Links", icon: Code2 },
    { id: "experience", label: "Experience", icon: Clock3 },
    { id: "education", label: "Education", icon: GraduationCap },
    { id: "certifications", label: "Certifications", icon: Award },
    { id: "projects", label: "Portfolio", icon: FolderKanban },
  ];

  const updateProfile = (e) => {
    const { name, value } = e.target;
    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const addSkill = () => {
    const value = newSkill.trim();

    if (
      value &&
      !skills.some((skill) => skill.toLowerCase() === value.toLowerCase()) &&
      skills.length < 30
    ) {
      setSkills((previous) => [...previous, value]);
      setNewSkill("");
    }
  };

  const removeSkill = (skillToRemove) => {
    setSkills((previous) =>
      previous.filter((skill) => skill !== skillToRemove)
    );
  };

  const updateArrayItem = (setter, index, field, value) => {
    setter((previous) =>
      previous.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  };

  const addExperience = () => {
    setExperiences((previous) => [
      ...previous,
      {
        role: "",
        company: "",
        type: "Full-time",
        duration: "",
        location: "",
        description: "",
      },
    ]);
  };

  const addEducation = () => {
    setEducation((previous) => [
      ...previous,
      {
        college: "",
        degree: "",
        from: "",
        to: "",
        description: "",
      },
    ]);
  };

  const addCertification = () => {
    setCertifications((previous) => [
      ...previous,
      {
        name: "",
        issuer: "",
        date: "",
        credential: "",
      },
    ]);
  };

  const addProject = () => {
    setProjects((previous) => [
      ...previous,
      {
        title: "",
        category: "",
        description: "",
        technologies: "",
        github: "",
        live: "",
      },
    ]);
  };

  const removeItem = (setter, index) => {
    setter((previous) => previous.filter((_, i) => i !== index));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedProfile = {
      ...profile,
      skills,
      experiences,
      education,
      certifications,
      projects,
      profileImage,
    };

    console.log("Updated Freelancer Profile:", updatedProfile);

    setSaved(true);
    window.scrollTo({ top: 0, behavior: "smooth" });

    setTimeout(() => {
      navigate("/freelancer/profile");
    }, 1200);
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-white/10 bg-[#080d1b] px-4 py-3 text-xs text-white outline-none transition placeholder:text-gray-600 focus:border-blue-400/50 focus:ring-2 focus:ring-blue-500/10";

  const labelClass =
    "text-[11px] font-medium text-gray-300";

  const cardClass =
    "scroll-mt-28 rounded-2xl border border-blue-400/15 bg-[#0c1225]/80 p-5 shadow-[0_0_35px_rgba(37,99,235,0.05)] backdrop-blur-xl md:p-7";

  const sectionHeading = (title, description, Icon) => (
    <div className="mb-6 flex items-center gap-3 border-b border-white/10 pb-5">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
        <Icon size={19} />
      </div>
      <div>
        <h2 className="text-base font-semibold text-white">{title}</h2>
        <p className="mt-1 text-[10px] text-gray-500">{description}</p>
      </div>
    </div>
  );

  const inputField = (label, name, placeholder, type = "text") => (
    <div>
      <label className={labelClass}>{label}</label>
      <input
        type={type}
        name={name}
        value={profile[name]}
        onChange={updateProfile}
        placeholder={placeholder}
        className={inputClass}
      />
    </div>
  );

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050509] px-4 pb-16 pt-28 font-outfit text-white md:px-8">

      {/* BACKGROUND */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-40 top-10 h-[450px] w-[450px] rounded-full bg-blue-700/15 blur-[150px]" />
        <div className="absolute -right-40 top-[40%] h-[450px] w-[450px] rounded-full bg-indigo-700/15 blur-[150px]" />
      </div>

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

        {/* PAGE HEADER */}
        <div className="mb-7">
          <Link
            to="/freelancer/profile"
            className="mb-5 inline-flex items-center gap-2 text-xs text-gray-400 transition hover:text-blue-300"
          >
            <ArrowLeft size={14} />
            Back to Profile
          </Link>

          <p className="text-[10px] font-semibold uppercase tracking-[3px] text-blue-400">
            Freelancer Workspace
          </p>

          <h1 className="mt-2 text-2xl font-bold md:text-3xl">
            Edit <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-600 bg-clip-text text-transparent">Profile.</span>
          </h1>

          <p className="mt-2 text-xs text-gray-400">
            Update your professional information and make your profile stand out.
          </p>
        </div>

        {/* SUCCESS MESSAGE */}
        {saved && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-green-400/20 bg-green-500/10 p-4 text-sm text-green-300">
            <CheckCircle2 size={18} />
            Profile details validated! Redirecting to your profile...
          </div>
        )}

        <form onSubmit={handleSubmit}>

          {/* PROFILE COMPLETION HEADER */}
          <div className="mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-blue-400/20 bg-gradient-to-br from-[#101d3b] to-[#0b1020] p-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-white">
                Make your profile stand out
              </p>
              <p className="mt-1 text-[10px] text-gray-400">
                Keep your information accurate to attract better opportunities.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-blue-300">
              <CheckCircle2 size={16} />
              Profile Editor
            </div>
          </div>

          {/* SECTION NAVIGATION */}
          <div className="sticky top-[75px] z-30 mb-6 overflow-x-auto rounded-xl border border-white/10 bg-[#0c1225]/95 p-2 shadow-xl backdrop-blur-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex min-w-max gap-1">
              {sections.map((section) => {
                const Icon = section.icon;

                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => {
                      setActiveSection(section.id);
                      document.getElementById(section.id)?.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                    }}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-[10px] transition ${
                      activeSection === section.id
                        ? "bg-blue-500/20 text-blue-300"
                        : "text-gray-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <Icon size={14} />
                    {section.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-6">

            {/* PERSONAL INFORMATION */}
            <section id="personal" className={cardClass}>
              {sectionHeading(
                "Personal Information",
                "Your basic profile and contact details.",
                UserRound
              )}

              <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center">

                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-blue-400/30 bg-gradient-to-br from-blue-500/20 to-indigo-700/30 text-3xl">
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Profile preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    "👨‍💻"
                  )}

                  <label className="absolute bottom-1 right-1 flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-black/80 text-white transition hover:bg-blue-600">
                    <Camera size={13} />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                </div>

                <div>
                  <p className="text-xs font-semibold text-white">
                    Profile Photo
                  </p>
                  <p className="mt-1 text-[10px] text-gray-500">
                    Choose a professional photo for your profile.
                  </p>
                  <p className="mt-2 text-[9px] text-gray-600">
                    JPG, PNG or WEBP
                  </p>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {inputField("Full Name", "fullName", "Enter your name")}
                {inputField("Email Address", "email", "Enter email", "email")}
                {inputField("Phone Number", "phone", "Enter phone number")}
                {inputField("Location", "location", "City, Country")}
              </div>
            </section>

            {/* PROFESSIONAL INFORMATION */}
            <section id="professional" className={cardClass}>
              {sectionHeading(
                "Professional Information",
                "Tell clients what you do and how you work.",
                BriefcaseBusiness
              )}

              <div className="space-y-5">
                {inputField(
                  "Professional Title",
                  "title",
                  "e.g. Full Stack Java Developer"
                )}

                <div>
                  <label className={labelClass}>About Me</label>
                  <textarea
                    name="about"
                    value={profile.about}
                    onChange={updateProfile}
                    rows={5}
                    placeholder="Write about your skills, experience and work..."
                    className={`${inputClass} resize-y leading-6`}
                  />
                  <p className="mt-1 text-right text-[9px] text-gray-600">
                    {profile.about.length} characters
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  {inputField(
                    "Years of Experience",
                    "experience",
                    "e.g. 2",
                    "number"
                  )}

                  {inputField(
                    "Hourly Rate (USD)",
                    "hourlyRate",
                    "e.g. 20",
                    "number"
                  )}

                  <div>
                    <label className={labelClass}>Availability</label>
                    <select
                      name="availability"
                      value={profile.availability}
                      onChange={updateProfile}
                      className={inputClass}
                    >
                      <option value="AVAILABLE">Available for Work</option>
                      <option value="BUSY">Currently Busy</option>
                      <option value="UNAVAILABLE">Unavailable</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Work Preference</label>
                    <select
                      name="workPreference"
                      value={profile.workPreference}
                      onChange={updateProfile}
                      className={inputClass}
                    >
                      <option value="REMOTE">Remote</option>
                      <option value="HYBRID">Hybrid</option>
                      <option value="ONSITE">On-site</option>
                      <option value="ANY">Any</option>
                    </select>
                  </div>

                  {inputField(
                    "Languages",
                    "languages",
                    "English, Hindi, Marathi"
                  )}
                </div>
              </div>
            </section>

            {/* SKILLS AND LINKS */}
            <section id="skills" className={cardClass}>
              {sectionHeading(
                "Skills & Professional Links",
                "Showcase your technical expertise and online presence.",
                Code2
              )}

              <label className={labelClass}>Technical Skills</label>

              <div className="mt-3 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="flex items-center gap-2 rounded-lg border border-blue-400/20 bg-blue-500/10 px-3 py-2 text-[10px] text-blue-200"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      className="text-gray-500 transition hover:text-red-400"
                      aria-label={`Remove ${skill}`}
                    >
                      <X size={12} />
                    </button>
                  </span>
                ))}
              </div>

              <div className="mt-4 flex gap-2">
                <input
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addSkill();
                    }
                  }}
                  placeholder="Add a skill..."
                  className={`${inputClass} mt-0`}
                />

                <button
                  type="button"
                  onClick={addSkill}
                  disabled={!newSkill.trim() || skills.length >= 30}
                  className="flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-700 px-4 text-xs font-semibold text-white transition hover:brightness-110 disabled:opacity-40"
                >
                  <Plus size={15} />
                  Add
                </button>
              </div>

              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {inputField("LinkedIn URL", "linkedin", "https://linkedin.com/")}
                {inputField("GitHub URL", "github", "https://github.com/")}
                {inputField("Portfolio URL", "portfolio", "https://yourportfolio.com")}
                {inputField("GitLab URL", "gitlab", "https://gitlab.com/")}
              </div>
            </section>

            {/* EXPERIENCE */}
            <section id="experience" className={cardClass}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                {sectionHeading(
                  "Work Experience",
                  "Add your professional experience and internships.",
                  Clock3
                )}

                <button
                  type="button"
                  onClick={addExperience}
                  className="mb-5 flex items-center gap-2 rounded-lg border border-blue-400/25 bg-blue-500/10 px-3 py-2 text-[10px] text-blue-300 transition hover:bg-blue-500/20"
                >
                  <Plus size={13} />
                  Add Experience
                </button>
              </div>

              <div className="space-y-5">
                {experiences.map((exp, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-white/10 bg-[#080d1b] p-4"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <p className="text-xs font-semibold text-blue-300">
                        Experience #{index + 1}
                      </p>

                      <button
                        type="button"
                        onClick={() => removeItem(setExperiences, index)}
                        className="rounded-lg p-2 text-gray-500 transition hover:bg-red-500/10 hover:text-red-400"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      {[
                        ["Job Title", "role", "e.g. Java Developer"],
                        ["Company", "company", "Company name"],
                        ["Duration", "duration", "Jan 2025 – Jun 2025"],
                        ["Location", "location", "Pune / Remote"],
                      ].map(([label, field, placeholder]) => (
                        <div key={field}>
                          <label className={labelClass}>{label}</label>
                          <input
                            value={exp[field]}
                            onChange={(e) =>
                              updateArrayItem(
                                setExperiences,
                                index,
                                field,
                                e.target.value
                              )
                            }
                            placeholder={placeholder}
                            className={inputClass}
                          />
                        </div>
                      ))}

                      <div>
                        <label className={labelClass}>Employment Type</label>
                        <select
                          value={exp.type}
                          onChange={(e) =>
                            updateArrayItem(
                              setExperiences,
                              index,
                              "type",
                              e.target.value
                            )
                          }
                          className={inputClass}
                        >
                          <option>Full-time</option>
                          <option>Part-time</option>
                          <option>Internship</option>
                          <option>Freelance</option>
                          <option>Contract</option>
                        </select>
                      </div>
                    </div>

                    <div className="mt-4">
                      <label className={labelClass}>Description</label>
                      <textarea
                        rows={3}
                        value={exp.description}
                        onChange={(e) =>
                          updateArrayItem(
                            setExperiences,
                            index,
                            "description",
                            e.target.value
                          )
                        }
                        placeholder="Describe your responsibilities..."
                        className={`${inputClass} resize-y`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* EDUCATION */}
            <section id="education" className={cardClass}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                {sectionHeading(
                  "Education",
                  "Add your academic qualifications.",
                  GraduationCap
                )}

                <button
                  type="button"
                  onClick={addEducation}
                  className="mb-5 flex items-center gap-2 rounded-lg border border-blue-400/25 bg-blue-500/10 px-3 py-2 text-[10px] text-blue-300 transition hover:bg-blue-500/20"
                >
                  <Plus size={13} />
                  Add Education
                </button>
              </div>

              <div className="space-y-5">
                {education.map((item, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-white/10 bg-[#080d1b] p-4"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <p className="text-xs font-semibold text-blue-300">
                        Education #{index + 1}
                      </p>

                      <button
                        type="button"
                        onClick={() => removeItem(setEducation, index)}
                        className="rounded-lg p-2 text-gray-500 transition hover:bg-red-500/10 hover:text-red-400"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      {[
                        ["College / University", "college"],
                        ["Degree", "degree"],
                        ["From Year", "from"],
                        ["To Year", "to"],
                      ].map(([label, field]) => (
                        <div key={field}>
                          <label className={labelClass}>{label}</label>
                          <input
                            value={item[field]}
                            onChange={(e) =>
                              updateArrayItem(
                                setEducation,
                                index,
                                field,
                                e.target.value
                              )
                            }
                            placeholder={label}
                            className={inputClass}
                          />
                        </div>
                      ))}
                    </div>

                    <div className="mt-4">
                      <label className={labelClass}>Description</label>
                      <textarea
                        rows={2}
                        value={item.description}
                        onChange={(e) =>
                          updateArrayItem(
                            setEducation,
                            index,
                            "description",
                            e.target.value
                          )
                        }
                        placeholder="Additional details..."
                        className={`${inputClass} resize-y`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* CERTIFICATIONS */}
            <section id="certifications" className={cardClass}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                {sectionHeading(
                  "Certifications",
                  "Showcase your certifications and credentials.",
                  Award
                )}

                <button
                  type="button"
                  onClick={addCertification}
                  className="mb-5 flex items-center gap-2 rounded-lg border border-blue-400/25 bg-blue-500/10 px-3 py-2 text-[10px] text-blue-300 transition hover:bg-blue-500/20"
                >
                  <Plus size={13} />
                  Add Certificate
                </button>
              </div>

              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-white/10 bg-[#080d1b] p-4"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <p className="text-xs font-semibold text-blue-300">
                        Certificate #{index + 1}
                      </p>

                      <button
                        type="button"
                        onClick={() =>
                          removeItem(setCertifications, index)
                        }
                        className="rounded-lg p-2 text-gray-500 transition hover:bg-red-500/10 hover:text-red-400"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      {[
                        ["Certificate Name", "name"],
                        ["Issuing Organization", "issuer"],
                        ["Issue Date", "date"],
                        ["Credential ID", "credential"],
                      ].map(([label, field]) => (
                        <div key={field}>
                          <label className={labelClass}>{label}</label>
                          <input
                            value={cert[field]}
                            onChange={(e) =>
                              updateArrayItem(
                                setCertifications,
                                index,
                                field,
                                e.target.value
                              )
                            }
                            placeholder={label}
                            className={inputClass}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* PORTFOLIO */}
            <section id="projects" className={cardClass}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                {sectionHeading(
                  "Portfolio Projects",
                  "Highlight projects that demonstrate your abilities.",
                  FolderKanban
                )}

                <button
                  type="button"
                  onClick={addProject}
                  className="mb-5 flex items-center gap-2 rounded-lg border border-blue-400/25 bg-blue-500/10 px-3 py-2 text-[10px] text-blue-300 transition hover:bg-blue-500/20"
                >
                  <Plus size={13} />
                  Add Project
                </button>
              </div>

              <div className="space-y-5">
                {projects.map((project, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-white/10 bg-[#080d1b] p-4"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <p className="text-xs font-semibold text-blue-300">
                        Project #{index + 1}
                      </p>

                      <button
                        type="button"
                        onClick={() => removeItem(setProjects, index)}
                        className="rounded-lg p-2 text-gray-500 transition hover:bg-red-500/10 hover:text-red-400"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      {[
                        ["Project Title", "title"],
                        ["Category", "category"],
                        ["Technologies (comma separated)", "technologies"],
                        ["GitHub URL", "github"],
                        ["Live Demo URL", "live"],
                      ].map(([label, field]) => (
                        <div key={field}>
                          <label className={labelClass}>{label}</label>
                          <input
                            value={project[field]}
                            onChange={(e) =>
                              updateArrayItem(
                                setProjects,
                                index,
                                field,
                                e.target.value
                              )
                            }
                            placeholder={label}
                            className={inputClass}
                          />
                        </div>
                      ))}
                    </div>

                    <div className="mt-4">
                      <label className={labelClass}>Project Description</label>
                      <textarea
                        rows={3}
                        value={project.description}
                        onChange={(e) =>
                          updateArrayItem(
                            setProjects,
                            index,
                            "description",
                            e.target.value
                          )
                        }
                        placeholder="Describe your project..."
                        className={`${inputClass} resize-y`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

          </div>

          {/* BOTTOM ACTIONS */}
          <div className="sticky bottom-3 z-30 mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#101225]/95 p-4 shadow-2xl backdrop-blur-2xl">

            <Link
              to="/freelancer/profile"
              className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-3 text-xs text-gray-400 transition hover:bg-white/5 hover:text-white"
            >
              <ArrowLeft size={14} />
              Cancel
            </Link>

            <button
              type="submit"
              className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-700 px-6 py-3 text-xs font-semibold text-white shadow-lg shadow-blue-900/30 transition hover:-translate-y-0.5 hover:shadow-blue-700/30"
            >
              <Save size={15} />
              Save Changes
            </button>

          </div>

        </form>

        <p className="mt-5 text-center text-[10px] text-gray-600">
          Keep your profile updated to make a great impression on clients.
        </p>

      </div>
    </main>
  );
}

export default EditFreelancerProfile;
