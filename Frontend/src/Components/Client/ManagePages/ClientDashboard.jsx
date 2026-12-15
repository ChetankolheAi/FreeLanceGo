
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Wallet,
  BriefcaseBusiness,
  FileText,
  Users,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  
  CheckCircle2,
  Plus,
  Search,
  Sparkles,
  MessageCircle,
  CalendarDays,
  ChevronRight,
  
  
  UserRound,
  Code2,
  
  
  Eye,
  
  Activity,
  FolderKanban,
  Bell,
  Star,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";

// --------------------------------------------------
// DEMO DATA
// --------------------------------------------------

const spendingData = [
  { month: "Jan", amount: 12000 },
  { month: "Feb", amount: 18000 },
  { month: "Mar", amount: 15000 },
  { month: "Apr", amount: 24000 },
  { month: "May", amount: 20000 },
  { month: "Jun", amount: 28000 },
  { month: "Jul", amount: 25000 },
  { month: "Aug", amount: 35000 },
  { month: "Sep", amount: 30000 },
  { month: "Oct", amount: 42000 },
  { month: "Nov", amount: 38000 },
  { month: "Dec", amount: 48000 },
];

const projectActivity = [
  { day: "Mon", activity: 4 },
  { day: "Tue", activity: 7 },
  { day: "Wed", activity: 5 },
  { day: "Thu", activity: 9 },
  { day: "Fri", activity: 6 },
  { day: "Sat", activity: 8 },
  { day: "Sun", activity: 10 },
];

const projects = [
  {
    id: 1,
    title: "E-commerce Website Development",
    category: "Web Development",
    freelancer: "Rahul Sharma",
    initials: "RS",
    budget: "₹45,000",
    progress: 75,
    deadline: "18 Dec 2026",
    status: "IN PROGRESS",
    color: "from-blue-500 to-indigo-600",
  },
  {
    id: 2,
    title: "Mobile App UI/UX Design",
    category: "UI/UX Design",
    freelancer: "Priya Patel",
    initials: "PP",
    budget: "₹25,000",
    progress: 45,
    deadline: "22 Dec 2026",
    status: "IN PROGRESS",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: 3,
    title: "Spring Boot REST API",
    category: "Backend Development",
    freelancer: "Amit Verma",
    initials: "AV",
    budget: "₹35,000",
    progress: 90,
    deadline: "16 Dec 2026",
    status: "REVIEW",
    color: "from-cyan-500 to-blue-600",
  },
];

const proposals = [
  {
    id: 1,
    name: "Arjun Mehta",
    initials: "AM",
    title: "React Dashboard Development",
    price: "₹32,000",
    duration: "15 days",
    rating: "4.9",
    reviews: 28,
    skills: ["React", "Tailwind CSS", "Node.js"],
  },
  {
    id: 2,
    name: "Sneha Kulkarni",
    initials: "SK",
    title: "React Dashboard Development",
    price: "₹28,000",
    duration: "12 days",
    rating: "5.0",
    reviews: 19,
    skills: ["React", "JavaScript", "UI Design"],
  },
  {
    id: 3,
    name: "Vikram Singh",
    initials: "VS",
    title: "Spring Boot Backend API",
    price: "₹22,000",
    duration: "10 days",
    rating: "4.8",
    reviews: 35,
    skills: ["Java", "Spring Boot", "MySQL"],
  },
];

const activities = [
  {
    id: 1,
    title: "New proposal received",
    description: "Arjun Mehta submitted a proposal for React Dashboard.",
    time: "10 minutes ago",
    icon: FileText,
  },
  {
    id: 2,
    title: "Milestone submitted",
    description: "Rahul Sharma submitted the homepage development.",
    time: "1 hour ago",
    icon: CheckCircle2,
  },
  {
    id: 3,
    title: "Payment completed",
    description: "₹12,000 payment released for completed milestone.",
    time: "Yesterday",
    icon: Wallet,
  },
  {
    id: 4,
    title: "New message",
    description: "Priya Patel sent you a message.",
    time: "Yesterday",
    icon: MessageCircle,
  },
];

const deadlines = [
  {
    title: "Spring Boot REST API",
    freelancer: "Amit Verma",
    date: "16 Dec",
    days: "1 day left",
  },
  {
    title: "E-commerce Website",
    freelancer: "Rahul Sharma",
    date: "18 Dec",
    days: "3 days left",
  },
  {
    title: "Mobile App UI/UX",
    freelancer: "Priya Patel",
    date: "22 Dec",
    days: "7 days left",
  },
];

// --------------------------------------------------
// REUSABLE COMPONENTS
// --------------------------------------------------

function StatCard({
  title,
  value,
  change,
  description,
  icon: Icon,
  positive = true,
}) {
  return (
    <div className="group rounded-2xl border border-blue-400/10 bg-[#0c1225]/80 p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:bg-[#101a35]">
      <div className="flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
          <Icon size={21} />
        </div>

        <span
          className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs ${
            positive
              ? "bg-emerald-500/10 text-emerald-400"
              : "bg-amber-500/10 text-amber-400"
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

      <p className="mt-5 text-sm text-gray-400">{title}</p>

      <h2 className="mt-1 text-2xl font-bold text-white">
        {value}
      </h2>

      <p className="mt-2 text-xs text-gray-500">{description}</p>
    </div>
  );
}

function SectionHeading({ title, subtitle, link, to }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <div>
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        <p className="mt-1 text-xs text-gray-500">{subtitle}</p>
      </div>

      {link && (
        <Link
          to={to}
          className="flex shrink-0 items-center gap-1 text-sm text-blue-400 transition hover:text-blue-300"
        >
          {link}
          <ChevronRight size={16} />
        </Link>
      )}
    </div>
  );
}

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border border-blue-400/20 bg-[#101a35] p-3 shadow-xl">
        <p className="text-xs text-gray-400">{label}</p>
        <p className="mt-1 font-semibold text-blue-400">
          ₹{payload[0].value.toLocaleString("en-IN")}
        </p>
      </div>
    );
  }

  return null;
}

// --------------------------------------------------
// MAIN DASHBOARD
// --------------------------------------------------

function ClientDashboard() {
  const [period, setPeriod] = useState("12 Months");

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#050509] pt-24 text-white">

      {/* BACKGROUND EFFECTS */}

      <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-blue-600/10 blur-[140px]" />

      <div className="pointer-events-none absolute -right-40 top-[500px] h-[400px] w-[400px] rounded-full bg-indigo-600/10 blur-[140px]" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(59,130,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.5) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      {/* MAIN CONTENT */}

      <main className="relative mx-auto w-full max-w-[1130px] px-4 pb-16 pt-7 sm:px-6">

        {/* WELCOME SECTION */}

        <section className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-blue-400">
              <Sparkles size={16} />
              CLIENT WORKSPACE
            </div>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Welcome back, <span className="text-blue-400">Alex!</span>
            </h1>

            <p className="mt-2 text-sm text-gray-400">
              Here's what's happening with your projects today.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/client/browse-freelancer"
              className="flex items-center gap-2 rounded-xl border border-blue-400/20 bg-[#0c1225] px-4 py-3 text-sm font-medium text-gray-200 transition hover:border-blue-400/50 hover:text-blue-400"
            >
              <Search size={17} />
              Find Talent
            </Link>

            <Link
              to="/client/post-project"
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:scale-[1.02]"
            >
              <Plus size={18} />
              Post a Project
            </Link>
          </div>
        </section>

        {/* STAT CARDS */}

        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <StatCard
            title="Total Projects"
            value="18"
            change="+3"
            description="Compared to last month"
            icon={BriefcaseBusiness}
          />

          <StatCard
            title="Active Projects"
            value="06"
            change="+2"
            description="Currently in progress"
            icon={FolderKanban}
          />

          <StatCard
            title="Total Spent"
            value="₹2.45L"
            change="+12.5%"
            description="Compared to last month"
            icon={Wallet}
          />

          <StatCard
            title="Pending Proposals"
            value="12"
            change="4 new"
            description="Waiting for your review"
            icon={FileText}
            positive={false}
          />

        </section>

        {/* SPENDING CHART + PROJECT ACTIVITY */}

        <section className="mb-8 grid grid-cols-1 gap-5 xl:grid-cols-[1.6fr_1fr]">

          {/* SPENDING ANALYTICS */}

          <div className="rounded-2xl border border-blue-400/10 bg-[#0c1225]/80 p-5 sm:p-6">

            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-semibold text-white">
                  Spending Overview
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Track your project expenses
                </p>
              </div>

              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="rounded-lg border border-blue-400/20 bg-[#101a35] px-3 py-2 text-xs text-gray-300 outline-none"
              >
                <option>12 Months</option>
                <option>6 Months</option>
                <option>3 Months</option>
              </select>
            </div>

            <div className="mb-5">
              <p className="text-xs text-gray-500">Total Spending</p>
              <div className="mt-1 flex items-end gap-3">
                <h2 className="text-3xl font-bold text-white">
                  ₹2,45,000
                </h2>
                <span className="mb-1 flex items-center text-xs text-emerald-400">
                  <TrendingUp size={14} className="mr-1" />
                  12.5%
                </span>
              </div>
            </div>

            <div className="h-[230px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={spendingData}>
                  <defs>
                    <linearGradient id="spendingGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    stroke="#ffffff"
                    strokeOpacity={0.05}
                    vertical={false}
                  />

                  <XAxis
                    dataKey="month"
                    stroke="#64748b"
                    tickLine={false}
                    axisLine={false}
                    fontSize={11}
                  />

                  <YAxis
                    stroke="#64748b"
                    tickLine={false}
                    axisLine={false}
                    fontSize={11}
                    tickFormatter={(value) => `₹${value / 1000}k`}
                  />

                  <Tooltip content={<CustomTooltip />} />

                  <Area
                    type="monotone"
                    dataKey="amount"
                    stroke="#3b82f6"
                    strokeWidth={2.5}
                    fill="url(#spendingGradient)"
                    activeDot={{ r: 5, fill: "#60a5fa" }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* PROJECT ACTIVITY */}

          <div className="rounded-2xl border border-blue-400/10 bg-[#0c1225]/80 p-5 sm:p-6">

            <div className="mb-5">
              <h2 className="font-semibold text-white">
                Project Activity
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Your weekly project activity
              </p>
            </div>

            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                <Activity size={21} />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white">49</h3>
                <p className="text-xs text-gray-500">Total activities this week</p>
              </div>
            </div>

            <div className="h-[160px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={projectActivity}>
                  <CartesianGrid
                    stroke="#ffffff"
                    strokeOpacity={0.05}
                    vertical={false}
                  />

                  <XAxis
                    dataKey="day"
                    stroke="#64748b"
                    tickLine={false}
                    axisLine={false}
                    fontSize={11}
                  />

                  <YAxis hide />

                  <Tooltip
                    contentStyle={{
                      background: "#101a35",
                      border: "1px solid rgba(59,130,246,0.2)",
                      borderRadius: "12px",
                      color: "#fff",
                    }}
                  />

                  <Line
                    type="monotone"
                    dataKey="activity"
                    stroke="#818cf8"
                    strokeWidth={3}
                    dot={{ fill: "#818cf8", r: 3 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 rounded-xl border border-blue-400/10 bg-blue-500/5 p-3">
              <div className="flex items-center gap-2 text-sm text-blue-300">
                <Sparkles size={15} />
                Keep your projects moving!
              </div>
              <p className="mt-1 text-xs leading-5 text-gray-500">
                Review proposals and communicate with freelancers to stay on track.
              </p>
            </div>
          </div>

        </section>

        {/* ACTIVE PROJECTS */}

        <section className="mb-8">

          <SectionHeading
            title="Active Projects"
            subtitle="Monitor the progress of your ongoing projects"
            link="View all"
            to="/client/active-projects"
          />

          <div className="space-y-4">

            {projects.map((project) => (
              <div
                key={project.id}
                className="rounded-2xl border border-blue-400/10 bg-[#0c1225]/80 p-5 transition hover:border-blue-400/25"
              >

                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">

                  <div className="flex items-start gap-3">
                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${project.color}`}>
                      <Code2 size={20} className="text-white" />
                    </div>

                    <div>
                      <h3 className="font-semibold text-white">
                        {project.title}
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        {project.category}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-gray-400">
                        <span className="flex items-center gap-1.5">
                          <UserRound size={14} className="text-blue-400" />
                          {project.freelancer}
                        </span>

                        <span className="flex items-center gap-1.5">
                          <Wallet size={14} className="text-blue-400" />
                          {project.budget}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <span className={`rounded-full px-3 py-1.5 text-[10px] font-semibold tracking-wide ${
                      project.status === "REVIEW"
                        ? "bg-amber-500/10 text-amber-400"
                        : "bg-blue-500/10 text-blue-400"
                    }`}>
                      {project.status}
                    </span>

                    <Link
                      to={`/client/projects/${project.id}`}
                      className="flex items-center gap-1 rounded-lg border border-blue-400/20 px-3 py-2 text-xs text-gray-300 transition hover:bg-blue-500/10 hover:text-blue-400"
                    >
                      <Eye size={14} />
                      Details
                    </Link>
                  </div>

                </div>

                <div className="mt-5">
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="text-gray-500">Project Progress</span>
                    <span className="font-semibold text-blue-400">
                      {project.progress}%
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>

                  <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
                    <span className="flex items-center gap-1.5">
                      <CalendarDays size={13} />
                      Deadline: {project.deadline}
                    </span>
                    <span>{project.progress}% completed</span>
                  </div>
                </div>

              </div>
            ))}

          </div>
        </section>

        {/* PROPOSALS + DEADLINES */}

        <section className="mb-8 grid grid-cols-1 gap-5 xl:grid-cols-[1.5fr_1fr]">

          {/* RECENT PROPOSALS */}

          <div className="rounded-2xl border border-blue-400/10 bg-[#0c1225]/80 p-5 sm:p-6">

            <SectionHeading
              title="Recent Proposals"
              subtitle="Freelancers interested in your projects"
              link="View all"
              to="/client/proposals"
            />

            <div className="space-y-4">

              {proposals.map((proposal) => (
                <div
                  key={proposal.id}
                  className="rounded-xl border border-white/5 bg-white/[0.02] p-4 transition hover:border-blue-400/20 hover:bg-blue-500/[0.03]"
                >

                  <div className="flex items-start justify-between gap-3">

                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-indigo-700 text-sm font-bold text-white">
                        {proposal.initials}
                      </div>

                      <div>
                        <h3 className="text-sm font-semibold text-white">
                          {proposal.name}
                        </h3>

                        <p className="mt-1 text-xs text-gray-500">
                          {proposal.title}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="font-semibold text-blue-400">
                        {proposal.price}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {proposal.duration}
                      </p>
                    </div>

                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {proposal.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-blue-400/10 bg-blue-500/5 px-2 py-1 text-[10px] text-gray-400"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1 text-xs text-amber-400">
                      <Star size={13} fill="currentColor" />
                      {proposal.rating}
                      <span className="text-gray-500">
                        ({proposal.reviews} reviews)
                      </span>
                    </div>

                    <Link
                      to="/client/proposals"
                      className="flex items-center gap-1 text-xs font-medium text-blue-400 transition hover:text-blue-300"
                    >
                      Review Proposal
                      <ChevronRight size={14} />
                    </Link>
                  </div>

                </div>
              ))}

            </div>
          </div>

          {/* UPCOMING DEADLINES */}

          <div className="rounded-2xl border border-blue-400/10 bg-[#0c1225]/80 p-5 sm:p-6">

            <SectionHeading
              title="Upcoming Deadlines"
              subtitle="Keep track of important deliveries"
              link="View all"
              to="/client/active-projects"
            />

            <div className="space-y-5">

              {deadlines.map((item, index) => (
                <div key={index} className="flex gap-3">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                    <CalendarDays size={18} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-medium text-gray-200">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      {item.freelancer}
                    </p>

                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="text-xs text-gray-400">
                        {item.date}
                      </span>

                      <span className="rounded-full bg-blue-500/10 px-2 py-1 text-[10px] text-blue-400">
                        {item.days}
                      </span>
                    </div>
                  </div>

                </div>
              ))}

            </div>

            <div className="mt-6 rounded-xl border border-indigo-400/10 bg-indigo-500/5 p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-indigo-300">
                <Bell size={16} />
                Deadline Reminder
              </div>

              <p className="mt-2 text-xs leading-5 text-gray-500">
                Review pending submissions before their deadlines to avoid project delays.
              </p>
            </div>

          </div>

        </section>

        {/* RECENT ACTIVITY */}

        <section className="mb-8 rounded-2xl border border-blue-400/10 bg-[#0c1225]/80 p-5 sm:p-6">

          <SectionHeading
            title="Recent Activity"
            subtitle="Latest updates from your workspace"
            link="View all"
            to="/client/notifications"
          />

          <div className="space-y-5">

            {activities.map((activity, index) => {
              const Icon = activity.icon;

              return (
                <div key={activity.id} className="flex gap-3">

                  <div className="relative">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                      <Icon size={18} />
                    </div>

                    {index !== activities.length - 1 && (
                      <div className="absolute left-1/2 top-11 h-5 w-px -translate-x-1/2 bg-blue-400/15" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-medium text-gray-200">
                      {activity.title}
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      {activity.description}
                    </p>
                  </div>

                  <span className="shrink-0 text-[10px] text-gray-500 sm:text-xs">
                    {activity.time}
                  </span>

                </div>
              );
            })}

          </div>
        </section>

        {/* QUICK ACTIONS */}

        <section className="mb-5">

          <SectionHeading
            title="Quick Actions"
            subtitle="Get things done faster"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

            <Link
              to="/client/post-project"
              className="group rounded-2xl border border-blue-400/10 bg-[#0c1225]/80 p-5 transition hover:-translate-y-1 hover:border-blue-400/30"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition group-hover:bg-blue-500/20">
                <Plus size={21} />
              </div>

              <h3 className="font-semibold text-white">Post a Project</h3>
              <p className="mt-2 text-xs text-gray-500">
                Find the right talent for your next idea.
              </p>
            </Link>

            <Link
              to="/client/freelancers"
              className="group rounded-2xl border border-blue-400/10 bg-[#0c1225]/80 p-5 transition hover:-translate-y-1 hover:border-blue-400/30"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 transition group-hover:bg-indigo-500/20">
                <Users size={21} />
              </div>

              <h3 className="font-semibold text-white">Find Freelancers</h3>
              <p className="mt-2 text-xs text-gray-500">
                Discover skilled professionals.
              </p>
            </Link>

            <Link
              to="/client/proposals"
              className="group rounded-2xl border border-blue-400/10 bg-[#0c1225]/80 p-5 transition hover:-translate-y-1 hover:border-blue-400/30"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 transition group-hover:bg-purple-500/20">
                <FileText size={21} />
              </div>

              <h3 className="font-semibold text-white">Review Proposals</h3>
              <p className="mt-2 text-xs text-gray-500">
                Compare bids and hire the best talent.
              </p>
            </Link>

            <Link
              to="/client/messages"
              className="group rounded-2xl border border-blue-400/10 bg-[#0c1225]/80 p-5 transition hover:-translate-y-1 hover:border-blue-400/30"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 transition group-hover:bg-cyan-500/20">
                <MessageCircle size={21} />
              </div>

              <h3 className="font-semibold text-white">Messages</h3>
              <p className="mt-2 text-xs text-gray-500">
                Connect with your freelancers.
              </p>
            </Link>

          </div>
        </section>

        {/* FOOTER NOTE */}

        <div className="mt-10 border-t border-white/5 pt-5 text-center">
          <p className="text-xs text-gray-600">
            FreelanceGo Client Workspace · Dashboard data is currently for demonstration.
          </p>
        </div>

      </main>
    </div>
  );
}

export default ClientDashboard;
