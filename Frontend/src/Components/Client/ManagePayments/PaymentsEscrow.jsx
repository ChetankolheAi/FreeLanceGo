
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Wallet,
  ShieldCheck,
  LockKeyhole,
  ArrowUpRight,
  ArrowDownLeft,
  Clock3,
  CheckCircle2,
  AlertCircle,
  Search,
  ChevronRight,
  CalendarDays,
  BriefcaseBusiness,
  X,
  FileText,
  Eye,
} from "lucide-react";

// Demo data – connect this to your backend later
const initialEscrowData = [
  {
    id: 1,
    transactionId: "ESC-2026-001",
    projectId: 1,
    project: "E-commerce Website Development",
    freelancer: "Arjun Sharma",
    milestone: "Frontend Development",
    amount: 12000,
    fundedDate: "2026-12-14",
    dueDate: "2026-12-20",
    status: "FUNDED",
    description: "Frontend pages, product listing and shopping cart.",
  },
  {
    id: 2,
    transactionId: "ESC-2026-002",
    projectId: 2,
    project: "Mobile App UI/UX Design",
    freelancer: "Sneha Patil",
    milestone: "Wireframes & Prototype",
    amount: 8000,
    fundedDate: "2026-12-12",
    dueDate: "2026-12-19",
    status: "FUNDED",
    description: "Initial wireframes and clickable Figma prototype.",
  },
  {
    id: 3,
    transactionId: "ESC-2026-003",
    projectId: 3,
    project: "REST API Development",
    freelancer: "Vikram Desai",
    milestone: "API Authentication",
    amount: 6000,
    fundedDate: "2026-12-08",
    dueDate: "2026-12-16",
    status: "RELEASED",
    description: "JWT authentication and authorization APIs.",
  },
  {
    id: 4,
    transactionId: "ESC-2026-004",
    projectId: 1,
    project: "E-commerce Website Development",
    freelancer: "Arjun Sharma",
    milestone: "Requirement & Planning",
    amount: 6000,
    fundedDate: "2026-12-05",
    dueDate: "2026-12-09",
    status: "RELEASED",
    description: "Project planning and database architecture.",
  },
  {
    id: 5,
    transactionId: "ESC-2026-005",
    projectId: 4,
    project: "Brand Identity & Logo Design",
    freelancer: "Aisha Khan",
    milestone: "Final Brand Assets",
    amount: 9000,
    fundedDate: null,
    dueDate: "2026-12-15",
    status: "PENDING",
    description: "Final logo files and complete brand guidelines.",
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

const escrowStatus = {
  FUNDED: {
    label: "Funds Secured",
    color: "text-blue-300",
    badge: "border-blue-400/20 bg-blue-500/10",
    icon: LockKeyhole,
  },
  RELEASED: {
    label: "Released",
    color: "text-emerald-300",
    badge: "border-emerald-400/20 bg-emerald-500/10",
    icon: CheckCircle2,
  },
  PENDING: {
    label: "Awaiting Funding",
    color: "text-amber-300",
    badge: "border-amber-400/20 bg-amber-500/10",
    icon: Clock3,
  },
  REFUNDED: {
    label: "Refunded",
    color: "text-purple-300",
    badge: "border-purple-400/20 bg-purple-500/10",
    icon: ArrowDownLeft,
  },
  DISPUTED: {
    label: "Disputed",
    color: "text-orange-300",
    badge: "border-orange-400/20 bg-orange-500/10",
    icon: AlertCircle,
  },
};

function StatusBadge({ status }) {
  const config = escrowStatus[status] || escrowStatus.PENDING;
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-medium ${config.badge} ${config.color}`}
    >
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

function ReceiptIcon({ size = 19 }) {
  return <FileText size={size} />;
}

function EscrowCard({ item, onView, onRelease, onFund }) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/80 p-5 transition hover:border-blue-400/20 sm:p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-500/10 text-blue-300">
            <BriefcaseBusiness size={19} />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">
              {item.project}
            </h3>
            <p className="mt-1 text-xs text-gray-400">
              Milestone: {item.milestone}
            </p>
            <p className="mt-1 text-[10px] text-gray-600">
              {item.transactionId}
            </p>
          </div>
        </div>

        <div className="sm:text-right">
          <p className="text-[10px] text-gray-500">Milestone Amount</p>
          <p className="mt-1 text-xl font-semibold text-white">
            {formatCurrency(item.amount)}
          </p>
          <div className="mt-2">
            <StatusBadge status={item.status} />
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-white/[0.05] bg-white/[0.02] p-4">
        <p className="text-xs leading-5 text-gray-400">
          {item.description}
        </p>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <p className="text-[10px] text-gray-500">Freelancer</p>
          <p className="mt-1 text-xs font-medium text-gray-200">
            {item.freelancer}
          </p>
        </div>

        <div>
          <p className="text-[10px] text-gray-500">Funded Date</p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-300">
            <CalendarDays size={13} className="text-blue-300" />
            {item.fundedDate ? formatDate(item.fundedDate) : "Not funded"}
          </p>
        </div>

        <div>
          <p className="text-[10px] text-gray-500">Expected Delivery</p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-300">
            <Clock3 size={13} className="text-blue-300" />
            {formatDate(item.dueDate)}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap justify-end gap-2 border-t border-white/[0.06] pt-4">
        <button
          onClick={() => onView(item)}
          className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-xs font-medium text-gray-300 transition hover:border-blue-400/30 hover:bg-blue-500/10 hover:text-white"
        >
          <Eye size={14} />
          Details
        </button>

        {item.status === "PENDING" && (
          <button
            onClick={() => onFund(item)}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-700 px-4 py-2.5 text-xs font-semibold text-white transition hover:brightness-110"
          >
            <LockKeyhole size={14} />
            Put in Escrow
          </button>
        )}

        {item.status === "FUNDED" && (
          <button
            onClick={() => onRelease(item)}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-700 px-4 py-2.5 text-xs font-semibold text-white transition hover:brightness-110"
          >
            Review & Release
            <ArrowUpRight size={14} />
          </button>
        )}
      </div>
    </div>
  );
}

export default function PaymentsEscrow() {
  const [transactions, setTransactions] = useState(initialEscrowData);
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);
  const [releaseItem, setReleaseItem] = useState(null);
  const [fundItem, setFundItem] = useState(null);
  const [releaseConfirmed, setReleaseConfirmed] = useState(false);
  const [fundConfirmed, setFundConfirmed] = useState(false);

  // Calculate totals
  const totalFunded = transactions
    .filter((item) => item.status === "FUNDED")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalReleased = transactions
    .filter((item) => item.status === "RELEASED")
    .reduce((sum, item) => sum + item.amount, 0);

  const awaitingFunding = transactions
    .filter((item) => item.status === "PENDING")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalTransactions = transactions.length;

  const stats = [
    {
      icon: LockKeyhole,
      label: "Funds in Escrow",
      value: formatCurrency(totalFunded),
      description: "Secured for ongoing milestones",
    },
    {
      icon: CheckCircle2,
      label: "Payments Released",
      value: formatCurrency(totalReleased),
      description: "Successfully released to freelancers",
    },
    {
      icon: Clock3,
      label: "Awaiting Funding",
      value: formatCurrency(awaitingFunding),
      description: "Milestones awaiting deposit",
    },
    {
      icon: ReceiptIcon,
      label: "Total Transactions",
      value: totalTransactions,
      description: "All escrow records",
    },
  ];

  const filters = [
    { label: "All", value: "ALL" },
    { label: "Funds Secured", value: "FUNDED" },
    { label: "Released", value: "RELEASED" },
    { label: "Awaiting Funding", value: "PENDING" },
    { label: "Refunded", value: "REFUNDED" },
    { label: "Disputed", value: "DISPUTED" },
  ];

  const filteredItems = useMemo(() => {
    const query = search.toLowerCase();

    return transactions.filter((item) => {
      const matchesSearch =
        item.project.toLowerCase().includes(query) ||
        item.freelancer.toLowerCase().includes(query) ||
        item.milestone.toLowerCase().includes(query) ||
        item.transactionId.toLowerCase().includes(query);

      const matchesFilter =
        activeFilter === "ALL" || item.status === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [transactions, search, activeFilter]);

  // Demo funding handler – no actual payment is made
  const handleFundEscrow = () => {
    if (!fundItem) return;

    setTransactions((previous) =>
      previous.map((item) =>
        item.id === fundItem.id
          ? {
              ...item,
              status: "FUNDED",
              fundedDate: new Date().toISOString().slice(0, 10),
            }
          : item
      )
    );

    setFundConfirmed(true);
    setFundItem(null);
  };

  // Demo release handler – connect to backend later
  const handleRelease = () => {
    if (!releaseItem) return;

    setTransactions((previous) =>
      previous.map((item) =>
        item.id === releaseItem.id
          ? { ...item, status: "RELEASED" }
          : item
      )
    );

    setReleaseConfirmed(true);
    setReleaseItem(null);
  };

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
              SECURE PAYMENTS
            </div>

            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Payments & <span className="text-blue-400">Escrow.</span>
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-gray-400">
              Manage your project funds, secure milestone payments and release
              payments when work is approved.
            </p>
          </div>

          <Link
            to="/client/payment-history"
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-blue-400/25 bg-blue-500/10 px-5 py-3 text-xs font-semibold text-blue-300 transition hover:bg-blue-500/20 sm:self-auto"
          >
            <FileText size={15} />
            Payment History
          </Link>
        </div>

        {/* Escrow balance hero */}
        <div className="relative mt-8 overflow-hidden rounded-2xl border border-blue-400/20 bg-gradient-to-br from-[#10234b] via-[#0d1731] to-[#10102b] p-6 shadow-xl shadow-blue-950/20 sm:p-8">
          <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full border border-blue-300/10" />
          <div className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full border border-blue-300/10" />
          <div className="pointer-events-none absolute bottom-0 right-24 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-7 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2 text-xs text-blue-200">
                <ShieldCheck size={16} />
                Total Funds Protected in Escrow
              </div>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {formatCurrency(totalFunded)}
              </h2>

              <p className="mt-2 max-w-md text-xs leading-5 text-blue-100/60">
                Money secured for freelancers and awaiting milestone
                approval. This is demonstration data.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 md:w-[340px]">
              <div className="rounded-xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur">
                <p className="text-[10px] text-blue-100/60">Released</p>
                <p className="mt-2 text-lg font-semibold text-white">
                  {formatCurrency(totalReleased)}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur">
                <p className="text-[10px] text-blue-100/60">Awaiting Funding</p>
                <p className="mt-2 text-lg font-semibold text-white">
                  {formatCurrency(awaitingFunding)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>

        {/* How escrow works */}
        <section className="mt-9 rounded-2xl border border-white/[0.07] bg-[#0c1225]/70 p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-500/10 text-blue-300">
              <ShieldCheck size={19} />
            </div>

            <div>
              <h2 className="text-sm font-semibold text-white">
                How FreelanceGo Escrow Works
              </h2>
              <p className="mt-1 text-[10px] text-gray-500">
                A simple milestone-based payment flow
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-4">
            {[
              {
                number: "01",
                title: "Fund Escrow",
                description: "Client deposits the agreed milestone amount.",
              },
              {
                number: "02",
                title: "Work Begins",
                description: "Freelancer starts work on the milestone.",
              },
              {
                number: "03",
                title: "Review Delivery",
                description: "Client reviews and approves submitted work.",
              },
              {
                number: "04",
                title: "Release Payment",
                description: "Approved funds are released to the freelancer.",
              },
            ].map((step, index) => (
              <div key={step.number} className="relative">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-xs font-semibold text-blue-300">
                  {step.number}
                </div>

                <h3 className="mt-3 text-xs font-semibold text-white">
                  {step.title}
                </h3>

                <p className="mt-1 text-[11px] leading-5 text-gray-500">
                  {step.description}
                </p>

                {index !== 3 && (
                  <ChevronRight
                    size={17}
                    className="absolute right-0 top-3 hidden text-gray-700 md:block"
                  />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Escrow records */}
        <section className="mt-10">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-semibold text-white">
                Escrow Transactions
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Track secured funds and milestone payment releases.
              </p>
            </div>

            <span className="text-xs text-gray-500">
              {filteredItems.length} records found
            </span>
          </div>

          {/* Search */}
          <div className="mt-5 flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <Search
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search project, freelancer or transaction..."
                className="w-full rounded-xl border border-white/10 bg-[#0c1225]/80 py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-400/40"
              />
            </div>
          </div>

          {/* Filters */}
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

          {/* Records */}
          <div className="mt-4 space-y-4">
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <EscrowCard
                  key={item.id}
                  item={item}
                  onView={setSelectedItem}
                  onRelease={setReleaseItem}
                  onFund={setFundItem}
                />
              ))
            ) : (
              <div className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/70 px-5 py-16 text-center">
                <Wallet size={28} className="mx-auto text-blue-300" />

                <h3 className="mt-4 text-lg font-semibold text-white">
                  No escrow records found
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Try changing your search or status filter.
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
          </div>
        </section>

        {/* Security note */}
        <div className="mt-8 flex items-start gap-3 rounded-xl border border-blue-400/10 bg-blue-500/[0.04] p-4">
          <LockKeyhole size={16} className="mt-0.5 shrink-0 text-blue-300" />

          <p className="text-[11px] leading-5 text-gray-400">
            This page currently demonstrates escrow workflows using local
            sample data. Real payments require a payment gateway, verified
            server-side transactions and secure webhook handling.
          </p>
        </div>
      </main>

      {/* Details Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-blue-400/20 bg-[#0c1225] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">
                Escrow Details
              </h3>

              <button
                onClick={() => setSelectedItem(null)}
                className="rounded-lg p-2 text-gray-400 hover:bg-white/10 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <p className="mt-1 text-xs text-gray-500">
              {selectedItem.transactionId}
            </p>

            <div className="mt-6 rounded-xl border border-white/[0.07] bg-white/[0.03] p-4">
              <p className="text-xs text-gray-500">Milestone Amount</p>

              <h2 className="mt-1 text-3xl font-semibold text-white">
                {formatCurrency(selectedItem.amount)}
              </h2>

              <div className="mt-3">
                <StatusBadge status={selectedItem.status} />
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {[
                ["Project", selectedItem.project],
                ["Milestone", selectedItem.milestone],
                ["Freelancer", selectedItem.freelancer],
                [
                  "Funded Date",
                  selectedItem.fundedDate
                    ? formatDate(selectedItem.fundedDate)
                    : "Not funded",
                ],
                ["Expected Delivery", formatDate(selectedItem.dueDate)],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex justify-between gap-4 border-b border-white/[0.06] pb-3"
                >
                  <span className="text-xs text-gray-500">{label}</span>

                  <span className="max-w-[60%] text-right text-xs text-gray-200">
                    {value}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={() => setSelectedItem(null)}
              className="mt-6 w-full rounded-xl border border-white/10 py-3 text-xs font-medium text-gray-300 transition hover:bg-white/5"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Put in Escrow Confirmation Modal */}
      {fundItem && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-blue-400/20 bg-[#0c1225] p-6 shadow-2xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
              <ShieldCheck size={23} />
            </div>

            <div className="mt-5 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">
                Fund Milestone
              </h3>

              <button
                onClick={() => setFundItem(null)}
                className="rounded-lg p-2 text-gray-400 hover:bg-white/10 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <p className="mt-2 text-sm leading-6 text-gray-400">
              You are about to deposit funds into escrow for this milestone.
              The funds will remain secured until the work is approved.
            </p>

            <div className="mt-5 space-y-4 rounded-xl border border-white/[0.07] bg-white/[0.03] p-4">
              <div>
                <p className="text-[10px] text-gray-500">Project</p>
                <p className="mt-1 text-sm font-medium text-white">
                  {fundItem.project}
                </p>
              </div>

              <div>
                <p className="text-[10px] text-gray-500">Milestone</p>
                <p className="mt-1 text-sm text-gray-200">
                  {fundItem.milestone}
                </p>
              </div>

              <div>
                <p className="text-[10px] text-gray-500">Freelancer</p>
                <p className="mt-1 text-sm text-gray-200">
                  {fundItem.freelancer}
                </p>
              </div>

              <div className="border-t border-white/[0.07] pt-4">
                <p className="text-xs text-gray-500">Amount to deposit</p>
                <p className="mt-1 text-3xl font-semibold text-white">
                  {formatCurrency(fundItem.amount)}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-lg border border-blue-400/10 bg-blue-500/[0.05] p-3">
              <LockKeyhole size={15} className="mt-0.5 shrink-0 text-blue-300" />

              <p className="text-[10px] leading-5 text-gray-400">
                Demo funding only. No actual money will be charged or
                transferred.
              </p>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setFundItem(null)}
                className="flex-1 rounded-xl border border-white/10 py-3 text-xs font-medium text-gray-300 hover:bg-white/5"
              >
                Cancel
              </button>

              <button
                onClick={handleFundEscrow}
                className="flex-1 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-700 py-3 text-xs font-semibold text-white transition hover:brightness-110"
              >
                Confirm Deposit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Release confirmation modal */}
      {releaseItem && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-blue-400/20 bg-[#0c1225] p-6 shadow-2xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
              <ShieldCheck size={23} />
            </div>

            <h3 className="mt-5 text-lg font-semibold text-white">
              Release Milestone Payment?
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-400">
              You are about to release funds for{" "}
              <span className="font-medium text-white">
                {releaseItem.milestone}
              </span>{" "}
              to {releaseItem.freelancer}.
            </p>

            <div className="mt-5 rounded-xl border border-white/[0.07] bg-white/[0.03] p-4">
              <p className="text-xs text-gray-500">Amount to release</p>
              <p className="mt-1 text-2xl font-semibold text-white">
                {formatCurrency(releaseItem.amount)}
              </p>
            </div>

            <p className="mt-4 text-[11px] leading-5 text-amber-300/80">
              Only release a payment after reviewing and approving the
              freelancer's submitted deliverables.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setReleaseItem(null)}
                className="flex-1 rounded-xl border border-white/10 py-3 text-xs font-medium text-gray-300 hover:bg-white/5"
              >
                Cancel
              </button>

              <button
                onClick={handleRelease}
                className="flex-1 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-700 py-3 text-xs font-semibold text-white transition hover:brightness-110"
              >
                Confirm Release
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Funding success message */}
      {fundConfirmed && (
        <div className="fixed bottom-6 right-6 z-[11000] flex items-center gap-3 rounded-xl border border-blue-400/20 bg-[#0c1225] px-5 py-4 shadow-2xl">
          <CheckCircle2 size={19} className="text-blue-300" />

          <div>
            <p className="text-sm font-semibold text-white">
              Demo escrow funded
            </p>
            <p className="mt-1 text-[10px] text-gray-400">
              The milestone is now marked as Funds Secured.
            </p>
          </div>

          <button
            onClick={() => setFundConfirmed(false)}
            className="ml-2 text-gray-500 hover:text-white"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {/* Release success message */}
      {releaseConfirmed && (
        <div className="fixed bottom-6 right-6 z-[11000] flex items-center gap-3 rounded-xl border border-emerald-400/20 bg-[#0c1225] px-5 py-4 shadow-2xl">
          <CheckCircle2 size={19} className="text-emerald-300" />

          <div>
            <p className="text-sm font-semibold text-white">
              Demo payment released
            </p>
            <p className="mt-1 text-[10px] text-gray-400">
              Local UI state updated successfully.
            </p>
          </div>

          <button
            onClick={() => setReleaseConfirmed(false)}
            className="ml-2 text-gray-500 hover:text-white"
          >
            <X size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
