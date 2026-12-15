
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  BriefcaseBusiness,
  Clock3,
  CalendarDays,

  Bookmark,
  BookmarkCheck,
  ArrowUpRight,
  Star,
  MapPin,
  SlidersHorizontal,
  Sparkles,

  Code2,
  Palette,
  Globe,
  Database,
  Smartphone,
  X,
  Eye,

  RotateCcw,
} from "lucide-react";

const initialProjects = [
  {
    id: 101,
    title: "Full Stack E-commerce Website Development",
    category: "Web Development",
    description:
      "Looking for an experienced developer to build a modern e-commerce platform with product management, shopping cart, payment integration, user authentication, and an admin dashboard.",
    budgetType: "FIXED",
    minBudget: 35000,
    maxBudget: 50000,
    duration: "30 Days",
    experience: "Intermediate",
    proposals: 12,
    posted: "2026-12-15",
    deadline: "2027-01-15",
    client: "Morgan Technologies",
    clientRating: 4.9,
    clientReviews: 18,
    location: "India",
    skills: ["React", "Spring Boot", "Java", "MySQL", "REST API"],
    featured: true,
  },
  {
    id: 102,
    title: "Mobile Application UI/UX Design",
    category: "UI/UX Design",
    description:
      "Need a creative UI/UX designer to design a clean and modern mobile application. Deliverables include wireframes, high-fidelity screens, user flows, and an interactive Figma prototype.",
    budgetType: "FIXED",
    minBudget: 20000,
    maxBudget: 30000,
    duration: "20 Days",
    experience: "Intermediate",
    proposals: 18,
    posted: "2026-12-14",
    deadline: "2027-01-05",
    client: "NextGen Solutions",
    clientRating: 4.8,
    clientReviews: 24,
    location: "Mumbai, India",
    skills: ["Figma", "UI Design", "UX Research", "Prototyping"],
    featured: false,
  },
  {
    id: 103,
    title: "Spring Boot REST API Development",
    category: "Backend Development",
    description:
      "We need a Java backend developer to build secure REST APIs for an existing application. Experience with Spring Boot, Hibernate, MySQL, JWT authentication, and Swagger is preferred.",
    budgetType: "FIXED",
    minBudget: 15000,
    maxBudget: 22000,
    duration: "15 Days",
    experience: "Intermediate",
    proposals: 9,
    posted: "2026-12-14",
    deadline: "2027-01-10",
    client: "TechBridge Pvt Ltd",
    clientRating: 4.7,
    clientReviews: 12,
    location: "Remote",
    skills: ["Java", "Spring Boot", "Hibernate", "MySQL", "JWT"],
    featured: true,
  },
  {
    id: 104,
    title: "React Frontend Developer Required",
    category: "Web Development",
    description:
      "Looking for a frontend developer to create responsive dashboards and reusable React components. The developer should have a good understanding of API integration and modern CSS.",
    budgetType: "HOURLY",
    minBudget: 500,
    maxBudget: 900,
    duration: "2 Months",
    experience: "Entry Level",
    proposals: 21,
    posted: "2026-12-13",
    deadline: "2027-01-20",
    client: "Digital Works",
    clientRating: 4.6,
    clientReviews: 9,
    location: "Remote",
    skills: ["React", "JavaScript", "Tailwind CSS", "HTML", "CSS"],
    featured: false,
  },
  {
    id: 105,
    title: "Brand Identity and Logo Design",
    category: "Graphic Design",
    description:
      "Seeking a graphic designer to create a complete brand identity package, including logo concepts, typography, color palette, social media assets, and brand guidelines.",
    budgetType: "FIXED",
    minBudget: 8000,
    maxBudget: 14000,
    duration: "12 Days",
    experience: "Entry Level",
    proposals: 15,
    posted: "2026-12-12",
    deadline: "2027-01-02",
    client: "Creative House",
    clientRating: 4.9,
    clientReviews: 31,
    location: "Pune, India",
    skills: ["Photoshop", "Illustrator", "Branding", "Logo Design"],
    featured: false,
  },
  {
    id: 106,
    title: "Database Design and Optimization",
    category: "Backend Development",
    description:
      "We need a database developer to review our existing MySQL database, optimize queries, improve indexing, and prepare proper database documentation.",
    budgetType: "FIXED",
    minBudget: 10000,
    maxBudget: 18000,
    duration: "10 Days",
    experience: "Expert",
    proposals: 7,
    posted: "2026-12-11",
    deadline: "2027-01-01",
    client: "CloudStack Systems",
    clientRating: 4.8,
    clientReviews: 15,
    location: "Remote",
    skills: ["MySQL", "SQL", "Database Design", "Optimization"],
    featured: false,
  },
  {
    id: 107,
    title: "Cross Platform Mobile App Development",
    category: "Mobile Development",
    description:
      "Looking for a developer to build a cross-platform mobile application with authentication, API integration, notifications, and a clean user interface.",
    budgetType: "FIXED",
    minBudget: 45000,
    maxBudget: 65000,
    duration: "45 Days",
    experience: "Expert",
    proposals: 11,
    posted: "2026-12-10",
    deadline: "2027-02-01",
    client: "Appify Technologies",
    clientRating: 4.9,
    clientReviews: 27,
    location: "Remote",
    skills: ["React Native", "JavaScript", "Firebase", "REST API"],
    featured: true,
  },
  {
    id: 108,
    title: "Portfolio Website for a Photographer",
    category: "Web Development",
    description:
      "Need a beautiful portfolio website with gallery sections, image optimization, contact form, and responsive design.",
    budgetType: "FIXED",
    minBudget: 12000,
    maxBudget: 20000,
    duration: "18 Days",
    experience: "Entry Level",
    proposals: 14,
    posted: "2026-12-09",
    deadline: "2027-01-12",
    client: "Pixel Studio",
    clientRating: 4.5,
    clientReviews: 8,
    location: "Nashik, India",
    skills: ["React", "CSS", "JavaScript", "Responsive Design"],
    featured: false,
  },
];

const categories = [
  "All Categories",
  "Web Development",
  "Backend Development",
  "UI/UX Design",
  "Graphic Design",
  "Mobile Development",
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

function ProjectIcon({ category }) {
  const icons = {
    "Web Development": Globe,
    "Backend Development": Database,
    "UI/UX Design": Palette,
    "Graphic Design": Palette,
    "Mobile Development": Smartphone,
  };

  const Icon = icons[category] || Code2;

  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-500/10 text-blue-300">
      <Icon size={19} />
    </div>
  );
}

function ProjectCard({ project, saved, onSave }) {
  return (
    <article className="group rounded-2xl border border-white/[0.07] bg-[#0c1225]/85 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-blue-400/25 hover:bg-[#101a35] sm:p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row">
        <div className="flex gap-3">
          <ProjectIcon category={project.category} />

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              {project.featured && (
                <span className="inline-flex items-center gap-1 rounded-full border border-blue-400/20 bg-blue-500/10 px-2 py-1 text-[9px] font-medium text-blue-300">
                  <Sparkles size={10} />
                  Featured
                </span>
              )}

              <span className="text-[10px] text-gray-500">
                {project.category}
              </span>
            </div>

            <h3 className="mt-2 text-base font-semibold leading-6 text-white transition group-hover:text-blue-200">
              {project.title}
            </h3>
          </div>
        </div>

        <button
          onClick={() => onSave(project.id)}
          aria-label={saved ? "Remove saved project" : "Save project"}
          title={saved ? "Remove from saved projects" : "Save project"}
          className={`h-fit self-start rounded-lg border p-2.5 transition ${
            saved
              ? "border-blue-400/30 bg-blue-500/15 text-blue-300"
              : "border-white/10 bg-white/[0.03] text-gray-400 hover:border-blue-400/30 hover:text-blue-300"
          }`}
        >
          {saved ? <BookmarkCheck size={17} /> : <Bookmark size={17} />}
        </button>
      </div>

      <p className="mt-4 line-clamp-2 text-xs leading-6 text-gray-400">
        {project.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-lg border border-blue-400/10 bg-blue-500/[0.06] px-2.5 py-1.5 text-[10px] text-blue-200"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-white/[0.06] bg-[#080d1c]/70 p-3 sm:grid-cols-4">
        <div>
          <p className="text-[10px] text-gray-500">Budget</p>
          <p className="mt-1 text-xs font-semibold text-white">
            {formatCurrency(project.minBudget)} - {formatCurrency(project.maxBudget)}
          </p>
          <p className="mt-1 text-[9px] text-gray-500">
            {project.budgetType === "HOURLY" ? "Per hour" : "Fixed price"}
          </p>
        </div>

        <div>
          <p className="text-[10px] text-gray-500">Duration</p>
          <p className="mt-1 text-xs font-semibold text-white">
            {project.duration}
          </p>
        </div>

        <div>
          <p className="text-[10px] text-gray-500">Experience</p>
          <p className="mt-1 text-xs font-semibold text-white">
            {project.experience}
          </p>
        </div>

        <div>
          <p className="text-[10px] text-gray-500">Proposals</p>
          <p className="mt-1 text-xs font-semibold text-white">
            {project.proposals} received
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-medium text-gray-200">
            {project.client}
          </p>

          <div className="mt-1 flex flex-wrap items-center gap-3 text-[10px] text-gray-500">
            <span className="flex items-center gap-1 text-amber-300">
              <Star size={11} fill="currentColor" />
              {project.clientRating}
              <span className="text-gray-500">
                ({project.clientReviews} reviews)
              </span>
            </span>

            <span className="flex items-center gap-1">
              <MapPin size={11} />
              {project.location}
            </span>
          </div>
        </div>

        <div className="flex gap-2">
          <Link
            to={`/freelancer/projects/${project.id}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/10 px-3 py-2.5 text-[11px] font-medium text-gray-300 transition hover:border-blue-400/30 hover:bg-blue-500/10 hover:text-blue-300"
          >
            <Eye size={13} />
            Details
          </Link>

          <Link
            to={`/freelancer/projects/${project.id}/apply`}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 px-3.5 py-2.5 text-[11px] font-semibold text-white transition hover:brightness-110"
          >
            Apply Now
            <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-white/[0.06] pt-3 text-[10px] text-gray-500">
        <span className="flex items-center gap-1.5">
          <CalendarDays size={12} />
          Posted {formatDate(project.posted)}
        </span>

        <span className="flex items-center gap-1.5">
          <Clock3 size={12} />
          Deadline {formatDate(project.deadline)}
        </span>
      </div>
    </article>
  );
}

export default function BrowseProjects() {
  const [projects] = useState(initialProjects);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [experience, setExperience] = useState("All Experience");
  const [budgetType, setBudgetType] = useState("All Budgets");
  const [sortBy, setSortBy] = useState("NEWEST");
  const [savedProjects, setSavedProjects] = useState([]);
//   const [showFilters, setShowFilters] = useState(false);

  const filteredProjects = useMemo(() => {
    let result = [...projects];
    const query = search.trim().toLowerCase();

    if (query) {
      result = result.filter((project) =>
        [
          project.title,
          project.description,
          project.category,
          project.client,
          ...project.skills,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query)
      );
    }

    if (category !== "All Categories") {
      result = result.filter((p) => p.category === category);
    }

    if (experience !== "All Experience") {
      result = result.filter((p) => p.experience === experience);
    }

    if (budgetType !== "All Budgets") {
      result = result.filter((p) => p.budgetType === budgetType);
    }

    if (sortBy === "NEWEST") {
      result.sort((a, b) => b.posted.localeCompare(a.posted));
    } else if (sortBy === "BUDGET_HIGH") {
      result.sort((a, b) => b.maxBudget - a.maxBudget);
    } else if (sortBy === "BUDGET_LOW") {
      result.sort((a, b) => a.minBudget - b.minBudget);
    } else if (sortBy === "PROPOSALS_LOW") {
      result.sort((a, b) => a.proposals - b.proposals);
    }

    return result;
  }, [projects, search, category, experience, budgetType, sortBy]);

  const toggleSave = (id) => {
    setSavedProjects((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("All Categories");
    setExperience("All Experience");
    setBudgetType("All Budgets");
    setSortBy("NEWEST");
  };

  const activeFilterCount = [
    category !== "All Categories",
    experience !== "All Experience",
    budgetType !== "All Budgets",
  ].filter(Boolean).length;

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#050509] pt-24 text-white">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-blue-600/[0.09] blur-[140px]" />
        <div className="absolute -right-40 top-[420px] h-[420px] w-[420px] rounded-full bg-indigo-600/[0.08] blur-[140px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(96,165,250,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.5) 1px, transparent 1px)",
            backgroundSize: "45px 45px",
          }}
        />
      </div>

      <main className="relative mx-auto w-full max-w-[1100px] px-4 pb-16 pt-7 sm:px-6">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-400/15 bg-blue-500/[0.07] px-3 py-1.5 text-[11px] text-blue-300">
              <BriefcaseBusiness size={13} />
              Freelancer Workspace
            </div>

            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl font-outfit1 ">
              Browse <span className="bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">Projects</span>
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-gray-400">
              Discover exciting opportunities, find projects that match your
              skills, and grow your freelance career.
            </p>
          </div>

          <Link
            to="/freelancer/saved-projects"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs font-medium text-gray-300 transition hover:border-blue-400/30 hover:bg-blue-500/10 hover:text-blue-300"
          >
            <Bookmark size={15} />
            Saved Projects
            <span className="rounded-md bg-blue-500/15 px-1.5 py-0.5 text-[10px] text-blue-300">
              {savedProjects.length}
            </span>
          </Link>
        </div>

        {/* Search banner */}
        <section className="mt-8 rounded-2xl border border-blue-400/15 bg-gradient-to-r from-blue-500/[0.11] via-indigo-600/[0.07] to-transparent p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="flex-1">
              <h2 className="text-base font-semibold text-white">
                Find your next opportunity
              </h2>
              <p className="mt-1 text-xs text-gray-400">
                Search projects by title, technology, or skills.
              </p>
            </div>

            <div className="relative w-full lg:max-w-[430px]">
              <Search
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Try React, Java, UI/UX..."
                className="w-full rounded-xl border border-white/10 bg-[#080d1c]/90 py-3.5 pl-11 pr-4 text-xs text-white outline-none transition placeholder:text-gray-600 focus:border-blue-400/40"
              />
            </div>
          </div>
        </section>

        {/* Main layout */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[245px_1fr]">
          {/* Sidebar filters */}
          <aside className="h-fit rounded-2xl border border-white/[0.07] bg-[#0c1225]/80 p-5">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                <SlidersHorizontal size={16} className="text-blue-300" />
                Filters
              </h3>

              <button
                onClick={clearFilters}
                className="flex items-center gap-1 text-[10px] text-gray-500 transition hover:text-blue-300"
              >
                <RotateCcw size={11} />
                Reset
              </button>
            </div>

            <div className="mt-6">
              <label className="mb-2 block text-[11px] font-medium text-gray-300">
                Project Category
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#080d1c] px-3 py-3 text-xs text-gray-300 outline-none focus:border-blue-400/40"
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-[11px] font-medium text-gray-300">
                Experience Level
              </label>

              <select
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#080d1c] px-3 py-3 text-xs text-gray-300 outline-none focus:border-blue-400/40"
              >
                <option>All Experience</option>
                <option>Entry Level</option>
                <option>Intermediate</option>
                <option>Expert</option>
              </select>
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-[11px] font-medium text-gray-300">
                Budget Type
              </label>

              <select
                value={budgetType}
                onChange={(e) => setBudgetType(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#080d1c] px-3 py-3 text-xs text-gray-300 outline-none focus:border-blue-400/40"
              >
                <option>All Budgets</option>
                <option value="FIXED">Fixed Price</option>
                <option value="HOURLY">Hourly Rate</option>
              </select>
            </div>

            <div className="mt-6 border-t border-white/[0.07] pt-5">
              <p className="text-[11px] font-medium text-gray-300">
                Quick Categories
              </p>

              <div className="mt-3 space-y-1">
                {[
                  { label: "Web Development", icon: Globe },
                  { label: "Backend Development", icon: Database },
                  { label: "UI/UX Design", icon: Palette },
                  { label: "Mobile Development", icon: Smartphone },
                ].map(({ label, icon: Icon }) => (
                  <button
                    key={label}
                    onClick={() =>
                      setCategory(
                        category === label ? "All Categories" : label
                      )
                    }
                    className={`flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-[11px] transition ${
                      category === label
                        ? "bg-blue-500/10 text-blue-300"
                        : "text-gray-400 hover:bg-white/[0.04] hover:text-white"
                    }`}
                  >
                    <Icon size={14} />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-blue-400/10 bg-blue-500/[0.06] p-3.5">
              <Sparkles size={17} className="text-blue-300" />
              <p className="mt-2 text-xs font-medium text-white">
                Improve your chances
              </p>
              <p className="mt-1 text-[10px] leading-5 text-gray-500">
                Keep your profile, portfolio, and skills updated to make a
                stronger impression on clients.
              </p>
              <Link
                to="/freelancer/profile"
                className="mt-3 inline-flex items-center gap-1 text-[10px] font-medium text-blue-300 hover:text-blue-200"
              >
                Complete Profile
                <ArrowUpRight size={12} />
              </Link>
            </div>
          </aside>

          {/* Projects section */}
          <section className="min-w-0">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Available Projects
                </h2>
                <p className="mt-1 text-[11px] text-gray-500">
                  {filteredProjects.length} projects found
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="whitespace-nowrap text-[11px] text-gray-500">
                  Sort by
                </span>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="min-w-0 rounded-lg border border-white/10 bg-[#0c1225] px-3 py-2.5 text-[11px] text-gray-300 outline-none focus:border-blue-400/40"
                >
                  <option value="NEWEST">Newest First</option>
                  <option value="BUDGET_HIGH">Highest Budget</option>
                  <option value="BUDGET_LOW">Lowest Budget</option>
                  <option value="PROPOSALS_LOW">Fewest Proposals</option>
                </select>
              </div>
            </div>

            {activeFilterCount > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-[10px] text-gray-500">
                  Active filters:
                </span>

                {category !== "All Categories" && (
                  <button
                    onClick={() => setCategory("All Categories")}
                    className="inline-flex items-center gap-1 rounded-full border border-blue-400/15 bg-blue-500/[0.08] px-2.5 py-1 text-[10px] text-blue-300"
                  >
                    {category}
                    <X size={11} />
                  </button>
                )}

                {experience !== "All Experience" && (
                  <button
                    onClick={() => setExperience("All Experience")}
                    className="inline-flex items-center gap-1 rounded-full border border-blue-400/15 bg-blue-500/[0.08] px-2.5 py-1 text-[10px] text-blue-300"
                  >
                    {experience}
                    <X size={11} />
                  </button>
                )}

                {budgetType !== "All Budgets" && (
                  <button
                    onClick={() => setBudgetType("All Budgets")}
                    className="inline-flex items-center gap-1 rounded-full border border-blue-400/15 bg-blue-500/[0.08] px-2.5 py-1 text-[10px] text-blue-300"
                  >
                    {budgetType === "FIXED" ? "Fixed Price" : "Hourly"}
                    <X size={11} />
                  </button>
                )}
              </div>
            )}

            <div className="mt-5 space-y-4">
              {filteredProjects.length > 0 ? (
                filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    saved={savedProjects.includes(project.id)}
                    onSave={toggleSave}
                  />
                ))
              ) : (
                <div className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/70 px-5 py-16 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/15 bg-blue-500/10 text-blue-300">
                    <BriefcaseBusiness size={24} />
                  </div>

                  <h3 className="mt-4 text-base font-semibold text-white">
                    No projects found
                  </h3>

                  <p className="mx-auto mt-2 max-w-sm text-xs leading-6 text-gray-500">
                    We couldn't find any projects matching your search and
                    filters. Try changing your filters.
                  </p>

                  <button
                    onClick={clearFilters}
                    className="mt-5 rounded-lg bg-blue-500/10 px-4 py-2.5 text-xs font-medium text-blue-300 transition hover:bg-blue-500/20"
                  >
                    Clear All Filters
                  </button>
                </div>
              )}
            </div>

            <p className="mt-6 text-center text-[10px] text-gray-600">
              You're viewing all available demo projects.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
