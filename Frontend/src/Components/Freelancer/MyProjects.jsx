
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Search,
  Filter,
  CalendarDays,
  Clock3,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Wallet,
  ArrowUpRight,
  Eye,
  FolderKanban,
  Layers3,

  ChevronRight,
  RotateCcw,
  Target,
} from "lucide-react";

const initialProjects = [
  {
    id: "PRJ-1001",
    projectId: 101,
    title: "Full Stack E-commerce Website",
    category: "Web Development",
    client: "Morgan Technologies",
    clientRating: 4.8,
    budget: 45000,
    paid: 20000,
    escrow: 15000,
    pending: 10000,
    progress: 65,
    status: "ACTIVE",
    deliveryType: "MILESTONE_BASED",
    startDate: "2026-11-25",
    deadline: "2027-01-10",
    milestonesCompleted: 2,
    totalMilestones: 4,
    skills: ["React", "Spring Boot", "MySQL"],
    description:
      "Developing a full-stack e-commerce platform with product management, authentication and order processing.",
  },
  {
    id: "PRJ-1002",
    projectId: 102,
    title: "Mobile App UI/UX Design",
    category: "UI/UX Design",
    client: "Pixel Studios",
    clientRating: 4.9,
    budget: 18000,
    paid: 18000,
    escrow: 0,
    pending: 0,
    progress: 100,
    status: "COMPLETED",
    deliveryType: "SINGLE_DELIVERY",
    startDate: "2026-11-05",
    deadline: "2026-12-05",
    milestonesCompleted: 1,
    totalMilestones: 1,
    skills: ["Figma", "UI Design", "Prototyping"],
    description:
      "Designed a modern mobile application interface with user flows and interactive prototypes.",
  },
  {
    id: "PRJ-1003",
    projectId: 103,
    title: "Spring Boot REST API Development",
    category: "Backend Development",
    client: "TechNova Solutions",
    clientRating: 4.7,
    budget: 30000,
    paid: 10000,
    escrow: 10000,
    pending: 10000,
    progress: 40,
    status: "ACTIVE",
    deliveryType: "MILESTONE_BASED",
    startDate: "2026-12-01",
    deadline: "2027-01-15",
    milestonesCompleted: 1,
    totalMilestones: 3,
    skills: ["Java", "Spring Boot", "Hibernate", "MySQL"],
    description:
      "Building REST APIs with authentication, validation, exception handling and database integration.",
  },
  {
    id: "PRJ-1004",
    projectId: 104,
    title: "React Frontend Development",
    category: "Frontend Development",
    client: "Creative Labs",
    clientRating: 4.6,
    budget: 22000,
    paid: 0,
    escrow: 0,
    pending: 22000,
    progress: 0,
    status: "PENDING",
    deliveryType: "SINGLE_DELIVERY",
    startDate: null,
    deadline: "2027-01-25",
    milestonesCompleted: 0,
    totalMilestones: 1,
    skills: ["React", "JavaScript", "Tailwind CSS"],
    description:
      "A responsive frontend development project awaiting contract confirmation and start.",
  },
  {
    id: "PRJ-1005",
    projectId: 105,
    title: "Portfolio Website Development",
    category: "Web Development",
    client: "Digital Edge",
    clientRating: 4.5,
    budget: 12000,
    paid: 0,
    escrow: 0,
    pending: 0,
    progress: 0,
    status: "CANCELLED",
    deliveryType: "SINGLE_DELIVERY",
    startDate: "2026-10-20",
    deadline: "2026-11-05",
    milestonesCompleted: 0,
    totalMilestones: 1,
    skills: ["React", "CSS", "JavaScript"],
    description:
      "Portfolio website project cancelled before work was started.",
  },
  {
    id: "PRJ-1006",
    projectId: 106,
    title: "Database Design and Optimization",
    category: "Database Development",
    client: "NextGen Systems",
    clientRating: 4.8,
    budget: 25000,
    paid: 25000,
    escrow: 0,
    pending: 0,
    progress: 100,
    status: "COMPLETED",
    deliveryType: "MILESTONE_BASED",
    startDate: "2026-10-01",
    deadline: "2026-11-15",
    milestonesCompleted: 3,
    totalMilestones: 3,
    skills: ["MySQL", "Database Design", "SQL"],
    description:
      "Database schema design, query optimization and performance improvements.",
  },
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const formatDate = (date) => {
  if (!date) return "Not started";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const statusConfig = {
  ACTIVE: {
    label: "Active",
    icon: Clock3,
    className: "border-blue-400/20 bg-blue-400/10 text-blue-300",
  },
  COMPLETED: {
    label: "Completed",
    icon: CheckCircle2,
    className: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
  },
  PENDING: {
    label: "Pending Start",
    icon: AlertCircle,
    className: "border-amber-400/20 bg-amber-400/10 text-amber-300",
  },
  CANCELLED: {
    label: "Cancelled",
    icon: XCircle,
    className: "border-slate-400/20 bg-slate-400/10 text-slate-400",
  },
};

function StatusBadge({ status }) {
  const config = statusConfig[status] || statusConfig.PENDING;
  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold ${config.className}`}>
      <Icon size={13} />
      {config.label}
    </span>
  );
}

function StatCard({ icon: Icon, label, value, description }) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/80 p-5 transition hover:border-blue-400/20">
      <div className="flex items-center justify-between">
        <div className="rounded-xl border border-blue-400/15 bg-blue-500/10 p-2.5 text-blue-300">
          <Icon size={19} />
        </div>
        <ArrowUpRight size={16} className="text-slate-600" />
      </div>
      <p className="mt-5 text-2xl font-bold text-white">{value}</p>
      <p className="mt-1 text-sm font-medium text-slate-300">{label}</p>
      <p className="mt-1 text-xs text-slate-500">{description}</p>
    </div>
  );
}

function ProjectCard({ project }) {
  const progressColor =
    project.status === "COMPLETED"
      ? "bg-emerald-400"
      : project.status === "CANCELLED"
      ? "bg-slate-500"
      : "bg-gradient-to-r from-blue-500 to-indigo-500";

  return (
    <div className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/85 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-blue-400/25 hover:shadow-lg hover:shadow-blue-950/20 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-blue-400">
            {project.category}
          </p>
          <h3 className="mt-2 text-base font-semibold text-white sm:text-lg">
            {project.title}
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            {project.id} · {project.client}
          </p>
        </div>
        <StatusBadge status={project.status} />
      </div>

      <p className="mt-4 text-sm leading-6 text-slate-400">
        {project.description}
      </p>

      <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-white/[0.05] bg-[#080d1b] p-4 sm:grid-cols-4">
        <div>
          <p className="text-[11px] text-slate-500">Project Budget</p>
          <p className="mt-1 text-sm font-bold text-white">
            {formatCurrency(project.budget)}
          </p>
        </div>
        <div>
          <p className="text-[11px] text-slate-500">Paid / Released</p>
          <p className="mt-1 text-sm font-semibold text-emerald-300">
            {formatCurrency(project.paid)}
          </p>
        </div>
        <div>
          <p className="text-[11px] text-slate-500">In Escrow</p>
          <p className="mt-1 text-sm font-semibold text-blue-300">
            {formatCurrency(project.escrow)}
          </p>
        </div>
        <div>
          <p className="text-[11px] text-slate-500">Remaining</p>
          <p className="mt-1 text-sm font-semibold text-slate-200">
            {formatCurrency(project.pending)}
          </p>
        </div>
      </div>

      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-medium text-slate-400">
            Project Progress
          </span>
          <span className="text-xs font-semibold text-blue-300">
            {project.progress}%
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/[0.07]">
          <div
            className={`h-full rounded-full transition-all ${progressColor}`}
            style={{ width: `${project.progress}%` }}
          />
        </div>
        <div className="mt-2 flex justify-between text-[11px] text-slate-500">
          <span>
            {project.milestonesCompleted}/{project.totalMilestones} milestones completed
          </span>
          <span>
            {project.deliveryType === "MILESTONE_BASED"
              ? "Milestone Based"
              : "Single Delivery"}
          </span>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.skills.map((skill) => (
          <span key={skill} className="rounded-lg border border-blue-400/10 bg-blue-500/[0.07] px-2.5 py-1 text-[11px] text-blue-200">
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/[0.06] pt-4">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <CalendarDays size={14} className="text-blue-400" />
          <span>Started: {formatDate(project.startDate)}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Clock3 size={14} className="text-blue-400" />
          <span>Due: {formatDate(project.deadline)}</span>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
        <Link
          to={`/freelancer/projects/${project.projectId}`}
          className="inline-flex items-center gap-2 text-xs font-semibold text-blue-300 hover:text-blue-200"
        >
          <Eye size={15} />
          View Project
        </Link>

        {project.status === "ACTIVE" && (
          <Link
            to={`/freelancer/contracts/${project.id}`}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:brightness-110"
          >
            Manage Work <ChevronRight size={14} />
          </Link>
        )}

        {project.status === "COMPLETED" && (
          <Link
            to="/freelancer/earnings"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-500/10 px-4 py-2.5 text-xs font-semibold text-blue-300 hover:bg-blue-500/20"
          >
            Payment Details <Wallet size={14} />
          </Link>
        )}

        {project.status === "PENDING" && (
          <span className="rounded-lg border border-amber-400/15 bg-amber-400/[0.06] px-3 py-2 text-xs text-amber-300">
            Awaiting Start
          </span>
        )}

        {project.status === "CANCELLED" && (
          <span className="rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-500">
            Project Closed
          </span>
        )}
      </div>
    </div>
  );
}

export default function MyProjects() {
  const [projects] = useState(initialProjects);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [deliveryFilter, setDeliveryFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("NEWEST");

  const categories = useMemo(
    () => [...new Set(projects.map((project) => project.category))],
    [projects]
  );

  const stats = useMemo(() => ({
    total: projects.length,
    active: projects.filter((p) => p.status === "ACTIVE").length,
    completed: projects.filter((p) => p.status === "COMPLETED").length,
    pending: projects.filter((p) => p.status === "PENDING").length,
  }), [projects]);

  const filteredProjects = useMemo(() => {
    let result = projects.filter((project) => {
      const query = search.trim().toLowerCase();

      const matchesSearch =
        project.title.toLowerCase().includes(query) ||
        project.client.toLowerCase().includes(query) ||
        project.id.toLowerCase().includes(query) ||
        project.skills.some((skill) => skill.toLowerCase().includes(query));

      const matchesStatus =
        activeFilter === "ALL" || project.status === activeFilter;

      const matchesCategory =
        categoryFilter === "ALL" || project.category === categoryFilter;

      const matchesDelivery =
        deliveryFilter === "ALL" || project.deliveryType === deliveryFilter;

      return matchesSearch && matchesStatus && matchesCategory && matchesDelivery;
    });

    result = [...result].sort((a, b) => {
      if (sortBy === "NEWEST") {
        return new Date(b.startDate || b.deadline) - new Date(a.startDate || a.deadline);
      }
      if (sortBy === "OLDEST") {
        return new Date(a.startDate || a.deadline) - new Date(b.startDate || b.deadline);
      }
      if (sortBy === "HIGHEST_BUDGET") return b.budget - a.budget;
      if (sortBy === "LOWEST_BUDGET") return a.budget - b.budget;
      if (sortBy === "DEADLINE") return new Date(a.deadline) - new Date(b.deadline);
      if (sortBy === "PROGRESS") return b.progress - a.progress;
      return 0;
    });

    return result;
  }, [projects, search, activeFilter, categoryFilter, deliveryFilter, sortBy]);

  const resetFilters = () => {
    setSearch("");
    setActiveFilter("ALL");
    setCategoryFilter("ALL");
    setDeliveryFilter("ALL");
    setSortBy("NEWEST");
  };

  const filters = [
    { label: "All Projects", value: "ALL", count: stats.total },
    { label: "Active", value: "ACTIVE", count: stats.active },
    { label: "Completed", value: "COMPLETED", count: stats.completed },
    { label: "Pending", value: "PENDING", count: stats.pending },
    {
      label: "Cancelled",
      value: "CANCELLED",
      count: projects.filter((p) => p.status === "CANCELLED").length,
    },
  ];

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#050509] pt-24 text-white">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/[0.09] blur-[130px]" />
        <div className="absolute -right-40 top-72 h-96 w-96 rounded-full bg-indigo-600/[0.08] blur-[130px]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(96,165,250,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,.5) 1px, transparent 1px)",
            backgroundSize: "45px 45px",
          }}
        />
      </div>

      <main className="relative mx-auto w-full max-w-[1100px] px-4 pb-16 pt-7 sm:px-6 font-outfit">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs text-blue-400">
              <FolderKanban size={15} />
              <span>Freelancer Workspace</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl font-outfit1">
              My <span className="bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">Projects</span>
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Manage all your projects, track progress and monitor payments in one place.
            </p>
          </div>

          <Link
            to="/freelancer/browse-projects"
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:brightness-110 sm:self-center"
          >
            <BriefcaseBusiness size={16} />
            Find New Projects
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatCard icon={Layers3} label="Total Projects" value={stats.total} description="All associated projects" />
          <StatCard icon={BriefcaseBusiness} label="Active Projects" value={stats.active} description="Currently in progress" />
          <StatCard icon={CheckCircle2} label="Completed" value={stats.completed} description="Successfully delivered" />
          <StatCard icon={Clock3} label="Pending Start" value={stats.pending} description="Awaiting work to begin" />
        </div>

        {/* Search */}
        <div className="mt-8">
          <div className="relative">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects, clients, project ID or skills..."
              className="w-full rounded-xl border border-white/10 bg-[#0c1225] py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400/40"
            />
          </div>

          {/* Status filters */}
          <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`whitespace-nowrap rounded-lg border px-4 py-2.5 text-xs font-medium transition ${
                  activeFilter === filter.value
                    ? "border-blue-400/30 bg-blue-500/15 text-blue-300"
                    : "border-white/[0.07] bg-[#0c1225] text-slate-400 hover:border-blue-400/20 hover:text-white"
                }`}
              >
                {filter.label}
                <span className="ml-2 text-[10px] opacity-70">{filter.count}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Advanced filters */}
        <div className="mt-4 rounded-2xl border border-white/[0.07] bg-[#0c1225]/75 p-4">
          <div className="mb-4 flex items-center gap-2 text-xs font-semibold text-slate-300">
            <Filter size={15} className="text-blue-400" />
            Advanced Filters
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#080d1b] px-3 py-3 text-xs text-slate-300 outline-none focus:border-blue-400/40"
            >
              <option value="ALL">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>

            <select
              value={deliveryFilter}
              onChange={(e) => setDeliveryFilter(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#080d1b] px-3 py-3 text-xs text-slate-300 outline-none focus:border-blue-400/40"
            >
              <option value="ALL">All Delivery Types</option>
              <option value="SINGLE_DELIVERY">Single Delivery</option>
              <option value="MILESTONE_BASED">Milestone Based</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#080d1b] px-3 py-3 text-xs text-slate-300 outline-none focus:border-blue-400/40"
            >
              <option value="NEWEST">Newest First</option>
              <option value="OLDEST">Oldest First</option>
              <option value="HIGHEST_BUDGET">Highest Budget</option>
              <option value="LOWEST_BUDGET">Lowest Budget</option>
              <option value="DEADLINE">Nearest Deadline</option>
              <option value="PROGRESS">Highest Progress</option>
            </select>
          </div>

          <div className="mt-4 flex justify-end">
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition hover:text-blue-300"
            >
              <RotateCcw size={13} />
              Reset All Filters
            </button>
          </div>
        </div>

        {/* Project list heading */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-white">Your Projects</h2>
            <p className="mt-1 text-xs text-slate-500">
              Showing {filteredProjects.length} of {projects.length} projects
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Target size={14} className="text-blue-400" />
            Track your work and deadlines
          </div>
        </div>

        {/* Projects */}
        <div className="mt-5 space-y-4">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))
          ) : (
            <div className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/70 px-5 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300">
                <BriefcaseBusiness size={25} />
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">
                No projects found
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Try changing your filters or search for another project.
              </p>
              <button
                onClick={resetFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-500/10 px-4 py-2.5 text-xs font-semibold text-blue-300 hover:bg-blue-500/20"
              >
                <RotateCcw size={14} />
                Reset Filters
              </button>
            </div>
          )}
        </div>

        {/* Footer information */}
        <div className="mt-8 rounded-2xl border border-white/[0.07] bg-[#0c1225]/60 p-5">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-blue-500/10 p-2 text-blue-300">
              <Wallet size={18} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">
                Keep track of your payments
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-400">
                Monitor released payments, funds held in escrow and remaining contract amounts from your Earnings & Payments section.
              </p>
              <Link
                to="/freelancer/EarningsPayments"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300 hover:text-blue-200"
              >
                View Earnings <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
