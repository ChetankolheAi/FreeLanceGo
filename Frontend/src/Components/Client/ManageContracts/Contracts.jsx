
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Search,
  BriefcaseBusiness,
  CalendarDays,
  Clock3,
  CheckCircle2,
  AlertCircle,
  XCircle,
  ArrowUpRight,
  Eye,
  MessageCircle,
  ChevronRight,
  X,
  ShieldCheck,
  CircleDollarSign,
  LockKeyhole,
} from "lucide-react";

// Demo contract data
const initialContracts = [
  {
    id: "CON-2026-001",
    projectId: 1,
    project: "E-commerce Website Development",
    category: "Web Development",
    freelancer: "Arjun Sharma",
    freelancerRole: "Full Stack Developer",
    freelancerInitials: "AS",
    startDate: "2026-12-05",
    deadline: "2027-01-10",
    totalAmount: 45000,
    paidAmount: 15000,
    pendingAmount: 30000,
    status: "ACTIVE",
    deliveryType: "MILESTONE_BASED",
    description:
      "Development of a complete e-commerce platform with product listings, shopping cart, payment integration and admin dashboard.",
    milestones: [
      { id: 1, title: "Requirement & Planning", amount: 6000, status: "COMPLETED" },
      { id: 2, title: "Frontend Development", amount: 12000, status: "IN_PROGRESS" },
      { id: 3, title: "Backend Development", amount: 15000, status: "PENDING" },
      { id: 4, title: "Testing & Deployment", amount: 12000, status: "PENDING" },
    ],
  },
  {
    id: "CON-2026-002",
    projectId: 2,
    project: "Mobile App UI/UX Design",
    category: "UI/UX Design",
    freelancer: "Sneha Patil",
    freelancerRole: "UI/UX Designer",
    freelancerInitials: "SP",
    startDate: "2026-12-08",
    deadline: "2027-01-05",
    totalAmount: 28000,
    paidAmount: 8000,
    pendingAmount: 20000,
    status: "ACTIVE",
    deliveryType: "MILESTONE_BASED",
    description:
      "Designing a modern mobile application with user flows, wireframes, high-fidelity screens and an interactive prototype.",
    milestones: [
      { id: 1, title: "Research & User Flow", amount: 5000, status: "COMPLETED" },
      { id: 2, title: "Wireframes & Prototype", amount: 8000, status: "IN_PROGRESS" },
      { id: 3, title: "Final UI Screens", amount: 10000, status: "PENDING" },
      { id: 4, title: "Design Handover", amount: 5000, status: "PENDING" },
    ],
  },
  {
    id: "CON-2026-003",
    projectId: 3,
    project: "REST API Development",
    category: "Backend Development",
    freelancer: "Vikram Desai",
    freelancerRole: "Java Backend Developer",
    freelancerInitials: "VD",
    startDate: "2026-11-20",
    deadline: "2026-12-16",
    totalAmount: 18000,
    paidAmount: 18000,
    pendingAmount: 0,
    status: "COMPLETED",
    deliveryType: "SINGLE_DELIVERY",
    description:
      "Building secure REST APIs with Spring Boot, JWT authentication, database integration and API documentation.",
    milestones: [
      { id: 1, title: "Complete API Development", amount: 18000, status: "COMPLETED" },
    ],
  },
  {
    id: "CON-2026-004",
    projectId: 4,
    project: "Brand Identity & Logo Design",
    category: "Graphic Design",
    freelancer: "Aisha Khan",
    freelancerRole: "Brand Designer",
    freelancerInitials: "AK",
    startDate: "2026-12-14",
    deadline: "2027-01-02",
    totalAmount: 12000,
    paidAmount: 0,
    pendingAmount: 12000,
    status: "PENDING",
    deliveryType: "SINGLE_DELIVERY",
    description:
      "Creating a complete brand identity including logo concepts, typography, color palette and final brand assets.",
    milestones: [
      { id: 1, title: "Final Brand Assets", amount: 12000, status: "PENDING" },
    ],
  },
  {
    id: "CON-2026-005",
    projectId: 5,
    project: "Portfolio Website Development",
    category: "Web Development",
    freelancer: "Rahul Mehta",
    freelancerRole: "Frontend Developer",
    freelancerInitials: "RM",
    startDate: "2026-10-10",
    deadline: "2026-11-15",
    totalAmount: 22000,
    paidAmount: 22000,
    pendingAmount: 0,
    status: "COMPLETED",
    deliveryType: "MILESTONE_BASED",
    description:
      "A responsive personal portfolio website with project showcase, contact form and modern animations.",
    milestones: [
      { id: 1, title: "Design & Layout", amount: 7000, status: "COMPLETED" },
      { id: 2, title: "Development", amount: 10000, status: "COMPLETED" },
      { id: 3, title: "Final Delivery", amount: 5000, status: "COMPLETED" },
    ],
  },
  {
    id: "CON-2026-006",
    projectId: 6,
    project: "Social Media Campaign",
    category: "Digital Marketing",
    freelancer: "Priya Kulkarni",
    freelancerRole: "Digital Marketing Specialist",
    freelancerInitials: "PK",
    startDate: "2026-12-01",
    deadline: "2026-12-30",
    totalAmount: 15000,
    paidAmount: 0,
    pendingAmount: 15000,
    status: "CANCELLED",
    deliveryType: "SINGLE_DELIVERY",
    description:
      "Social media strategy, content calendar and promotional campaign planning.",
    milestones: [],
  },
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

const contractStatus = {
  ACTIVE: {
    label: "Active",
    color: "text-blue-300",
    badge: "border-blue-400/20 bg-blue-500/10",
    icon: Clock3,
  },
  COMPLETED: {
    label: "Completed",
    color: "text-emerald-300",
    badge: "border-emerald-400/20 bg-emerald-500/10",
    icon: CheckCircle2,
  },
  PENDING: {
    label: "Pending Start",
    color: "text-amber-300",
    badge: "border-amber-400/20 bg-amber-500/10",
    icon: AlertCircle,
  },
  CANCELLED: {
    label: "Cancelled",
    color: "text-gray-400",
    badge: "border-gray-400/20 bg-gray-500/10",
    icon: XCircle,
  },
};

function StatusBadge({ status }) {
  const config = contractStatus[status] || contractStatus.PENDING;
  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-medium ${config.badge} ${config.color}`}>
      <Icon size={12} />
      {config.label}
    </span>
  );
}

function StatCard({ icon: Icon, label, value, description }) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/80 p-5 transition hover:border-blue-400/20">
      <div className="flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-500/10 text-blue-300">
          <Icon size={19} />
        </div>
        <ArrowUpRight size={16} className="text-gray-600" />
      </div>
      <p className="mt-5 text-xs text-gray-400">{label}</p>
      <h3 className="mt-1 text-2xl font-semibold text-white">{value}</h3>
      <p className="mt-2 text-[10px] text-gray-500">{description}</p>
    </div>
  );
}

function MilestoneProgress({ milestones }) {
  const completed = milestones.filter(
    (milestone) => milestone.status === "COMPLETED"
  ).length;

  const percentage = milestones.length
    ? Math.round((completed / milestones.length) * 100)
    : 0;

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-[10px] text-gray-500">Milestone Progress</p>
        <p className="text-[10px] font-medium text-blue-300">
          {completed}/{milestones.length} completed
        </p>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

function ContractCard({ contract, onView }) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/80 p-5 transition hover:border-blue-400/20 sm:p-6">
      <div className="flex flex-col justify-between gap-4 lg:flex-row">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-500/10 text-blue-300">
            <FileText size={19} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-semibold text-white">{contract.project}</h3>
              <StatusBadge status={contract.status} />
            </div>
            <p className="mt-1 text-[10px] text-gray-500">
              {contract.id} · {contract.category}
            </p>
            <p className="mt-2 max-w-xl text-xs leading-5 text-gray-400">
              {contract.description}
            </p>
          </div>
        </div>

        <div className="lg:min-w-[150px] lg:text-right">
          <p className="text-[10px] text-gray-500">Contract Value</p>
          <p className="mt-1 text-xl font-semibold text-white">
            {formatCurrency(contract.totalAmount)}
          </p>
          <p className="mt-1 text-[10px] text-gray-500">
            {contract.deliveryType === "MILESTONE_BASED"
              ? "Milestone based"
              : "Single delivery"}
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 border-t border-white/[0.06] pt-5 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-[10px] text-gray-500">Freelancer</p>
          <div className="mt-2 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-blue-400/20 bg-blue-500/10 text-[10px] font-semibold text-blue-300">
              {contract.freelancerInitials}
            </div>
            <div>
              <p className="text-xs font-medium text-gray-200">{contract.freelancer}</p>
              <p className="text-[10px] text-gray-500">{contract.freelancerRole}</p>
            </div>
          </div>
        </div>

        <div>
          <p className="text-[10px] text-gray-500">Start Date</p>
          <p className="mt-2 flex items-center gap-2 text-xs text-gray-300">
            <CalendarDays size={13} className="text-blue-300" />
            {formatDate(contract.startDate)}
          </p>
        </div>

        <div>
          <p className="text-[10px] text-gray-500">Deadline</p>
          <p className="mt-2 flex items-center gap-2 text-xs text-gray-300">
            <Clock3 size={13} className="text-blue-300" />
            {formatDate(contract.deadline)}
          </p>
        </div>

        <div>
          <p className="text-[10px] text-gray-500">Paid Amount</p>
          <p className="mt-2 text-xs font-semibold text-emerald-300">
            {formatCurrency(contract.paidAmount)}
          </p>
          <p className="mt-1 text-[10px] text-gray-500">
            {formatCurrency(contract.pendingAmount)} remaining
          </p>
        </div>
      </div>

      {contract.status !== "CANCELLED" && (
        <div className="mt-6 border-t border-white/[0.06] pt-5">
          <MilestoneProgress milestones={contract.milestones} />
        </div>
      )}

      <div className="mt-5 flex flex-wrap justify-end gap-2 border-t border-white/[0.06] pt-4">
        <button
          onClick={() => onView(contract)}
          className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-xs font-medium text-gray-300 transition hover:border-blue-400/30 hover:bg-blue-500/10 hover:text-white"
        >
          <Eye size={14} />
          View Details
        </button>

        <Link
          to={`/client/projects/${contract.projectId}`}
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-700 px-4 py-2.5 text-xs font-semibold text-white transition hover:brightness-110"
        >
          View Project
          <ArrowUpRight size={14} />
        </Link>

        <Link
          to={`/client/messages?freelancer=${encodeURIComponent(contract.freelancer)}`}
          className="inline-flex items-center gap-2 rounded-lg border border-blue-400/20 bg-blue-500/10 px-4 py-2.5 text-xs font-medium text-blue-300 transition hover:bg-blue-500/20"
        >
          <MessageCircle size={14} />
          Message
        </Link>
      </div>
    </div>
  );
}

export default function Contracts() {
  const [contracts] = useState(initialContracts);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [selectedContract, setSelectedContract] = useState(null);

  // Statistics
  const totalValue = contracts.reduce(
    (sum, contract) => sum + contract.totalAmount,
    0
  );

  const activeCount = contracts.filter(
    (contract) => contract.status === "ACTIVE"
  ).length;

  const completedCount = contracts.filter(
    (contract) => contract.status === "COMPLETED"
  ).length;

  const pendingCount = contracts.filter(
    (contract) => contract.status === "PENDING"
  ).length;

  // Filters
  const filters = [
    { label: "All Contracts", value: "ALL" },
    { label: "Active", value: "ACTIVE" },
    { label: "Completed", value: "COMPLETED" },
    { label: "Pending", value: "PENDING" },
    { label: "Cancelled", value: "CANCELLED" },
  ];

  // Corrected filteredContracts logic
  // eslint-disable-next-line react-hooks/preserve-manual-memoization
  const filteredContracts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return contracts.filter((contract) => {
      const matchesSearch =
        contract.project.toLowerCase().includes(query) ||
        contract.freelancer.toLowerCase().includes(query) ||
        contract.id.toLowerCase().includes(query) ||
        contract.category.toLowerCase().includes(query);

      const matchesFilter =
        activeFilter === "ALL" || contract.status === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [contracts, search, activeFilter]);

  const stats = [
    {
      icon: FileText,
      label: "Total Contracts",
      value: contracts.length,
      description: "All your agreements",
    },
    {
      icon: BriefcaseBusiness,
      label: "Active Contracts",
      value: activeCount,
      description: "Currently in progress",
    },
    {
      icon: CheckCircle2,
      label: "Completed Contracts",
      value: completedCount,
      description: "Successfully delivered",
    },
    {
      icon: CircleDollarSign,
      label: "Total Contract Value",
      value: formatCurrency(totalValue),
      description: `${pendingCount} awaiting start`,
    },
  ];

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
              <ShieldCheck size={13} />
              CONTRACT MANAGEMENT
            </div>

            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              My <span className="text-blue-400">Contracts.</span>
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-gray-400">
              Manage your agreements, monitor project progress and keep track
              of payments with your freelancers.
            </p>
          </div>

          <Link
            to="/client/all-projects"
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-gradient-to-r from-blue-500 to-indigo-700 px-5 py-3 text-xs font-semibold text-white transition hover:bg-blue-500/20 sm:self-auto"
          >
            <BriefcaseBusiness size={15} />
            My Projects
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>

        {/* Overview banner */}
        <section className="relative mt-7 overflow-hidden rounded-2xl border border-blue-400/20 bg-gradient-to-br from-[#10234b] via-[#0d1731] to-[#10102b] p-6 sm:p-7">
          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border border-blue-300/10" />
          <div className="pointer-events-none absolute bottom-0 right-20 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2 text-xs text-blue-200">
                <ShieldCheck size={16} />
                Your FreelanceGo Agreements
              </div>

              <h2 className="mt-3 text-xl font-semibold text-white sm:text-2xl">
                Every project. One place.
              </h2>

              <p className="mt-2 max-w-lg text-xs leading-6 text-blue-100/60">
                Track your active agreements, monitor milestone completion
                and review payment progress without losing track of your work.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 md:min-w-[260px]">
              <div className="rounded-xl border border-white/10 bg-white/[0.05] p-4">
                <p className="text-[10px] text-blue-100/60">Active</p>
                <p className="mt-2 text-2xl font-semibold text-white">{activeCount}</p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.05] p-4">
                <p className="text-[10px] text-blue-100/60">Completed</p>
                <p className="mt-2 text-2xl font-semibold text-white">{completedCount}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Search and filters */}
        <section className="mt-9">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-semibold text-white">All Contracts</h2>
              <p className="mt-1 text-xs text-gray-500">
                View and manage your freelancer agreements.
              </p>
            </div>

            <span className="text-xs text-gray-500">
              {filteredContracts.length} contracts found
            </span>
          </div>

          <div className="relative mt-5">
            <Search
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by project, freelancer or contract ID..."
              className="w-full rounded-xl border border-white/10 bg-[#0c1225]/80 py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-400/40"
            />
          </div>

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
              </button>
            ))}
          </div>
        </section>

        {/* Contracts list */}
        <section className="mt-4 space-y-4">
          {filteredContracts.length > 0 ? (
            filteredContracts.map((contract) => (
              <ContractCard
                key={contract.id}
                contract={contract}
                onView={setSelectedContract}
              />
            ))
          ) : (
            <div className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/70 px-5 py-16 text-center">
              <FileText size={30} className="mx-auto text-blue-300" />
              <h3 className="mt-4 text-lg font-semibold text-white">
                No contracts found
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Try another search or change your status filter.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveFilter("ALL");
                }}
                className="mt-4 text-xs font-medium text-blue-300 hover:text-blue-200"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>

        {/* Escrow information */}
        <section className="mt-8 flex items-start gap-3 rounded-xl border border-blue-400/10 bg-blue-500/[0.04] p-4">
          <LockKeyhole size={17} className="mt-0.5 shrink-0 text-blue-300" />
          <div>
            <p className="text-xs font-semibold text-white">
              Payment protection through Escrow
            </p>
            <p className="mt-1 text-[11px] leading-5 text-gray-400">
              Fund your agreed milestones securely. Payments are released
              according to the contract after submitted work is reviewed
              and approved.
            </p>
            <Link
              to="/client/payments-escrow"
              className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-blue-300 hover:text-blue-200"
            >
              Manage Escrow Payments
              <ChevronRight size={13} />
            </Link>
          </div>
        </section>
      </main>

      {/* Contract Details Modal */}
      {selectedContract && (
        <div
          className="fixed inset-0 z-[10000] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedContract(null)}
        >
          <div
            className="my-auto w-full max-w-2xl rounded-2xl border border-blue-400/20 bg-[#0c1225] p-5 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-semibold text-white">
                    Contract Details
                  </h3>
                  <StatusBadge status={selectedContract.status} />
                </div>
                <p className="mt-1 text-[10px] text-gray-500">
                  {selectedContract.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedContract(null)}
                className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            {/* Project details */}
            <div className="mt-6 rounded-xl border border-white/[0.07] bg-white/[0.03] p-4">
              <p className="text-[10px] text-gray-500">PROJECT</p>
              <h2 className="mt-2 text-lg font-semibold text-white">
                {selectedContract.project}
              </h2>
              <p className="mt-2 text-xs leading-5 text-gray-400">
                {selectedContract.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-[10px] text-gray-400">
                <span className="flex items-center gap-1.5">
                  <CalendarDays size={13} className="text-blue-300" />
                  Started {formatDate(selectedContract.startDate)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock3 size={13} className="text-blue-300" />
                  Due {formatDate(selectedContract.deadline)}
                </span>
              </div>
            </div>

            {/* Contract value */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-4">
                <p className="text-[10px] text-gray-500">Total Value</p>
                <p className="mt-2 text-lg font-semibold text-white">
                  {formatCurrency(selectedContract.totalAmount)}
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-4">
                <p className="text-[10px] text-gray-500">Paid</p>
                <p className="mt-2 text-lg font-semibold text-emerald-300">
                  {formatCurrency(selectedContract.paidAmount)}
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-4">
                <p className="text-[10px] text-gray-500">Remaining</p>
                <p className="mt-2 text-lg font-semibold text-blue-300">
                  {formatCurrency(selectedContract.pendingAmount)}
                </p>
              </div>
            </div>

            {/* Freelancer */}
            <div className="mt-5">
              <h4 className="text-xs font-semibold text-white">
                Assigned Freelancer
              </h4>
              <div className="mt-3 flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] p-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-blue-400/20 bg-blue-500/10 text-xs font-semibold text-blue-300">
                  {selectedContract.freelancerInitials}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">
                    {selectedContract.freelancer}
                  </p>
                  <p className="mt-1 text-[10px] text-gray-500">
                    {selectedContract.freelancerRole}
                  </p>
                </div>
              </div>
            </div>

            {/* Milestones */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold text-white">
                  Contract Milestones
                </h4>
                <span className="text-[10px] text-gray-500">
                  {selectedContract.milestones.length} milestones
                </span>
              </div>

              <div className="mt-3 space-y-3">
                {selectedContract.milestones.length > 0 ? (
                  selectedContract.milestones.map((milestone, index) => (
                    <div
                      key={milestone.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-400/15 bg-blue-500/10 text-[10px] text-blue-300">
                          {String(index + 1).padStart(2, "0")}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium text-gray-200">
                            {milestone.title}
                          </p>
                          <p className="mt-1 text-[10px] text-gray-500">
                            {formatCurrency(milestone.amount)}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`shrink-0 rounded-full border px-2.5 py-1 text-[9px] ${
                          milestone.status === "COMPLETED"
                            ? "border-emerald-400/20 bg-emerald-500/10 text-emerald-300"
                            : milestone.status === "IN_PROGRESS"
                              ? "border-blue-400/20 bg-blue-500/10 text-blue-300"
                              : "border-white/10 bg-white/[0.04] text-gray-400"
                        }`}
                      >
                        {milestone.status.replace("_", " ")}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-4 text-xs text-gray-500">
                    No milestones available for this contract.
                  </p>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to={`/client/projects/${selectedContract.projectId}`}
                onClick={() => setSelectedContract(null)}
                className="flex-1 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-700 py-3 text-center text-xs font-semibold text-white transition hover:brightness-110"
              >
                View Project
              </Link>
              <Link
                to="/client/payments-escrow"
                onClick={() => setSelectedContract(null)}
                className="flex-1 rounded-xl border border-blue-400/20 bg-blue-500/10 py-3 text-center text-xs font-semibold text-blue-300 transition hover:bg-blue-500/20"
              >
                View Escrow
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
