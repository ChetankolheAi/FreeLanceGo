
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  BriefcaseBusiness,
  Clock3,
  CheckCircle2,
  CircleDollarSign,
  ArrowUpRight,
  CalendarDays,
 
  ChevronDown,
  MoreHorizontal,
 
  TrendingUp,
  Filter,
 
  MessageCircle,
  Eye,
  Plus,
  Sparkles,
 
} from "lucide-react";

const projectsData = [
  {
    id: 1,
    title: "E-commerce Website Development",
    description:
      "Build a modern full-stack e-commerce platform with product management, cart, checkout and payment integration.",
    category: "Web Development",
    freelancer: {
      name: "Arjun Sharma",
      initials: "AS",
      role: "Full Stack Developer",
      color: "from-blue-500 to-indigo-600",
    },
    budget: 45000,
    paid: 18000,
    progress: 65,
    completedMilestones: 2,
    totalMilestones: 4,
    deadline: "2026-12-28",
    status: "IN_PROGRESS",
    started: "2026-11-20",
    skills: ["React", "Spring Boot", "MySQL"],
  },
  {
    id: 2,
    title: "Mobile App UI/UX Design",
    description:
      "Design an intuitive mobile application experience with high-fidelity Figma screens and interactive prototypes.",
    category: "UI/UX Design",
    freelancer: {
      name: "Sneha Patil",
      initials: "SP",
      role: "UI/UX Designer",
      color: "from-purple-500 to-pink-600",
    },
    budget: 28000,
    paid: 14000,
    progress: 50,
    completedMilestones: 1,
    totalMilestones: 3,
    deadline: "2027-01-05",
    status: "IN_PROGRESS",
    started: "2026-12-01",
    skills: ["Figma", "Prototyping", "UI Design"],
  },
  {
    id: 3,
    title: "REST API Development",
    description:
      "Develop secure REST APIs for a business management application with authentication and database integration.",
    category: "Backend Development",
    freelancer: {
      name: "Vikram Desai",
      initials: "VD",
      role: "Backend Developer",
      color: "from-cyan-500 to-blue-600",
    },
    budget: 18000,
    paid: 6000,
    progress: 30,
    completedMilestones: 1,
    totalMilestones: 3,
    deadline: "2026-12-20",
    status: "IN_PROGRESS",
    started: "2026-12-05",
    skills: ["Java", "Spring Boot", "PostgreSQL"],
  },
  {
    id: 4,
    title: "Brand Identity & Logo Design",
    description:
      "Create a professional brand identity, logo variations, colour palette and brand guidelines.",
    category: "Graphic Design",
    freelancer: {
      name: "Aisha Khan",
      initials: "AK",
      role: "Graphic Designer",
      color: "from-pink-500 to-rose-600",
    },
    budget: 12000,
    paid: 9000,
    progress: 80,
    completedMilestones: 4,
    totalMilestones: 5,
    deadline: "2026-12-18",
    status: "IN_PROGRESS",
    started: "2026-11-28",
    skills: ["Illustrator", "Photoshop", "Branding"],
  },
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const getDaysLeft = (date) => {
  const today = new Date("2026-12-15T00:00:00");
  const deadline = new Date(`${date}T00:00:00`);
  return Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));
};

function StatCard({ title, value, subtitle, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#0c1225]/85 p-5 transition hover:border-blue-400/20">
      <div className="flex items-center justify-between">
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${color}`}>
          <Icon size={19} />
        </div>
        <TrendingUp size={15} className="text-emerald-400" />
      </div>
      <p className="mt-5 text-xs text-slate-400">{title}</p>
      <h3 className="mt-1 font-outfit text-2xl font-bold text-white">
        {value}
      </h3>
      <p className="mt-1 text-[10px] text-slate-500">{subtitle}</p>
    </div>
  );
}

function ProgressBar({ progress }) {
  return (
    <div className="h-2 overflow-hidden rounded-full bg-white/[0.07]">
      <div
        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-700"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

function ActiveProjectCard({ project }) {
  const daysLeft = getDaysLeft(project.deadline);
  const isUrgent = daysLeft <= 5;

  return (
    <div className="group rounded-2xl border border-white/[0.08] bg-[#0c1225]/85 p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-400/25 hover:shadow-[0_15px_45px_rgba(37,99,235,0.08)] sm:p-6">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="min-w-0 flex-1">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-blue-400/15 bg-blue-500/10 px-2.5 py-1 text-[10px] text-blue-300">
              {project.category}
            </span>
            <span className="flex items-center gap-1 rounded-full bg-emerald-400/10 px-2.5 py-1 text-[10px] text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              In Progress
            </span>
          </div>

          <h3 className="font-outfit text-lg font-semibold text-white transition group-hover:text-blue-300">
            {project.title}
          </h3>

          <p className="mt-2 line-clamp-2 text-xs leading-6 text-slate-400">
            {project.description}
          </p>
        </div>

        <button className="self-end rounded-lg p-2 text-slate-500 transition hover:bg-white/[0.06] hover:text-white sm:self-start">
          <MoreHorizontal size={19} />
        </button>
      </div>

      {/* Freelancer */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#080d1b]/80 p-3">
        <div className="flex items-center gap-3">
          <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${project.freelancer.color} text-xs font-bold text-white`}>
            {project.freelancer.initials}
          </div>
          <div>
            <p className="text-xs font-semibold text-white">
              {project.freelancer.name}
            </p>
            <p className="mt-1 text-[10px] text-slate-500">
              {project.freelancer.role}
            </p>
          </div>
        </div>

        <Link
          to="/client/messages"
          className="flex items-center gap-1.5 rounded-lg border border-blue-400/20 bg-blue-500/10 px-3 py-2 text-[10px] text-blue-300 transition hover:bg-blue-500/20"
        >
          <MessageCircle size={13} />
          Message
        </Link>
      </div>

      {/* Progress */}
      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-medium text-slate-300">
            Project Progress
          </span>
          <span className="text-sm font-bold text-blue-400">
            {project.progress}%
          </span>
        </div>

        <ProgressBar progress={project.progress} />

        <div className="mt-3 flex items-center justify-between text-[10px] text-slate-500">
          <span>
            {project.completedMilestones} of {project.totalMilestones} milestones completed
          </span>
          <span>{100 - project.progress}% remaining</span>
        </div>
      </div>

      {/* Details */}
      <div className="mt-5 grid grid-cols-2 gap-4 border-y border-white/[0.07] py-4 sm:grid-cols-3">
        <div>
          <p className="text-[10px] text-slate-500">Project Budget</p>
          <p className="mt-1 text-sm font-semibold text-white">
            {formatCurrency(project.budget)}
          </p>
        </div>

        <div>
          <p className="text-[10px] text-slate-500">Paid / Released</p>
          <p className="mt-1 text-sm font-semibold text-emerald-400">
            {formatCurrency(project.paid)}
          </p>
        </div>

        <div className="col-span-2 sm:col-span-1">
          <p className="text-[10px] text-slate-500">Deadline</p>
          <p className={`mt-1 flex items-center gap-1.5 text-sm font-semibold ${isUrgent ? "text-amber-400" : "text-white"}`}>
            <CalendarDays size={13} />
            {new Date(`${project.deadline}T00:00:00`).toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </p>
        </div>
      </div>

      {/* Skills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {project.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-md bg-white/[0.04] px-2.5 py-1.5 text-[10px] text-slate-400"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className={`flex items-center gap-2 text-xs ${isUrgent ? "text-amber-400" : "text-slate-400"}`}>
          <Clock3 size={15} />
          {daysLeft < 0
            ? `${Math.abs(daysLeft)} days overdue`
            : daysLeft === 0
              ? "Due today"
              : `${daysLeft} days remaining`}
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            to={`/client/projects/${project.id}`}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-white/10 px-4 py-2.5 text-[10px] font-medium text-slate-300 transition hover:border-blue-400/30 hover:text-blue-300"
          >
            <Eye size={14} />
            View Project
          </Link>

          <Link
            to={`/client/contracts/${project.id}`}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-2.5 text-[10px] font-semibold text-white transition hover:from-blue-400 hover:to-indigo-500"
          >
            Manage Work
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}

function ActiveProjects() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("Newest");
  const [filter, setFilter] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  const filteredProjects = useMemo(() => {
    let result = projectsData.filter((project) => {
      const searchMatch =
        `${project.title} ${project.freelancer.name} ${project.category}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const filterMatch =
        filter === "All" ||
        (filter === "Urgent" && getDaysLeft(project.deadline) <= 5) ||
        (filter === "High Progress" && project.progress >= 70) ||
        (filter === "Low Progress" && project.progress < 50);

      return searchMatch && filterMatch;
    });

    if (sort === "Deadline") {
      result.sort(
        (a, b) => new Date(a.deadline) - new Date(b.deadline)
      );
    } else if (sort === "Highest Budget") {
      result.sort((a, b) => b.budget - a.budget);
    } else if (sort === "Progress") {
      result.sort((a, b) => b.progress - a.progress);
    } else {
      result.sort((a, b) => new Date(b.started) - new Date(a.started));
    }

    return result;
  }, [search, sort, filter]);

  const totalBudget = projectsData.reduce((sum, p) => sum + p.budget, 0);
  const totalPaid = projectsData.reduce((sum, p) => sum + p.paid, 0);
  const averageProgress = Math.round(
    projectsData.reduce((sum, p) => sum + p.progress, 0) /
      projectsData.length
  );

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#050509] pt-24 text-white">

      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-blue-600/[0.10] blur-[150px]" />
      <div className="pointer-events-none absolute -right-40 top-[500px] h-[450px] w-[450px] rounded-full bg-indigo-600/[0.08] blur-[150px]" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(96,165,250,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.5) 1px, transparent 1px)",
          backgroundSize: "55px 55px",
        }}
      />

      <main className="relative mx-auto w-full max-w-[1100px] px-4 pb-20 pt-7 sm:px-6">

        {/* Heading */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-3 py-1.5 text-[10px] font-medium text-blue-300">
              <Sparkles size={13} />
              PROJECT WORKSPACE
            </div>

            <h1 className="font-outfit text-3xl font-bold tracking-tight sm:text-4xl">
              Active{" "}
              <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
                Projects.
              </span>
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              Track ongoing projects, collaborate with freelancers and manage deliveries.
            </p>
          </div>

          <Link
            to="/client/post-project"
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-5 py-3 text-xs font-semibold text-white transition hover:scale-[1.02]"
          >
            <Plus size={16} />
            Post New Project
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Active Projects"
            value={projectsData.length}
            subtitle="Currently in progress"
            icon={BriefcaseBusiness}
            color="bg-blue-500/15 text-blue-400"
          />

          <StatCard
            title="Total Project Budget"
            value={formatCurrency(totalBudget)}
            subtitle="Across active contracts"
            icon={CircleDollarSign}
            color="bg-indigo-500/15 text-indigo-400"
          />

          <StatCard
            title="Payments Released"
            value={formatCurrency(totalPaid)}
            subtitle="Recorded payments"
            icon={CheckCircle2}
            color="bg-emerald-500/15 text-emerald-400"
          />

          <StatCard
            title="Average Progress"
            value={`${averageProgress}%`}
            subtitle="Across all active projects"
            icon={TrendingUp}
            color="bg-purple-500/15 text-purple-400"
          />
        </div>

        {/* Search and filters */}
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#0c1225]/85 p-3">
          <div className="flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <Search
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects, freelancers or categories..."
                className="w-full rounded-xl border border-white/[0.07] bg-[#080d1b] py-3.5 pl-11 pr-4 text-sm text-white outline-none placeholder:text-slate-600 focus:border-blue-400/40"
              />
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center justify-center gap-2 rounded-xl border border-blue-400/20 bg-blue-500/10 px-5 py-3 text-xs text-blue-300 transition hover:bg-blue-500/20"
            >
              <Filter size={15} />
              Filters
              <ChevronDown
                size={14}
                className={`transition ${showFilters ? "rotate-180" : ""}`}
              />
            </button>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#080d1b] px-4 py-3 text-xs text-slate-300 outline-none focus:border-blue-400/40"
            >
              <option>Newest</option>
              <option>Deadline</option>
              <option>Highest Budget</option>
              <option>Progress</option>
            </select>
          </div>

          {showFilters && (
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-4">
              {["All", "Urgent", "High Progress", "Low Progress"].map((item) => (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={`rounded-lg px-4 py-2 text-[10px] transition ${
                    filter === item
                      ? "border border-blue-400/30 bg-blue-500/15 text-blue-300"
                      : "border border-white/10 bg-white/[0.03] text-slate-400 hover:text-white"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Results */}
        <div className="mt-8 flex items-center justify-between">
          <div>
            <h2 className="font-outfit text-lg font-semibold text-white">
              Your Ongoing Work
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Showing {filteredProjects.length} of {projectsData.length} projects
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-5">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <ActiveProjectCard key={project.id} project={project} />
            ))
          ) : (
            <div className="rounded-2xl border border-white/[0.08] bg-[#0c1225]/70 px-5 py-16 text-center">
              <Search size={32} className="mx-auto text-slate-600" />
              <h3 className="mt-4 text-lg font-semibold text-white">
                No projects found
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Try changing your search or filters.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setFilter("All");
                }}
                className="mt-5 rounded-xl bg-blue-500/15 px-5 py-2.5 text-xs font-medium text-blue-300 hover:bg-blue-500/25"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>

        {/* Bottom banner */}
        <div className="relative mt-10 overflow-hidden rounded-2xl border border-blue-400/20 bg-gradient-to-r from-blue-950/70 via-[#101a35] to-indigo-950/70 p-6 sm:p-8">
          <div className="pointer-events-none absolute -right-10 -top-20 h-56 w-56 rounded-full bg-blue-500/15 blur-[70px]" />

          <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 text-blue-300">
                <Sparkles size={16} />
                <span className="text-xs font-semibold">
                  GROW YOUR BUSINESS
                </span>
              </div>

              <h3 className="mt-3 font-outfit text-xl font-bold text-white">
                Have another idea?
              </h3>

              <p className="mt-2 max-w-md text-xs leading-6 text-slate-400">
                Post another project and discover talented professionals ready
                to bring your ideas to life.
              </p>
            </div>

            <Link
              to="/client/post-project"
              className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-5 py-3 text-xs font-semibold text-white transition hover:scale-[1.02]"
            >
              Post a Project
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

      </main>
    </div>
  );
}

export default ActiveProjects;
