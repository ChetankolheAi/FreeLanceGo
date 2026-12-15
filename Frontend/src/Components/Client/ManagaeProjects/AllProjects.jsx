
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Plus,
  FolderKanban,

  FileText,
 
  Clock3,
  CalendarDays,
 
  ArrowUpRight,
  MoreHorizontal,
  SlidersHorizontal,
  BriefcaseBusiness,
  Eye,
  Pencil,
  Trash2,
  X,
  CircleDollarSign,
} from "lucide-react";

// Demo data – replace with backend data later
const projectsData = [
  {
    id: 1,
    title: "E-commerce Website Development",
    description:
      "Looking for a skilled developer to build a modern e-commerce platform with product management, cart and secure checkout.",
    category: "Web Development",
    budget: 45000,
    budgetType: "FIXED",
    proposals: 12,
    status: "IN_PROGRESS",
    posted: "2026-12-10",
    deadline: "2026-12-28",
    freelancer: "Arjun Sharma",
    skills: ["React", "Spring Boot", "MySQL"],
  },
  {
    id: 2,
    title: "Mobile App UI/UX Design",
    description:
      "Need a creative UI/UX designer to design a clean and modern mobile application experience.",
    category: "UI/UX Design",
    budget: 28000,
    budgetType: "FIXED",
    proposals: 18,
    status: "IN_PROGRESS",
    posted: "2026-12-08",
    deadline: "2027-01-05",
    freelancer: "Sneha Patil",
    skills: ["Figma", "UI Design", "Prototyping"],
  },
  {
    id: 3,
    title: "REST API Development",
    description:
      "Develop scalable REST APIs with authentication, database integration and proper documentation.",
    category: "Backend Development",
    budget: 18000,
    budgetType: "FIXED",
    proposals: 9,
    status: "OPEN",
    posted: "2026-12-12",
    deadline: "2026-12-30",
    freelancer: null,
    skills: ["Java", "Spring Boot", "REST API"],
  },
  {
    id: 4,
    title: "Brand Identity & Logo Design",
    description:
      "Create a complete brand identity including logo, typography, colors and social media assets.",
    category: "Graphic Design",
    budget: 12000,
    budgetType: "FIXED",
    proposals: 24,
    status: "COMPLETED",
    posted: "2026-11-15",
    deadline: "2026-12-10",
    freelancer: "Aisha Khan",
    skills: ["Illustrator", "Photoshop", "Branding"],
  },
  {
    id: 5,
    title: "Portfolio Website for Photographer",
    description:
      "Build a beautiful responsive portfolio website with image galleries and contact functionality.",
    category: "Web Development",
    budget: 22000,
    budgetType: "FIXED",
    proposals: 15,
    status: "OPEN",
    posted: "2026-12-13",
    deadline: "2027-01-12",
    freelancer: null,
    skills: ["React", "Tailwind CSS", "JavaScript"],
  },
  {
    id: 6,
    title: "Social Media Marketing",
    description:
      "Manage social media accounts and create engaging content to improve brand visibility.",
    category: "Digital Marketing",
    budget: 15000,
    budgetType: "MONTHLY",
    proposals: 7,
    status: "DRAFT",
    posted: "2026-12-11",
    deadline: "2027-01-15",
    freelancer: null,
    skills: ["Instagram", "Content Writing", "Marketing"],
  },
];

const statusConfig = {
  OPEN: {
    label: "Open",
    color: "text-blue-300",
    dot: "bg-blue-400",
    badge: "border-blue-400/20 bg-blue-500/10",
  },
  IN_PROGRESS: {
    label: "In Progress",
    color: "text-amber-300",
    dot: "bg-amber-400",
    badge: "border-amber-400/20 bg-amber-500/10",
  },
  COMPLETED: {
    label: "Completed",
    color: "text-emerald-300",
    dot: "bg-emerald-400",
    badge: "border-emerald-400/20 bg-emerald-500/10",
  },
  DRAFT: {
    label: "Draft",
    color: "text-gray-300",
    dot: "bg-gray-400",
    badge: "border-white/10 bg-white/5",
  },
  CANCELLED: {
    label: "Cancelled",
    color: "text-rose-300",
    dot: "bg-rose-400",
    badge: "border-rose-400/20 bg-rose-500/10",
  },
};

const formatBudget = (amount) =>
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

function StatusBadge({ status }) {
  const config = statusConfig[status] || statusConfig.DRAFT;

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-medium ${config.badge} ${config.color}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
      {config.label}
    </span>
  );
}

function StatCard({ icon: Icon, label, value, description }) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/80 p-5 transition duration-300 hover:border-blue-400/20">
      <div className="flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-500/10 text-blue-300">
          <Icon size={19} />
        </div>
        <ArrowUpRight size={17} className="text-gray-600" />
      </div>

      <p className="mt-5 text-sm text-gray-400">{label}</p>
      <h3 className="mt-1 text-2xl font-semibold tracking-tight text-white">
        {value}
      </h3>
      <p className="mt-2 text-xs text-gray-500">{description}</p>
    </div>
  );
}

function ProjectCard({ project }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <div className="group rounded-2xl border border-white/[0.07] bg-[#0c1225]/80 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-blue-400/25 hover:bg-[#101a35]/90 sm:p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row">
        <div className="min-w-0 flex-1">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-lg border border-blue-400/15 bg-blue-500/10 px-2.5 py-1 text-[10px] font-medium text-blue-300">
              {project.category}
            </span>
            <StatusBadge status={project.status} />
          </div>

          <h3 className="text-lg font-semibold text-white transition group-hover:text-blue-300">
            {project.title}
          </h3>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-400">
            {project.description}
          </p>
        </div>

        <div className="relative flex shrink-0 items-start justify-between gap-3 sm:justify-end">
          <div className="text-left sm:text-right">
            <p className="text-xs text-gray-500">Project Budget</p>
            <p className="mt-1 text-xl font-semibold text-white">
              {formatBudget(project.budget)}
            </p>
            <p className="mt-1 text-[10px] text-gray-500">
              {project.budgetType === "MONTHLY" ? "Per month" : "Fixed price"}
            </p>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
            aria-label="Project options"
          >
            <MoreHorizontal size={19} />
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-10 z-20 w-44 rounded-xl border border-blue-400/20 bg-[#10182e] p-2 shadow-xl">
              <Link
                to={`/client/projects/${project.id}/edit`}
                className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs text-gray-300 hover:bg-blue-500/10 hover:text-blue-300"
              >
                <Pencil size={14} /> Edit Project
              </Link>
              <button
                onClick={() => {
                  setSaved(!saved);
                  setMenuOpen(false);
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-xs text-gray-300 hover:bg-blue-500/10 hover:text-blue-300"
              >
                <Trash2 size={14} /> {saved ? "Unarchive" : "Archive"}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 border-y border-white/[0.06] py-4">
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <FileText size={15} className="text-blue-300" />
          <span>
            <strong className="text-white">{project.proposals}</strong> proposals
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-400">
          <CalendarDays size={15} className="text-blue-300" />
          <span>Posted {formatDate(project.posted)}</span>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-400">
          <Clock3 size={15} className="text-blue-300" />
          <span>Deadline {formatDate(project.deadline)}</span>
        </div>
      </div>

      <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          {project.freelancer ? (
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-700 text-xs font-semibold text-white">
                {project.freelancer
                  .split(" ")
                  .map((word) => word[0])
                  .join("")}
              </div>
              <div>
                <p className="text-[10px] text-gray-500">Assigned Freelancer</p>
                <p className="text-xs font-medium text-gray-200">
                  {project.freelancer}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <BriefcaseBusiness size={15} />
              No freelancer assigned yet
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            to={`/client/projects/${project.id}`}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-xs font-medium text-gray-300 transition hover:border-blue-400/30 hover:bg-blue-500/10 hover:text-white"
          >
            <Eye size={14} />
            View Details
          </Link>

          {project.status === "OPEN" && (
            <Link
              to={`/client/projects/${project.id}/proposals`}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-700 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-900/20 transition hover:brightness-110"
            >
              View Proposals
              <ArrowUpRight size={14} />
            </Link>
          )}

          {project.status === "IN_PROGRESS" && (
            <Link
              to={`/client/projects/${project.id}/manage`}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-700 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-900/20 transition hover:brightness-110"
            >
              Manage Work
              <ArrowUpRight size={14} />
            </Link>
          )}

          {project.status === "DRAFT" && (
            <Link
              to={`/client/projects/${project.id}/edit`}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-700 px-4 py-2.5 text-xs font-semibold text-white transition hover:brightness-110"
            >
              Continue Editing
              <Pencil size={13} />
            </Link>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-[10px] text-gray-400"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function AllProjects() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("NEWEST");

  const filters = [
    { label: "All Projects", value: "ALL" },
    { label: "Open", value: "OPEN" },
    { label: "In Progress", value: "IN_PROGRESS" },
    { label: "Completed", value: "COMPLETED" },
    { label: "Drafts", value: "DRAFT" },
  ];

  const stats = [
    {
      icon: FolderKanban,
      label: "Total Projects",
      value: projectsData.length,
      description: "All projects created",
    },
    {
      icon: Clock3,
      label: "In Progress",
      value: projectsData.filter((p) => p.status === "IN_PROGRESS").length,
      description: "Currently being worked on",
    },
    {
      icon: FileText,
      label: "Open Projects",
      value: projectsData.filter((p) => p.status === "OPEN").length,
      description: "Waiting for a freelancer",
    },
    {
      icon: CircleDollarSign,
      label: "Total Budget",
      value: formatBudget(
        projectsData.reduce((sum, p) => sum + p.budget, 0)
      ),
      description: "Combined project budgets",
    },
  ];

  const filteredProjects = useMemo(() => {
    let result = projectsData.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(search.toLowerCase()) ||
        project.category.toLowerCase().includes(search.toLowerCase()) ||
        project.skills.some((skill) =>
          skill.toLowerCase().includes(search.toLowerCase())
        ) ||
        (project.freelancer || "")
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesStatus =
        activeFilter === "ALL" || project.status === activeFilter;

      return matchesSearch && matchesStatus;
    });

    if (sortBy === "NEWEST") {
      result.sort((a, b) => new Date(b.posted) - new Date(a.posted));
    } else if (sortBy === "OLDEST") {
      result.sort((a, b) => new Date(a.posted) - new Date(b.posted));
    } else if (sortBy === "BUDGET_HIGH") {
      result.sort((a, b) => b.budget - a.budget);
    } else if (sortBy === "BUDGET_LOW") {
      result.sort((a, b) => a.budget - b.budget);
    } else if (sortBy === "PROPOSALS") {
      result.sort((a, b) => b.proposals - a.proposals);
    }

    return result;
  }, [search, activeFilter, sortBy]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#050509] pt-24 text-white">
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 top-[450px] h-[400px] w-[400px] rounded-full bg-indigo-600/10 blur-[130px]" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(96,165,250,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.5) 1px, transparent 1px)",
          backgroundSize: "45px 45px",
        }}
      />

      <main className="relative mx-auto w-full max-w-[1100px] px-4 pb-20 pt-7 sm:px-6">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1.5 text-[10px] font-medium tracking-wide text-blue-300">
              <FolderKanban size={13} />
              PROJECT MANAGEMENT
            </div>

            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              All <span className="text-blue-400">Projects.</span>
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-gray-400">
              Manage all your posted projects, track progress, review proposals
              and stay on top of your work.
            </p>
          </div>

          <Link
            to="/client/post-project"
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-gradient-to-r from-blue-500 to-indigo-700 px-5 py-3 text-xs font-semibold text-white shadow-lg shadow-blue-900/25 transition hover:-translate-y-0.5 hover:brightness-110 sm:self-auto"
          >
            <Plus size={16} />
            Post New Project
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>

        {/* Project list */}
        <section className="mt-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-semibold text-white">
                Your Projects
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Browse and manage all your posted work.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-400">
              <SlidersHorizontal size={15} />
              <span>{filteredProjects.length} projects found</span>
            </div>
          </div>

          {/* Search and sort */}
          <div className="mt-5 flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <Search
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by project, freelancer or skill..."
                className="w-full rounded-xl border border-white/10 bg-[#0c1225]/80 py-3.5 pl-11 pr-10 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-400/40 focus:ring-2 focus:ring-blue-500/10"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#0c1225] px-4 py-3 text-xs text-gray-300 outline-none focus:border-blue-400/40"
            >
              <option value="NEWEST">Newest First</option>
              <option value="OLDEST">Oldest First</option>
              <option value="BUDGET_HIGH">Highest Budget</option>
              <option value="BUDGET_LOW">Lowest Budget</option>
              <option value="PROPOSALS">Most Proposals</option>
            </select>
          </div>

          {/* Status filters */}
          <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`shrink-0 rounded-lg border px-4 py-2.5 text-xs font-medium transition ${
                  activeFilter === filter.value
                    ? "border-blue-400/30 bg-blue-500/15 text-blue-300"
                    : "border-white/[0.07] bg-[#0c1225]/70 text-gray-400 hover:border-white/20 hover:text-white"
                }`}
              >
                {filter.label}
                <span className="ml-2 text-[10px] opacity-70">
                  {filter.value === "ALL"
                    ? projectsData.length
                    : projectsData.filter(
                        (p) => p.status === filter.value
                      ).length}
                </span>
              </button>
            ))}
          </div>

          {/* Cards */}
          <div className="mt-4 space-y-4">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))
            ) : (
              <div className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/70 px-5 py-16 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/15 bg-blue-500/10 text-blue-300">
                  <FolderKanban size={24} />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  No projects found
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  Try changing your search or selecting another status.
                </p>
                <button
                  onClick={() => {
                    setSearch("");
                    setActiveFilter("ALL");
                  }}
                  className="mt-5 text-xs font-medium text-blue-300 hover:text-blue-200"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col justify-between gap-5 rounded-2xl border border-blue-400/15 bg-gradient-to-r from-blue-500/[0.10] to-indigo-600/[0.08] p-6 sm:flex-row sm:items-center sm:p-7">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
              <BriefcaseBusiness size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-white">
                Have another idea?
              </h3>
              <p className="mt-1 text-xs leading-5 text-gray-400">
                Post a new project and connect with talented freelancers.
              </p>
            </div>
          </div>

          <Link
            to="/client/post-project"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-blue-400/30 bg-blue-500/10 px-4 py-3 text-xs font-semibold text-blue-300 transition hover:bg-blue-500/20"
          >
            Create Project <Plus size={15} />
          </Link>
        </div>
      </main>
    </div>
  );
}
