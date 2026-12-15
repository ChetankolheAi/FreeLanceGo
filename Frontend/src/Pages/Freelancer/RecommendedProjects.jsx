
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  Bookmark,
  BookmarkCheck,
  Clock3,
  Users,
  Wallet,
  ArrowUpRight,
  BriefcaseBusiness,
  Sparkles,
  Code2,
  X,
  ChevronDown,
  MapPin,
  CalendarDays,
  CheckCircle2,
  TrendingUp,

} from "lucide-react";

const projectsData = [
  {
    id: 1,
    title: "Full Stack Developer Needed",
    description:
      "We are looking for a skilled developer to build a modern freelance marketplace with secure authentication, project management and payment integration.",
    category: "Web Development",
    budgetMin: 15000,
    budgetMax: 25000,
    duration: "2–3 weeks",
    proposals: 8,
    posted: "2 hours ago",
    experience: "Intermediate",
    location: "Remote",
    match: 95,
    skills: ["React", "Spring Boot", "MySQL", "REST API"],
    client: "TechNova Solutions",
    verified: true,
  },
  {
    id: 2,
    title: "E-commerce Website Development",
    description:
      "Need an experienced developer to create a responsive online shopping platform with product management and order tracking.",
    category: "Web Development",
    budgetMin: 10000,
    budgetMax: 18000,
    duration: "15 days",
    proposals: 12,
    posted: "Yesterday",
    experience: "Intermediate",
    location: "Remote",
    match: 89,
    skills: ["React", "Java", "MySQL", "CSS"],
    client: "DigitalCart",
    verified: true,
  },
  {
    id: 3,
    title: "REST API Development Using Spring Boot",
    description:
      "Develop scalable REST APIs for our existing application. Knowledge of Hibernate, JPA and database optimization is required.",
    category: "Backend Development",
    budgetMin: 8000,
    budgetMax: 14000,
    duration: "10 days",
    proposals: 5,
    posted: "5 hours ago",
    experience: "Entry Level",
    location: "Remote",
    match: 86,
    skills: ["Java", "Spring Boot", "Hibernate", "MySQL"],
    client: "CodeCraft",
    verified: true,
  },
  {
    id: 4,
    title: "Modern Dashboard UI Development",
    description:
      "Build a beautiful admin dashboard with responsive layouts, interactive charts and reusable components.",
    category: "Frontend Development",
    budgetMin: 7000,
    budgetMax: 12000,
    duration: "1 week",
    proposals: 18,
    posted: "1 day ago",
    experience: "Entry Level",
    location: "Remote",
    match: 82,
    skills: ["React", "Tailwind CSS", "JavaScript", "Recharts"],
    client: "PixelWorks",
    verified: false,
  },
  {
    id: 5,
    title: "Food Delivery Application",
    description:
      "Create a food delivery application with restaurant listings, cart functionality and order management.",
    category: "Mobile Development",
    budgetMin: 20000,
    budgetMax: 35000,
    duration: "4 weeks",
    proposals: 9,
    posted: "3 hours ago",
    experience: "Expert",
    location: "Remote",
    match: 78,
    skills: ["React", "Java", "Spring Boot", "MySQL"],
    client: "FoodExpress",
    verified: true,
  },
  {
    id: 6,
    title: "Portfolio Website Design",
    description:
      "Looking for a creative developer to design and develop a personal portfolio website with smooth animations.",
    category: "Frontend Development",
    budgetMin: 5000,
    budgetMax: 9000,
    duration: "5 days",
    proposals: 6,
    posted: "Yesterday",
    experience: "Entry Level",
    location: "Remote",
    match: 75,
    skills: ["React", "Tailwind CSS", "Framer Motion"],
    client: "Creative Studio",
    verified: false,
  },
];

const categories = [
  "All Categories",
  "Web Development",
  "Frontend Development",
  "Backend Development",
  "Mobile Development",
];

const experienceLevels = [
  "All Levels",
  "Entry Level",
  "Intermediate",
  "Expert",
];

// const formatBudget = (min, max) =>
//   `₹${min.toLocaleString("en-IN")} – ₹${max.toLocaleString("en-IN")}`;

function ProjectCard({ project, saved, onToggleSave }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-blue-400/10 bg-[#0c1225]/90 p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:shadow-[0_15px_50px_rgba(37,99,235,0.12)] sm:p-6">
      {/* Card glow */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-blue-500/10 blur-[70px] transition group-hover:bg-blue-500/20" />

      <div className="relative">
        {/* Top section */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-300">
              {project.category}
            </span>

            {project.match >= 90 && (
              <span className="flex items-center gap-1 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                <Sparkles size={12} />
                {project.match}% Match
              </span>
            )}
          </div>

          <button
            onClick={() => onToggleSave(project.id)}
            className="rounded-xl border border-white/10 bg-white/[0.03] p-2 text-gray-400 transition hover:border-blue-400/40 hover:text-blue-300"
            aria-label={saved ? "Remove bookmark" : "Bookmark project"}
          >
            {saved ? (
              <BookmarkCheck size={19} className="text-blue-400" />
            ) : (
              <Bookmark size={19} />
            )}
          </button>
        </div>

        {/* Title and description */}
        <div className="mt-5">
          <Link
            to={`/freelancer/projects/${project.id}`}
            className="text-lg font-bold text-white transition hover:text-blue-300 sm:text-xl"
          >
            {project.title}
          </Link>

          <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-400">
            {project.description}
          </p>
        </div>

        {/* Client */}
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-gray-400">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-blue-500/30 to-indigo-500/30 text-blue-300">
            <BriefcaseBusiness size={14} />
          </div>
          <span className="font-medium text-gray-300">
            {project.client}
          </span>

          {project.verified && (
            <CheckCircle2 size={14} className="text-blue-400" />
          )}

          <span className="text-gray-600">•</span>
          <MapPin size={13} />
          <span>{project.location}</span>
        </div>

        {/* Skills */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-lg border border-white/[0.07] bg-white/[0.04] px-3 py-1.5 text-xs text-gray-300"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Match bar */}
        <div className="mt-5">
          <div className="mb-2 flex justify-between text-xs">
            <span className="flex items-center gap-1.5 text-gray-400">
              <TrendingUp size={13} />
              Skill match
            </span>
            <span className="font-semibold text-blue-300">
              {project.match}%
            </span>
          </div>

          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-400 to-indigo-500"
              style={{ width: `${project.match}%` }}
            />
          </div>
        </div>

        {/* Divider */}
        <div className="my-5 border-t border-white/[0.07]" />

        {/* Project details */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div>
            <p className="mb-1 flex items-center gap-1.5 text-xs text-gray-500">
              <Wallet size={13} />
              Budget
            </p>
            <p className="text-sm font-semibold text-white">
              ₹{project.budgetMin.toLocaleString("en-IN")}+
            </p>
            <p className="text-xs text-gray-500">
              Up to ₹{project.budgetMax.toLocaleString("en-IN")}
            </p>
          </div>

          <div>
            <p className="mb-1 flex items-center gap-1.5 text-xs text-gray-500">
              <Clock3 size={13} />
              Duration
            </p>
            <p className="text-sm font-semibold text-white">
              {project.duration}
            </p>
          </div>

          <div>
            <p className="mb-1 flex items-center gap-1.5 text-xs text-gray-500">
              <Users size={13} />
              Proposals
            </p>
            <p className="text-sm font-semibold text-white">
              {project.proposals} received
            </p>
          </div>

          <div>
            <p className="mb-1 flex items-center gap-1.5 text-xs text-gray-500">
              <Code2 size={13} />
              Experience
            </p>
            <p className="text-sm font-semibold text-white">
              {project.experience}
            </p>
          </div>
        </div>

        {/* Bottom actions */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <span className="flex items-center gap-1.5 text-xs text-gray-500">
            <CalendarDays size={13} />
            Posted {project.posted}
          </span>

          <div className="flex gap-2">
            <Link
              to={`/freelancer/projects/${project.id}`}
              className="rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-gray-300 transition hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-white"
            >
              Details
            </Link>

            <Link
              to={`/freelancer/projects/${project.id}/apply`}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:scale-[1.03] hover:shadow-blue-500/30"
            >
              Apply Now
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

function RecommendedProjects() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [experience, setExperience] = useState("All Levels");
  const [sortBy, setSortBy] = useState("Best Match");
  const [savedProjects, setSavedProjects] = useState([2]);
  const [showFilters, setShowFilters] = useState(false);

  const filteredProjects = useMemo(() => {
    let result = projectsData.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(search.toLowerCase()) ||
        project.description.toLowerCase().includes(search.toLowerCase()) ||
        project.skills.some((skill) =>
          skill.toLowerCase().includes(search.toLowerCase())
        );

      const matchesCategory =
        category === "All Categories" || project.category === category;

      const matchesExperience =
        experience === "All Levels" ||
        project.experience === experience;

      return matchesSearch && matchesCategory && matchesExperience;
    });

    if (sortBy === "Best Match") {
      result.sort((a, b) => b.match - a.match);
    } else if (sortBy === "Newest First") {
      result.sort((a, b) => a.id - b.id);
    } else if (sortBy === "Budget: High to Low") {
      result.sort((a, b) => b.budgetMax - a.budgetMax);
    } else if (sortBy === "Budget: Low to High") {
      result.sort((a, b) => a.budgetMin - b.budgetMin);
    }

    return result;
  }, [search, category, experience, sortBy]);

  const toggleSave = (id) => {
    setSavedProjects((prev) =>
      prev.includes(id)
        ? prev.filter((projectId) => projectId !== id)
        : [...prev, id]
    );
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("All Categories");
    setExperience("All Levels");
    setSortBy("Best Match");
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#050509] pt-24 text-white">
      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[140px]" />
        <div className="absolute -right-40 top-80 h-96 w-96 rounded-full bg-indigo-600/10 blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(96,165,250,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.5) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />
      </div>

      <main className="relative mx-auto w-full max-w-[1130px] px-4 pb-16 sm:px-6">
        {/* Page heading */}
        <section className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-blue-400">
            <Sparkles size={16} />
            PERSONALIZED FOR YOU
          </div>

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl font-outfit1">
                Recommended{" "}
                <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
                  Projects
                </span>
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-400 sm:text-base">
                Discover opportunities that match your skills, experience and
                interests. Find your next big project.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-blue-400/15 bg-[#0c1225] px-4 py-3">
              <div className="rounded-lg bg-blue-500/10 p-2 text-blue-400">
                <BriefcaseBusiness size={19} />
              </div>
              <div>
                <p className="text-lg font-bold text-white">
                  {filteredProjects.length}
                </p>
                <p className="text-xs text-gray-500">Matching projects</p>
              </div>
            </div>
          </div>
        </section>

        {/* Match banner */}
        <section className="relative mb-7 overflow-hidden rounded-2xl border border-blue-400/20 bg-gradient-to-r from-blue-950/70 via-[#101a35] to-indigo-950/60 p-5 sm:p-6">
          <div className="absolute -right-10 -top-20 h-48 w-48 rounded-full bg-blue-500/15 blur-[70px]" />

          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-blue-500/15 p-3 text-blue-300">
                <Sparkles size={25} />
              </div>

              <div>
                <h2 className="text-base font-bold text-white sm:text-lg">
                  Your skills are opening new opportunities!
                </h2>
                <p className="mt-1 text-sm text-gray-400">
                  Explore projects selected based on your profile and skills.
                </p>
              </div>
            </div>

            <Link
              to="/freelancer/profile"
              className="flex shrink-0 items-center gap-2 text-sm font-semibold text-blue-300 transition hover:text-blue-200"
            >
              Update Profile
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>

        {/* Search and filters */}
        <section className="mb-7 rounded-2xl border border-white/[0.07] bg-[#0c1225]/80 p-4 sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
              />
              <input
                type="text"
                placeholder="Search by project name or skills..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#080d1b] py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-400/50 focus:ring-2 focus:ring-blue-500/10"
              />
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-medium transition ${
                showFilters
                  ? "border-blue-400/40 bg-blue-500/10 text-blue-300"
                  : "border-white/10 bg-white/[0.03] text-gray-300 hover:border-blue-400/30"
              }`}
            >
              <SlidersHorizontal size={17} />
              Filters
              <ChevronDown
                size={15}
                className={`transition ${showFilters ? "rotate-180" : ""}`}
              />
            </button>

            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full appearance-none rounded-xl border border-white/10 bg-[#080d1b] py-3 pl-4 pr-10 text-sm text-gray-300 outline-none focus:border-blue-400/50 lg:w-48"
              >
                <option>Best Match</option>
                <option>Newest First</option>
                <option>Budget: High to Low</option>
                <option>Budget: Low to High</option>
              </select>
              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
              />
            </div>
          </div>

          {showFilters && (
            <div className="mt-5 grid grid-cols-1 gap-4 border-t border-white/[0.07] pt-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-medium text-gray-400">
                  Project Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#080d1b] px-4 py-3 text-sm text-gray-300 outline-none focus:border-blue-400/50"
                >
                  {categories.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium text-gray-400">
                  Experience Level
                </label>
                <select
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#080d1b] px-4 py-3 text-sm text-gray-300 outline-none focus:border-blue-400/50"
                >
                  {experienceLevels.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-between sm:col-span-2">
                <span className="text-xs text-gray-500">
                  Refine your project recommendations
                </span>
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-1.5 text-xs font-medium text-blue-300 hover:text-blue-200"
                >
                  <X size={14} />
                  Clear filters
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Results heading */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-white">
              Projects for you
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Showing {filteredProjects.length} opportunities
            </p>
          </div>

          <Link
            to="/freelancer/projects"
            className="text-sm font-medium text-blue-300 transition hover:text-blue-200"
          >
            Browse all projects →
          </Link>
        </div>

        {/* Project list */}
        <section className="space-y-5">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                saved={savedProjects.includes(project.id)}
                onToggleSave={toggleSave}
              />
            ))
          ) : (
            <div className="rounded-2xl border border-white/10 bg-[#0c1225] px-5 py-16 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300">
                <Search size={25} />
              </div>
              <h3 className="text-lg font-bold text-white">
                No projects found
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Try changing your search or filters.
              </p>
              <button
                onClick={clearFilters}
                className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
              >
                Clear all filters
              </button>
            </div>
          )}
        </section>

        {/* Bottom tip */}
        <section className="mt-8 flex flex-col gap-3 rounded-2xl border border-blue-400/10 bg-[#0c1225]/70 p-5 sm:flex-row sm:items-center">
          <div className="rounded-xl bg-blue-500/10 p-3 text-blue-300">
            <Sparkles size={22} />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-white">
              Want better project recommendations?
            </h3>
            <p className="mt-1 text-xs text-gray-500">
              Keep your skills, experience and portfolio updated to improve
              project matching.
            </p>
          </div>
          <Link
            to="/freelancer/profile"
            className="shrink-0 rounded-xl border border-blue-400/30 px-4 py-2.5 text-sm font-medium text-blue-300 transition hover:bg-blue-500/10"
          >
            Complete Profile
          </Link>
        </section>
      </main>
    </div>
  );
}

export default RecommendedProjects;
