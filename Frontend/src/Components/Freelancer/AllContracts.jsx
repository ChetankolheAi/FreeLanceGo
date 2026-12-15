
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Search,
  Filter,
  BriefcaseBusiness,
  CalendarDays,
  Clock3,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Wallet,
  ArrowUpRight,
  Eye,
  X,
  Layers3,
  IndianRupee,
  ChevronRight,
  ShieldCheck,
  RotateCcw,

} from "lucide-react";

const initialContracts = [
  {
    id: "CON-2026-001",
    projectId: 101,
    project: "Full Stack E-commerce Website",
    category: "Web Development",
    client: "Morgan Technologies",
    clientRating: 4.8,
    clientEmail: "contact@morgantech.example",
    amount: 45000,
    paidAmount: 10000,
    escrowAmount: 15000,
    remainingAmount: 20000,
    startDate: "2026-11-25",
    deadline: "2027-01-10",
    status: "ACTIVE",
    deliveryType: "MILESTONE_BASED",
    completedMilestones: 2,
    totalMilestones: 4,
    description:
      "Develop a full-stack e-commerce platform with authentication, product management, shopping cart and order processing.",
    milestones: [
      { title: "UI Development", amount: 10000, status: "COMPLETED" },
      { title: "Backend API Development", amount: 15000, status: "COMPLETED" },
      { title: "Payment Integration", amount: 10000, status: "IN_PROGRESS" },
      { title: "Testing & Deployment", amount: 10000, status: "PENDING" },
    ],
  },
  {
    id: "CON-2026-002",
    projectId: 102,
    project: "Mobile App UI/UX Design",
    category: "UI/UX Design",
    client: "Pixel Studios",
    clientRating: 4.9,
    clientEmail: "hello@pixelstudios.example",
    amount: 18000,
    paidAmount: 18000,
    escrowAmount: 0,
    remainingAmount: 0,
    startDate: "2026-11-05",
    deadline: "2026-12-05",
    status: "COMPLETED",
    deliveryType: "SINGLE_DELIVERY",
    completedMilestones: 1,
    totalMilestones: 1,
    description:
      "Design a modern mobile application interface with user flows, responsive screens and interactive prototypes.",
    milestones: [
      { title: "Final Design Delivery", amount: 18000, status: "COMPLETED" },
    ],
  },
  {
    id: "CON-2026-003",
    projectId: 103,
    project: "Spring Boot REST API Development",
    category: "Backend Development",
    client: "TechNova Solutions",
    clientRating: 4.7,
    clientEmail: "projects@technova.example",
    amount: 30000,
    paidAmount: 5000,
    escrowAmount: 10000,
    remainingAmount: 15000,
    startDate: "2026-12-01",
    deadline: "2027-01-15",
    status: "ACTIVE",
    deliveryType: "MILESTONE_BASED",
    completedMilestones: 1,
    totalMilestones: 3,
    description:
      "Build REST APIs using Spring Boot, Hibernate and MySQL with validation and secure authentication.",
    milestones: [
      { title: "Database and Entity Setup", amount: 5000, status: "COMPLETED" },
      { title: "API Development", amount: 15000, status: "IN_PROGRESS" },
      { title: "Testing and Documentation", amount: 10000, status: "PENDING" },
    ],
  },
  {
    id: "CON-2026-004",
    projectId: 104,
    project: "React Frontend Development",
    category: "Frontend Development",
    client: "Creative Labs",
    clientRating: 4.6,
    clientEmail: "team@creativelabs.example",
    amount: 22000,
    paidAmount: 0,
    escrowAmount: 0,
    remainingAmount: 22000,
    startDate: null,
    deadline: "2027-01-25",
    status: "PENDING",
    deliveryType: "SINGLE_DELIVERY",
    completedMilestones: 0,
    totalMilestones: 1,
    description:
      "Develop a responsive React frontend with reusable components and API integration.",
    milestones: [
      { title: "Complete Frontend Delivery", amount: 22000, status: "PENDING" },
    ],
  },
  {
    id: "CON-2026-005",
    projectId: 105,
    project: "Portfolio Website Development",
    category: "Web Development",
    client: "Digital Edge",
    clientRating: 4.5,
    clientEmail: "admin@digitaledge.example",
    amount: 12000,
    paidAmount: 0,
    escrowAmount: 0,
    remainingAmount: 0,
    startDate: "2026-10-20",
    deadline: "2026-11-05",
    status: "CANCELLED",
    deliveryType: "SINGLE_DELIVERY",
    completedMilestones: 0,
    totalMilestones: 1,
    description:
      "A portfolio website contract that was cancelled before work began.",
    milestones: [
      { title: "Website Delivery", amount: 12000, status: "CANCELLED" },
    ],
  },
  {
    id: "CON-2026-006",
    projectId: 106,
    project: "Database Design and Optimization",
    category: "Database Development",
    client: "NextGen Systems",
    clientRating: 4.8,
    clientEmail: "support@nextgen.example",
    amount: 25000,
    paidAmount: 25000,
    escrowAmount: 0,
    remainingAmount: 0,
    startDate: "2026-10-01",
    deadline: "2026-11-15",
    status: "COMPLETED",
    deliveryType: "MILESTONE_BASED",
    completedMilestones: 3,
    totalMilestones: 3,
    description:
      "Database schema design, SQL query optimization and database performance improvements.",
    milestones: [
      { title: "Database Analysis", amount: 5000, status: "COMPLETED" },
      { title: "Schema Optimization", amount: 10000, status: "COMPLETED" },
      { title: "Final Testing", amount: 10000, status: "COMPLETED" },
    ],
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
    label: "Pending",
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

function MilestoneProgress({ completed, total }) {
  const percentage = total ? (completed / total) * 100 : 0;

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs text-slate-400">Milestone Progress</span>
        <span className="text-xs font-semibold text-blue-300">
          {completed}/{total}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/[0.07]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

function ContractCard({ contract, onView }) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/85 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-blue-400/25 hover:shadow-lg hover:shadow-blue-950/20 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-blue-400">
            {contract.category}
          </p>
          <h3 className="mt-2 text-base font-semibold text-white sm:text-lg">
            {contract.project}
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            {contract.id} · {contract.client}
          </p>
        </div>
        <StatusBadge status={contract.status} />
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-white/[0.05] bg-[#080d1b] p-4 sm:grid-cols-4">
        <div>
          <p className="text-[11px] text-slate-500">Contract Value</p>
          <p className="mt-1 text-sm font-bold text-white">
            {formatCurrency(contract.amount)}
          </p>
        </div>
        <div>
          <p className="text-[11px] text-slate-500">Paid / Released</p>
          <p className="mt-1 text-sm font-semibold text-emerald-300">
            {formatCurrency(contract.paidAmount)}
          </p>
        </div>
        <div>
          <p className="text-[11px] text-slate-500">In Escrow</p>
          <p className="mt-1 text-sm font-semibold text-blue-300">
            {formatCurrency(contract.escrowAmount)}
          </p>
        </div>
        <div>
          <p className="text-[11px] text-slate-500">Remaining</p>
          <p className="mt-1 text-sm font-semibold text-slate-200">
            {formatCurrency(contract.remainingAmount)}
          </p>
        </div>
      </div>

      <div className="mt-5">
        <MilestoneProgress
          completed={contract.completedMilestones}
          total={contract.totalMilestones}
        />
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/[0.06] pt-4">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <CalendarDays size={14} className="text-blue-400" />
          <span>Start: {formatDate(contract.startDate)}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Clock3 size={14} className="text-blue-400" />
          <span>Deadline: {formatDate(contract.deadline)}</span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <span className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-3 py-2 text-[11px] text-slate-400">
          {contract.deliveryType === "MILESTONE_BASED"
            ? "Milestone Based"
            : "Single Delivery"}
        </span>
        <div className="flex gap-2">
          <button
            onClick={() => onView(contract)}
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2.5 text-xs font-semibold text-slate-300 transition hover:border-blue-400/30 hover:text-blue-300"
          >
            <Eye size={14} />
            Details
          </button>

          {contract.status === "ACTIVE" && (
            <Link
              to={`/freelancer/contracts/${contract.id}`}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:brightness-110"
            >
              Manage Work <ChevronRight size={14} />
            </Link>
          )}

          {contract.status === "COMPLETED" && (
            <Link
              to="/freelancer/earnings"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-500/10 px-4 py-2.5 text-xs font-semibold text-blue-300 hover:bg-blue-500/20"
            >
              Payments <Wallet size={14} />
            </Link>
          )}

          {contract.status === "PENDING" && (
            <span className="rounded-lg border border-amber-400/15 bg-amber-400/[0.06] px-3 py-2.5 text-xs text-amber-300">
              Awaiting Start
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AllContracts() {
  const [contracts] = useState(initialContracts);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [deliveryFilter, setDeliveryFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("NEWEST");
  const [selectedContract, setSelectedContract] = useState(null);

  const stats = useMemo(() => ({
    total: contracts.length,
    active: contracts.filter((c) => c.status === "ACTIVE").length,
    completed: contracts.filter((c) => c.status === "COMPLETED").length,
    pending: contracts.filter((c) => c.status === "PENDING").length,
    totalValue: contracts
      .filter((c) => c.status !== "CANCELLED")
      .reduce((sum, c) => sum + c.amount, 0),
  }), [contracts]);

  const filteredContracts = useMemo(() => {
    let result = contracts.filter((contract) => {
      const query = search.trim().toLowerCase();

      const matchesSearch =
        contract.project.toLowerCase().includes(query) ||
        contract.client.toLowerCase().includes(query) ||
        contract.id.toLowerCase().includes(query) ||
        contract.category.toLowerCase().includes(query);

      const matchesStatus =
        activeFilter === "ALL" || contract.status === activeFilter;

      const matchesDelivery =
        deliveryFilter === "ALL" || contract.deliveryType === deliveryFilter;

      return matchesSearch && matchesStatus && matchesDelivery;
    });

    result = [...result].sort((a, b) => {
      if (sortBy === "NEWEST") {
        return new Date(b.startDate || b.deadline) - new Date(a.startDate || a.deadline);
      }
      if (sortBy === "OLDEST") {
        return new Date(a.startDate || a.deadline) - new Date(b.startDate || b.deadline);
      }
      if (sortBy === "HIGHEST_VALUE") return b.amount - a.amount;
      if (sortBy === "LOWEST_VALUE") return a.amount - b.amount;
      if (sortBy === "DEADLINE") return new Date(a.deadline) - new Date(b.deadline);
      return 0;
    });

    return result;
  }, [contracts, search, activeFilter, deliveryFilter, sortBy]);

  const resetFilters = () => {
    setSearch("");
    setActiveFilter("ALL");
    setDeliveryFilter("ALL");
    setSortBy("NEWEST");
  };

  const filters = [
    { label: "All Contracts", value: "ALL", count: stats.total },
    { label: "Active", value: "ACTIVE", count: stats.active },
    { label: "Completed", value: "COMPLETED", count: stats.completed },
    { label: "Pending", value: "PENDING", count: stats.pending },
    {
      label: "Cancelled",
      value: "CANCELLED",
      count: contracts.filter((c) => c.status === "CANCELLED").length,
    },
  ];

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#050509] pt-24 text-white font-outfit">
      {/* Background effects */}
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

      <main className="relative mx-auto w-full max-w-[1100px] px-4 pb-16 pt-7 sm:px-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs text-blue-400">
              <FileText size={15} />
              <span>Freelancer Workspace</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              All <span className="bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">Contracts</span>
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Manage your agreements, monitor milestones and track contract payments.
            </p>
          </div>

          <Link
            to="/freelancer/projects"
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:brightness-110 sm:self-center"
          >
            <BriefcaseBusiness size={16} />
            Find Projects
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatCard icon={Layers3} label="Total Contracts" value={stats.total} description="All agreements" />
          <StatCard icon={BriefcaseBusiness} label="Active Contracts" value={stats.active} description="Currently in progress" />
          <StatCard icon={CheckCircle2} label="Completed" value={stats.completed} description="Successfully finished" />
          <StatCard icon={IndianRupee} label="Contract Value" value={formatCurrency(stats.totalValue)} description="Excluding cancelled contracts" />
        </div>

        {/* Escrow banner */}
        <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-blue-400/15 bg-gradient-to-r from-blue-500/[0.10] to-indigo-500/[0.06] p-5 sm:flex-row sm:items-center">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
            <ShieldCheck size={20} />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-white">
              Your contracts and escrow payments
            </h3>
            <p className="mt-1 text-xs leading-5 text-slate-400">
              Track milestone funding and payment releases for your active contracts.
            </p>
          </div>
          <Link
            to="/freelancer/earnings"
            className="inline-flex items-center gap-2 self-start text-xs font-semibold text-blue-300 hover:text-blue-200 sm:self-center"
          >
            View Payments <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* Search */}
        <div className="mt-8">
          <div className="relative">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by project, client, contract ID or category..."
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

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <select
              value={deliveryFilter}
              onChange={(e) => setDeliveryFilter(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#080d1b] px-3 py-3 text-xs text-slate-300 outline-none focus:border-blue-400/40"
            >
              <option value="ALL">All Contract Types</option>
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
              <option value="HIGHEST_VALUE">Highest Contract Value</option>
              <option value="LOWEST_VALUE">Lowest Contract Value</option>
              <option value="DEADLINE">Nearest Deadline</option>
            </select>
          </div>

          <div className="mt-4 flex justify-end">
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition hover:text-blue-300"
            >
              <RotateCcw size={13} />
              Reset Filters
            </button>
          </div>
        </div>

        {/* Contracts list */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Your Contracts
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Showing {filteredContracts.length} of {contracts.length} contracts
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-4">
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
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300">
                <FileText size={25} />
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">
                No contracts found
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Try changing your filters or search for another contract.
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
      </main>

      {/* Contract details modal */}
      {selectedContract && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm">
          <div className="my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-blue-400/15 bg-[#0c1225] p-6 shadow-2xl shadow-black/50">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-blue-400">{selectedContract.id}</p>
                <h2 className="mt-2 text-xl font-bold text-white">
                  Contract Details
                </h2>
              </div>
              <button
                onClick={() => setSelectedContract(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white"
              >
                <X size={19} />
              </button>
            </div>

            <div className="mt-5 rounded-xl border border-white/[0.07] bg-[#080d1b] p-4">
              <p className="text-xs text-slate-500">Project</p>
              <h3 className="mt-1 font-semibold text-white">
                {selectedContract.project}
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Client: {selectedContract.client}
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-white/[0.07] p-4">
                <p className="text-xs text-slate-500">Contract Value</p>
                <p className="mt-1 text-sm font-bold text-white">
                  {formatCurrency(selectedContract.amount)}
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.07] p-4">
                <p className="text-xs text-slate-500">Released</p>
                <p className="mt-1 text-sm font-bold text-emerald-300">
                  {formatCurrency(selectedContract.paidAmount)}
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.07] p-4">
                <p className="text-xs text-slate-500">In Escrow</p>
                <p className="mt-1 text-sm font-bold text-blue-300">
                  {formatCurrency(selectedContract.escrowAmount)}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-white">Milestones</h3>
                <span className="text-xs text-slate-500">
                  {selectedContract.completedMilestones}/{selectedContract.totalMilestones} completed
                </span>
              </div>

              <div className="mt-3 space-y-3">
                {selectedContract.milestones.map((milestone, index) => (
                  <div
                    key={`${milestone.title}-${index}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#080d1b] p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10 text-xs font-semibold text-blue-300">
                        {index + 1}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">
                          {milestone.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {formatCurrency(milestone.amount)}
                        </p>
                      </div>
                    </div>
                    <span className={`text-[10px] font-semibold ${
                      milestone.status === "COMPLETED"
                        ? "text-emerald-300"
                        : milestone.status === "IN_PROGRESS"
                        ? "text-blue-300"
                        : milestone.status === "CANCELLED"
                        ? "text-slate-500"
                        : "text-amber-300"
                    }`}>
                      {milestone.status.replace("_", " ")}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-white/[0.06] bg-[#080d1b] p-4">
              <p className="text-xs font-semibold text-slate-300">Description</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                {selectedContract.description}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
              <StatusBadge status={selectedContract.status} />
              <button
                onClick={() => setSelectedContract(null)}
                className="rounded-lg bg-blue-500 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-400"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
