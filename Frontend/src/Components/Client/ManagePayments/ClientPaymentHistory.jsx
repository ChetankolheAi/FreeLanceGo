
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Download,
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  Clock3,
  CheckCircle2,
  XCircle,
  Receipt,
 
  CreditCard,
  ShieldCheck,

  FileText,

  ArrowRight,

} from "lucide-react";

const transactionsData = [
  {
    id: "TXN-2026-001",
    project: "E-commerce Website Development",
    freelancer: "Arjun Sharma",
    milestone: "Frontend Development",
    amount: 12000,
    date: "2026-12-14",
    type: "ESCROW_DEPOSIT",
    status: "HELD",
    method: "UPI",
  },
  {
    id: "TXN-2026-002",
    project: "Mobile App UI/UX Design",
    freelancer: "Sneha Patil",
    milestone: "Wireframes & Prototype",
    amount: 8000,
    date: "2026-12-12",
    type: "ESCROW_DEPOSIT",
    status: "HELD",
    method: "Card",
  },
  {
    id: "TXN-2026-003",
    project: "Brand Identity & Logo Design",
    freelancer: "Aisha Khan",
    milestone: "Final Brand Assets",
    amount: 9000,
    date: "2026-12-10",
    type: "PAYMENT_RELEASED",
    status: "COMPLETED",
    method: "UPI",
  },
  {
    id: "TXN-2026-004",
    project: "REST API Development",
    freelancer: "Vikram Desai",
    milestone: "API Authentication",
    amount: 6000,
    date: "2026-12-08",
    type: "ESCROW_DEPOSIT",
    status: "HELD",
    method: "Net Banking",
  },
  {
    id: "TXN-2026-005",
    project: "E-commerce Website Development",
    freelancer: "Arjun Sharma",
    milestone: "Requirement & Planning",
    amount: 6000,
    date: "2026-12-05",
    type: "PAYMENT_RELEASED",
    status: "COMPLETED",
    method: "UPI",
  },
  {
    id: "TXN-2026-006",
    project: "Portfolio Website",
    freelancer: "Rahul Mehta",
    milestone: "Initial Payment",
    amount: 5000,
    date: "2026-12-03",
    type: "REFUND",
    status: "REFUNDED",
    method: "Card",
  },
  {
    id: "TXN-2026-007",
    project: "Mobile App UI/UX Design",
    freelancer: "Sneha Patil",
    milestone: "High Fidelity Screens",
    amount: 7000,
    date: "2026-12-01",
    type: "ESCROW_DEPOSIT",
    status: "PENDING",
    method: "UPI",
  },
  {
    id: "TXN-2026-008",
    project: "Social Media Marketing",
    freelancer: "Priya Kulkarni",
    milestone: "Monthly Campaign",
    amount: 4500,
    date: "2026-11-25",
    type: "PAYMENT_RELEASED",
    status: "COMPLETED",
    method: "Net Banking",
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
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const statusConfig = {
  COMPLETED: {
    label: "Completed",
    color: "text-emerald-300",
    badge: "border-emerald-400/20 bg-emerald-500/10",
    icon: CheckCircle2,
  },
  HELD: {
    label: "In Escrow",
    color: "text-blue-300",
    badge: "border-blue-400/20 bg-blue-500/10",
    icon: ShieldCheck,
  },
  PENDING: {
    label: "Pending",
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
  FAILED: {
    label: "Failed",
    color: "text-rose-300",
    badge: "border-rose-400/20 bg-rose-500/10",
    icon: XCircle,
  },
};

const typeLabels = {
  ESCROW_DEPOSIT: "Escrow Deposit",
  PAYMENT_RELEASED: "Payment Released",
  REFUND: "Refund",
};

function StatusBadge({ status }) {
  const config = statusConfig[status] || statusConfig.PENDING;
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[10px] font-medium ${config.badge} ${config.color}`}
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

function TransactionRow({ transaction }) {
  const isRefund = transaction.type === "REFUND";

  return (
    <div className="grid grid-cols-1 gap-4 border-b border-white/[0.06] px-5 py-5 transition hover:bg-white/[0.02] sm:grid-cols-[1.5fr_1fr_0.8fr_0.8fr] sm:items-center sm:px-6">
      <div className="flex items-start gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
            isRefund
              ? "border-purple-400/20 bg-purple-500/10 text-purple-300"
              : "border-blue-400/20 bg-blue-500/10 text-blue-300"
          }`}
        >
          {isRefund ? (
            <ArrowDownLeft size={18} />
          ) : (
            <ArrowUpRight size={18} />
          )}
        </div>

        <div className="min-w-0">
          <h4 className="truncate text-sm font-medium text-white">
            {transaction.project}
          </h4>
          <p className="mt-1 text-xs text-gray-500">
            {transaction.milestone}
          </p>
          <p className="mt-1 text-[10px] text-gray-600">
            {transaction.id}
          </p>
        </div>
      </div>

      <div>
        <p className="text-xs text-gray-300">{transaction.freelancer}</p>
        <p className="mt-1 text-[10px] text-gray-500">
          {typeLabels[transaction.type]}
        </p>
      </div>

      <div>
        <p
          className={`text-sm font-semibold ${
            isRefund ? "text-purple-300" : "text-white"
          }`}
        >
          {isRefund ? "+" : "-"}
          {formatCurrency(transaction.amount)}
        </p>
        <p className="mt-1 text-[10px] text-gray-500">
          {formatDate(transaction.date)}
        </p>
      </div>

      <div className="flex items-center justify-between gap-2 sm:block">
        <StatusBadge status={transaction.status} />
        <button
          onClick={() =>
            window.alert(`Demo transaction receipt: ${transaction.id}`)
          }
          title="View receipt"
          className="rounded-lg p-2 text-gray-500 transition hover:bg-blue-500/10 hover:text-blue-300"
        >
          <Receipt size={16} />
        </button>
      </div>
    </div>
  );
}

export default function ClientPaymentHistory() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("NEWEST");
  const [dateFilter, setDateFilter] = useState("ALL");

  const totalSpent = transactionsData
    .filter((t) => t.status === "COMPLETED")
    .reduce((sum, t) => sum + t.amount, 0);

  const escrowAmount = transactionsData
    .filter((t) => t.status === "HELD")
    .reduce((sum, t) => sum + t.amount, 0);

  const refundedAmount = transactionsData
    .filter((t) => t.status === "REFUNDED")
    .reduce((sum, t) => sum + t.amount, 0);

  const stats = [
    {
      icon: Wallet,
      label: "Total Paid",
      value: formatCurrency(totalSpent),
      description: "Successfully completed payments",
    },
    {
      icon: ShieldCheck,
      label: "In Escrow",
      value: formatCurrency(escrowAmount),
      description: "Funds currently held",
    },
    {
      icon: ArrowDownLeft,
      label: "Total Refunded",
      value: formatCurrency(refundedAmount),
      description: "Refunded transactions",
    },
    {
      icon: Receipt,
      label: "Transactions",
      value: transactionsData.length,
      description: "All recorded transactions",
    },
  ];

  const filters = [
    { label: "All Transactions", value: "ALL" },
    { label: "Completed", value: "COMPLETED" },
    { label: "In Escrow", value: "HELD" },
    { label: "Pending", value: "PENDING" },
    { label: "Refunded", value: "REFUNDED" },
    { label: "Failed", value: "FAILED" },
  ];

  const filteredTransactions = useMemo(() => {
    let result = transactionsData.filter((transaction) => {
      const query = search.toLowerCase();

      const matchesSearch =
        transaction.project.toLowerCase().includes(query) ||
        transaction.freelancer.toLowerCase().includes(query) ||
        transaction.id.toLowerCase().includes(query) ||
        transaction.milestone.toLowerCase().includes(query);

      const matchesStatus =
        activeFilter === "ALL" || transaction.status === activeFilter;

      const transactionDate = new Date(
        `${transaction.date}T00:00:00`
      );
      const now = new Date();
      const matchesDate =
        dateFilter === "ALL" ||
        (dateFilter === "30_DAYS" &&
          transactionDate >=
            new Date(now.getFullYear(), now.getMonth(), now.getDate() - 30)) ||
        (dateFilter === "90_DAYS" &&
          transactionDate >=
            new Date(now.getFullYear(), now.getMonth(), now.getDate() - 90));

      return matchesSearch && matchesStatus && matchesDate;
    });

    if (sortBy === "NEWEST") {
      result.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortBy === "OLDEST") {
      result.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sortBy === "HIGH_AMOUNT") {
      result.sort((a, b) => b.amount - a.amount);
    } else if (sortBy === "LOW_AMOUNT") {
      result.sort((a, b) => a.amount - b.amount);
    }

    return result;
  }, [search, activeFilter, sortBy, dateFilter]);

  const downloadCSV = () => {
    const headers = [
      "Transaction ID",
      "Project",
      "Freelancer",
      "Milestone",
      "Amount",
      "Date",
      "Type",
      "Status",
      "Payment Method",
    ];

    const rows = filteredTransactions.map((t) => [
      t.id,
      t.project,
      t.freelancer,
      t.milestone,
      t.amount,
      t.date,
      typeLabels[t.type],
      statusConfig[t.status]?.label || t.status,
      t.method,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "freelancego-payment-history.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#050509] pt-24 text-white">
      {/* Background */}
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
              <CreditCard size={13} />
              FINANCIAL OVERVIEW
            </div>

            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Payment <span className="text-blue-400">History.</span>
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-gray-400">
              Track every payment, escrow deposit, refund and transaction
              across your FreelanceGo projects.
            </p>
          </div>

          <button
            onClick={downloadCSV}
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-blue-400/25 bg-blue-500/10 px-5 py-3 text-xs font-semibold text-blue-300 transition hover:bg-blue-500/20 sm:self-auto"
          >
            <Download size={15} />
            Export CSV
          </button>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>

        {/* Escrow information */}
        <div className="mt-7 flex flex-col justify-between gap-4 rounded-2xl border border-blue-400/15 bg-gradient-to-r from-blue-500/[0.10] to-indigo-600/[0.07] p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
              <ShieldCheck size={21} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">
                Escrow Payment Protection
              </h3>
              <p className="mt-1 max-w-xl text-xs leading-5 text-gray-400">
                Funds marked as In Escrow are held for the agreed work.
                Release them after reviewing and approving the submitted
                milestone.
              </p>
            </div>
          </div>

          <Link
            to="/client/payments-escrow"
            className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-blue-300 transition hover:text-blue-200"
          >
            Manage Escrow <ArrowRight size={14} />
          </Link>
        </div>

        {/* Transaction history */}
        <section className="mt-10">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-semibold text-white">
                All Transactions
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Your complete payment activity.
              </p>
            </div>

            <p className="text-xs text-gray-500">
              {filteredTransactions.length} transactions found
            </p>
          </div>

          {/* Search and filters */}
          <div className="mt-5 flex flex-col gap-3 lg:flex-row">
            <div className="relative flex-1">
              <Search
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search project, freelancer or transaction ID..."
                className="w-full rounded-xl border border-white/10 bg-[#0c1225]/80 py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-400/40"
              />
            </div>

            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#0c1225] px-4 py-3 text-xs text-gray-300 outline-none focus:border-blue-400/40"
            >
              <option value="ALL">All Time</option>
              <option value="30_DAYS">Last 30 Days</option>
              <option value="90_DAYS">Last 90 Days</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#0c1225] px-4 py-3 text-xs text-gray-300 outline-none focus:border-blue-400/40"
            >
              <option value="NEWEST">Newest First</option>
              <option value="OLDEST">Oldest First</option>
              <option value="HIGH_AMOUNT">Highest Amount</option>
              <option value="LOW_AMOUNT">Lowest Amount</option>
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
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="mt-4 overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0c1225]/80">
            <div className="hidden grid-cols-[1.5fr_1fr_0.8fr_0.8fr] gap-4 border-b border-white/[0.07] bg-white/[0.02] px-6 py-4 sm:grid">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                Project / Transaction
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                Freelancer
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                Amount / Date
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                Status
              </p>
            </div>

            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((transaction) => (
                <TransactionRow
                  key={transaction.id}
                  transaction={transaction}
                />
              ))
            ) : (
              <div className="px-5 py-16 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/15 bg-blue-500/10 text-blue-300">
                  <Receipt size={24} />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  No transactions found
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  Try changing your search or filters.
                </p>
                <button
                  onClick={() => {
                    setSearch("");
                    setActiveFilter("ALL");
                    setDateFilter("ALL");
                  }}
                  className="mt-5 text-xs font-medium text-blue-300 hover:text-blue-200"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Footer note */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-white/[0.06] bg-[#0c1225]/50 p-4">
          <FileText size={16} className="mt-0.5 shrink-0 text-gray-500" />
          <p className="text-[11px] leading-5 text-gray-500">
            Transaction records shown here are demonstration data. Actual
            payment status, receipts and refunds should be loaded from your
            backend payment ledger.
          </p>
        </div>
      </main>
    </div>
  );
}
