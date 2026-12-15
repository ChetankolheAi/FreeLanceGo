import {Link} from "react-router-dom"
import {
  Wallet,
  BriefcaseBusiness,
  FileText,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  Clock3,
  CheckCircle2,
  Search,
  Sparkles,
  MessageCircle,
 
  CalendarDays,
  ChevronRight,
  MoreHorizontal,

  Send,
 
  UserRound,
  Code2,
  Palette,
  Globe,

} from "lucide-react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  AreaChart,
  Area,
} from "recharts";

const earningsData = [
  { month: "Jul", earnings: 4500 },
  { month: "Aug", earnings: 7200 },
  { month: "Sep", earnings: 5800 },
  { month: "Oct", earnings: 9500 },
  { month: "Nov", earnings: 8100 },
  { month: "Dec", earnings: 12500 },
];

const activityData = [
  { day: "Mon", views: 20 },
  { day: "Tue", views: 35 },
  { day: "Wed", views: 28 },
  { day: "Thu", views: 55 },
  { day: "Fri", views: 42 },
  { day: "Sat", views: 72 },
  { day: "Sun", views: 65 },
];

const projects = [
  {
    title: "Modern E-commerce Website",
    description:
      "Looking for a React developer to build a modern online shopping platform.",
    skills: ["React", "Tailwind CSS", "Node.js"],
    budget: "₹12,000 - ₹18,000",
    proposals: 8,
    match: 96,
    icon: Globe,
    color: "from-blue-500 to-cyan-400",
  },
  {
    title: "Spring Boot REST API",
    description:
      "Develop secure REST APIs with authentication and MySQL integration.",
    skills: ["Java", "Spring Boot", "MySQL"],
    budget: "₹10,000 - ₹15,000",
    proposals: 5,
    match: 91,
    icon: Code2,
    color: "from-indigo-500 to-blue-400",
  },
  {
    title: "UI/UX Dashboard Design",
    description:
      "Design a clean and interactive dashboard for a SaaS application.",
    skills: ["Figma", "UI/UX", "Prototyping"],
    budget: "₹7,000 - ₹12,000",
    proposals: 12,
    match: 87,
    icon: Palette,
    color: "from-violet-500 to-indigo-400",
  },
];

const contracts = [
  {
    title: "E-commerce Platform",
    client: "Daniel Wilson",
    deadline: "Dec 22, 2026",
    progress: 75,
    amount: "₹15,000",
    status: "In Progress",
  },
  {
    title: "Portfolio Website",
    client: "Sarah Johnson",
    deadline: "Dec 19, 2026",
    progress: 45,
    amount: "₹8,500",
    status: "In Progress",
  },
  {
    title: "REST API Development",
    client: "Michael Brown",
    deadline: "Dec 28, 2026",
    progress: 90,
    amount: "₹12,000",
    status: "Review",
  },
];

const activities = [
  {
    icon: CheckCircle2,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    title: "Milestone approved",
    description: "E-commerce Platform · Payment released",
    time: "2 hours ago",
  },
  {
    icon: MessageCircle,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    title: "New message received",
    description: "Daniel Wilson sent you a message",
    time: "5 hours ago",
  },
  {
    icon: Send,
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    title: "Proposal submitted",
    description: "Spring Boot REST API",
    time: "Yesterday",
  },
];

function StatCard({
  title,
  value,
  change,
  icon: Icon,
  positive = true,
  description,
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0c1225]/90 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:shadow-[0_10px_40px_rgba(37,99,235,0.10)]">
      <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-blue-500/[0.07] blur-2xl transition-all group-hover:bg-blue-500/[0.14]" />

      <div className="relative flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-500/10 text-blue-400">
          <Icon size={21} />
        </div>

        <span
          className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
            positive
              ? "bg-emerald-400/10 text-emerald-400"
              : "bg-amber-400/10 text-amber-400"
          }`}
        >
          {positive ? (
            <ArrowUpRight size={13} />
          ) : (
            <ArrowDownRight size={13} />
          )}
          {change}
        </span>
      </div>

      <div className="relative mt-5">
        <p className="text-sm text-slate-400">{title}</p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
          {value}
        </h2>
        <p className="mt-2 text-xs text-slate-500">{description}</p>
      </div>
    </div>
  );
}

function SectionHeading({ title, subtitle, action }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <div>
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        {subtitle && (
          <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
        )}
      </div>
      {action}
    </div>
  );
}

function FreelancerDashboard() {
  return (
   <div className="min-h-screen overflow-hidden bg-[#050509] text-white pt-20 ">
      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/[0.08] blur-[130px]" />
        <div className="absolute -right-40 top-96 h-96 w-96 rounded-full bg-indigo-600/[0.08] blur-[130px]" />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(96,165,250,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.5) 1px, transparent 1px)",
            backgroundSize: "45px 45px",
          }}
        />
      </div>

      <main className="relative mx-auto w-full max-w-[1120px] px-4 pb-16 pt-8 sm:px-6">
        {/* Welcome section */}
        <section className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-blue-400 font-outfit1 ">
              <Sparkles size={16} />
              <span>YOUR FREELANCER WORKSPACE</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl font-outfit1 ">
              Welcome back, Alex
              <span className="ml-2 inline-block animate-bounce">👋</span>
            </h1>

            <p className="mt-2 text-sm text-slate-400 font-outfit">
              Here's what's happening with your freelance business today.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.07] px-4 py-2.5">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span className="text-sm text-emerald-300 font-outfit">
                Available for work
              </span>
            </div>

            <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-2.5 text-sm font-semibold shadow-lg shadow-blue-500/20 transition hover:scale-[1.03] hover:shadow-blue-500/30 font-outfit">
              <Search size={17} />
              Find Projects
            </button>
          </div>
        </section>

        {/* Statistics */}
        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Earnings"
            value="₹48,500"
            change="+18.2%"
            icon={Wallet}
            description="Compared to last month"
          />
          <StatCard
            title="Active Contracts"
            value="04"
            change="+2"
            icon={BriefcaseBusiness}
            description="Projects currently in progress"
          />
          <StatCard
            title="Pending Proposals"
            value="08"
            change="3 new"
            icon={FileText}
            positive={false}
            description="Waiting for client response"
          />
          <StatCard
            title="Profile Views"
            value="1,284"
            change="+24.5%"
            icon={Eye}
            description="People viewed your profile"
          />
        </section>

        {/* Main chart section */}
        <section className="mb-8 grid grid-cols-1 gap-5 xl:grid-cols-[1.7fr_1fr]">
          {/* Earnings chart */}
          <div className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/90 p-5 sm:p-6">
            <SectionHeading
              title="Earnings Overview"
              subtitle="Track how your freelance income is growing"
              action={
                <select className="rounded-lg border border-white/10 bg-[#111a30] px-3 py-2 text-xs text-slate-300 outline-none">
                  <option>Last 6 months</option>
                  <option>Last 12 months</option>
                  <option>This year</option>
                </select>
              }
            />

            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-3xl font-bold text-white">
                  ₹48,500
                </h2>
                <p className="mt-1 flex items-center gap-1 text-xs text-emerald-400">
                  <TrendingUp size={14} />
                  18.2% growth from previous period
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="h-2 w-2 rounded-full bg-blue-400" />
                Earnings
              </div>
            </div>

            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={earningsData}>
                  <defs>
                    <linearGradient
                      id="earningsGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#3b82f6"
                        stopOpacity={0.3}
                      />
                      <stop
                        offset="95%"
                        stopColor="#3b82f6"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    stroke="#ffffff"
                    strokeOpacity={0.06}
                    vertical={false}
                  />

                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 12 }}
                    dy={10}
                  />

                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 11 }}
                    tickFormatter={(value) => `₹${value / 1000}k`}
                    width={45}
                  />

                  <Tooltip
                    contentStyle={{
                      background: "#101a35",
                      border: "1px solid rgba(96,165,250,0.2)",
                      borderRadius: "12px",
                      color: "#fff",
                    }}
                    formatter={(value) => [
                      `₹${value.toLocaleString("en-IN")}`,
                      "Earnings",
                    ]}
                  />

                  <Area
                    type="monotone"
                    dataKey="earnings"
                    stroke="#60a5fa"
                    strokeWidth={3}
                    fill="url(#earningsGradient)"
                    dot={false}
                    activeDot={{
                      r: 6,
                      fill: "#60a5fa",
                      stroke: "#0c1225",
                      strokeWidth: 3,
                    }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Profile activity chart */}
          <div className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/90 p-5 sm:p-6">
            <SectionHeading
              title="Profile Activity"
              subtitle="Your profile engagement this week"
              action={
                <div className="rounded-lg bg-blue-500/10 p-2 text-blue-400">
                  <Eye size={17} />
                </div>
              }
            />

            <h2 className="text-3xl font-bold">317</h2>
            <p className="mt-1 text-xs text-emerald-400">
              +16.8% profile visits this week
            </p>

            <div className="mt-7 h-[180px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={activityData}>
                  <CartesianGrid
                    stroke="#ffffff"
                    strokeOpacity={0.05}
                    vertical={false}
                  />
                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 11 }}
                    dy={10}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "#101a35",
                      border: "1px solid rgba(96,165,250,0.2)",
                      borderRadius: "12px",
                      color: "#fff",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="views"
                    stroke="#818cf8"
                    strokeWidth={3}
                    dot={false}
                    activeDot={{
                      r: 6,
                      fill: "#818cf8",
                      stroke: "#0c1225",
                      strokeWidth: 3,
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
              <div>
                <p className="text-xs text-slate-500">Profile visibility</p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Growing nicely
                </p>
              </div>
              <TrendingUp className="text-emerald-400" size={22} />
            </div>
          </div>
        </section>

        {/* Recommended projects */}
        <section className="mb-8">
          <SectionHeading
            title="Recommended For You"
            subtitle="Projects that match your skills and experience"
            action={
             <Link
                to="/freelancer/RecommendedProjects"
                className="flex items-center gap-1 text-sm text-blue-400 transition hover:text-blue-300"
                >
                View all <ChevronRight size={17} />
                </Link>
            }
          />

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {projects.map((project, index) => {
              const ProjectIcon = project.icon;

              return (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0c1225]/90 p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:shadow-[0_10px_40px_rgba(37,99,235,0.10)]"
                >
                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-500/[0.06] blur-3xl transition group-hover:bg-blue-500/[0.15]" />

                  <div className="relative">
                    <div className="mb-5 flex items-center justify-between">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${project.color} bg-opacity-10 text-white shadow-lg`}
                      >
                        <ProjectIcon size={23} />
                      </div>

                      <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-400">
                        {project.match}% Match
                      </div>
                    </div>

                    <h3 className="text-base font-semibold text-white">
                      {project.title}
                    </h3>

                    <p className="mt-2 min-h-[42px] text-xs leading-5 text-slate-400">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-blue-400/10 bg-blue-500/[0.07] px-2.5 py-1 text-[11px] text-blue-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="my-5 h-px bg-white/[0.07]" />

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[11px] text-slate-500">
                          Project Budget
                        </p>
                        <p className="mt-1 text-sm font-semibold text-white">
                          {project.budget}
                        </p>
                      </div>

                      <span className="flex items-center gap-1 text-xs text-slate-400">
                        <FileText size={13} />
                        {project.proposals} proposals
                      </span>
                    </div>

                    <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-blue-400/20 bg-blue-500/10 py-3 text-sm font-semibold text-blue-300 transition hover:bg-blue-500 hover:text-white">
                      View Project <ArrowUpRight size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Contracts and deadlines */}
        <section className="mb-8 grid grid-cols-1 gap-5 xl:grid-cols-[1.5fr_1fr]">
          {/* Active contracts */}
          <div className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/90 p-5 sm:p-6">
            <SectionHeading
              title="Active Contracts"
              subtitle="Keep track of your ongoing work"
              action={
                <button className="text-sm text-blue-400 hover:text-blue-300">
                  View all
                </button>
              }
            />

            <div className="space-y-5">
              {contracts.map((contract, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 transition hover:border-blue-400/20"
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="font-semibold text-white">
                        {contract.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        Client: {contract.client}
                      </p>
                    </div>

                    <span
                      className={`w-fit rounded-full px-3 py-1 text-[11px] ${
                        contract.status === "Review"
                          ? "bg-violet-400/10 text-violet-300"
                          : "bg-blue-400/10 text-blue-300"
                      }`}
                    >
                      {contract.status}
                    </span>
                  </div>

                  <div className="mt-5 flex items-center justify-between text-xs">
                    <span className="text-slate-400">Project progress</span>
                    <span className="font-semibold text-blue-300">
                      {contract.progress}%
                    </span>
                  </div>

                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/[0.07]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-400 transition-all duration-700"
                      style={{ width: `${contract.progress}%` }}
                    />
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-xs text-slate-500">
                      <CalendarDays size={14} />
                      Due {contract.deadline}
                    </span>
                    <span className="text-sm font-semibold text-white">
                      {contract.amount}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming deadlines */}
          <div className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/90 p-5 sm:p-6">
            <SectionHeading
              title="Upcoming Deadlines"
              subtitle="Don't miss your next delivery"
              action={
                <div className="rounded-lg bg-blue-500/10 p-2 text-blue-400">
                  <Clock3 size={17} />
                </div>
              }
            />

            <div className="space-y-4">
              {[
                {
                  day: "18",
                  month: "DEC",
                  title: "Submit UI Design",
                  project: "E-commerce Platform",
                  urgent: true,
                },
                {
                  day: "19",
                  month: "DEC",
                  title: "Complete Frontend",
                  project: "Portfolio Website",
                  urgent: true,
                },
                {
                  day: "22",
                  month: "DEC",
                  title: "Final API Integration",
                  project: "REST API Development",
                  urgent: false,
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3"
                >
                  <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl border border-blue-400/15 bg-blue-500/[0.08]">
                    <span className="text-lg font-bold text-blue-300">
                      {item.day}
                    </span>
                    <span className="text-[9px] tracking-widest text-slate-500">
                      {item.month}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 truncate text-xs text-slate-500">
                      {item.project}
                    </p>
                  </div>

                  {item.urgent && (
                    <span className="h-2 w-2 shrink-0 rounded-full bg-amber-400" />
                  )}
                </div>
              ))}
            </div>

            <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-white/[0.08] py-3 text-sm text-slate-300 transition hover:border-blue-400/30 hover:text-blue-300">
              View Calendar <ArrowUpRight size={15} />
            </button>
          </div>
        </section>

        {/* Bottom section */}
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Recent activity */}
          <div className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/90 p-5 sm:p-6">
            <SectionHeading
              title="Recent Activity"
              subtitle="Your latest freelance updates"
              action={
                <button className="rounded-lg p-2 text-slate-400 transition hover:bg-white/5 hover:text-white">
                  <MoreHorizontal size={20} />
                </button>
              }
            />

            <div className="space-y-5">
              {activities.map((activity, index) => {
                const ActivityIcon = activity.icon;

                return (
                  <div key={index} className="flex gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${activity.bg} ${activity.color}`}
                    >
                      <ActivityIcon size={18} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-medium text-white">
                        {activity.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        {activity.description}
                      </p>
                      <p className="mt-1.5 text-[10px] text-slate-600">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Proposal summary */}
          <div className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/90 p-5 sm:p-6">
            <SectionHeading
              title="Proposal Overview"
              subtitle="See how your applications are performing"
              action={
                <div className="rounded-lg bg-indigo-500/10 p-2 text-indigo-300">
                  <FileText size={17} />
                </div>
              }
            />

            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  label: "Submitted",
                  value: "24",
                  color: "text-blue-400",
                  bg: "bg-blue-400/10",
                },
                {
                  label: "Accepted",
                  value: "08",
                  color: "text-emerald-400",
                  bg: "bg-emerald-400/10",
                },
                {
                  label: "Pending",
                  value: "10",
                  color: "text-amber-400",
                  bg: "bg-amber-400/10",
                },
                {
                  label: "Rejected",
                  value: "06",
                  color: "text-slate-400",
                  bg: "bg-slate-400/10",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4"
                >
                  <div
                    className={`mb-3 flex h-8 w-8 items-center justify-center rounded-lg ${item.bg} ${item.color}`}
                  >
                    <FileText size={15} />
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    {item.value}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">{item.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-blue-400/10 bg-blue-500/[0.06] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400">
                    Proposal success rate
                  </p>
                  <p className="mt-1 text-xl font-bold text-white">33.3%</p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-500/15 text-blue-300">
                  <TrendingUp size={22} />
                </div>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/[0.08]">
                <div className="h-full w-1/3 rounded-full bg-gradient-to-r from-blue-500 to-indigo-400" />
              </div>
            </div>
          </div>
        </section>

        {/* Profile completion banner */}
        <section className="relative mt-8 overflow-hidden rounded-2xl border border-blue-400/20 bg-gradient-to-r from-[#101e40] via-[#101a35] to-[#11112c] p-5 sm:p-7">
          <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-blue-500/20 blur-[90px]" />

          <div className="relative flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-300/20 bg-blue-400/10 text-blue-300">
                <UserRound size={23} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-white">
                  Complete your freelancer profile
                </h2>
                <p className="mt-1 max-w-xl text-xs leading-5 text-slate-400">
                  Add your portfolio, skills and experience to improve your
                  visibility and attract more clients.
                </p>

                <div className="mt-4 flex items-center gap-3">
                  <div className="h-2 w-40 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-[75%] rounded-full bg-gradient-to-r from-blue-400 to-indigo-500" />
                  </div>
                  <span className="text-xs font-semibold text-blue-300">
                    75% completed
                  </span>
                </div>
              </div>
            </div>

            <button className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:scale-[1.03]">
              Complete Profile <ArrowUpRight size={16} />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default FreelancerDashboard;
