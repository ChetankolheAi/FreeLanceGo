
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Wallet,
  TrendingUp,

  ArrowUpRight,
  ArrowDownLeft,
  Download,
  CreditCard,
  Clock3,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  Receipt,
  CircleDollarSign,
  Landmark,
  Sparkles,
  Search,
  ShieldCheck,
  X,
  IndianRupee,
 
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

// Demo earnings data
const earningsData = [
  { month: "Jan", earnings: 12000 },
  { month: "Feb", earnings: 18000 },
  { month: "Mar", earnings: 14500 },
  { month: "Apr", earnings: 26000 },
  { month: "May", earnings: 22000 },
  { month: "Jun", earnings: 32000 },
  { month: "Jul", earnings: 28000 },
  { month: "Aug", earnings: 41000 },
  { month: "Sep", earnings: 35000 },
  { month: "Oct", earnings: 47000 },
  { month: "Nov", earnings: 39000 },
  { month: "Dec", earnings: 54000 },
];

// Demo transactions
const transactionsData = [
  {
    id: "TXN-2026-001",
    project: "Freelance Marketplace Development",
    client: "TechNova Solutions",
    date: "Dec 14, 2026",
    amount: 12500,
    type: "RECEIVED",
    status: "COMPLETED",
    method: "Bank Transfer",
  },
  {
    id: "TXN-2026-002",
    project: "E-commerce Website",
    client: "DigitalCart",
    date: "Dec 12, 2026",
    amount: 8000,
    type: "RECEIVED",
    status: "PENDING",
    method: "Escrow",
  },
  {
    id: "TXN-2026-003",
    project: "Portfolio Website Design",
    client: "Creative Studio",
    date: "Dec 10, 2026",
    amount: 6500,
    type: "RECEIVED",
    status: "COMPLETED",
    method: "Bank Transfer",
  },
  {
    id: "TXN-2026-004",
    project: "Spring Boot REST API",
    client: "CodeCraft",
    date: "Dec 08, 2026",
    amount: 4000,
    type: "WITHDRAWAL",
    status: "COMPLETED",
    method: "UPI",
  },
  {
    id: "TXN-2026-005",
    project: "Dashboard UI Development",
    client: "PixelWorks",
    date: "Dec 05, 2026",
    amount: 9500,
    type: "RECEIVED",
    status: "PROCESSING",
    method: "Escrow",
  },
  {
    id: "TXN-2026-006",
    project: "Food Delivery Application",
    client: "FoodExpress",
    date: "Dec 02, 2026",
    amount: 15000,
    type: "RECEIVED",
    status: "COMPLETED",
    method: "Bank Transfer",
  },
];

const money = (amount) =>
  `₹${amount.toLocaleString("en-IN")}`;

function StatCard({
  title,
  amount,
  description,
  icon: Icon,
  trend,
  trendType,
  accent,
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0c1225]/90 p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:shadow-[0_15px_45px_rgba(37,99,235,0.10)]">
      <div
        className={`absolute -right-10 -top-10 h-32 w-32 rounded-full blur-[55px] ${accent}`}
      />

      <div className="relative">
        <div className="flex items-center justify-between">
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.04] p-3 text-blue-300">
            <Icon size={21} />
          </div>

          {trend && (
            <span
              className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                trendType === "up"
                  ? "bg-emerald-400/10 text-emerald-300"
                  : "bg-amber-400/10 text-amber-300"
              }`}
            >
              {trendType === "up" ? (
                <TrendingUp size={13} />
              ) : (
                <Clock3 size={13} />
              )}
              {trend}
            </span>
          )}
        </div>

        <p className="mt-5 text-sm text-gray-400">{title}</p>

        <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {money(amount)}
        </h2>

        <p className="mt-2 text-xs text-gray-500">{description}</p>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    COMPLETED:
      "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
    PENDING:
      "border-amber-400/20 bg-amber-400/10 text-amber-300",
    PROCESSING:
      "border-blue-400/20 bg-blue-400/10 text-blue-300",
    FAILED:
      "border-rose-400/20 bg-rose-400/10 text-rose-300",
  };

  const icons = {
    COMPLETED: CheckCircle2,
    PENDING: Clock3,
    PROCESSING: Clock3,
    FAILED: X,
  };

  const Icon = icons[status] || Clock3;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${styles[status] || styles.PENDING}`}
    >
      <Icon size={12} />
      {status.charAt(0) + status.slice(1).toLowerCase()}
    </span>
  );
}

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border border-blue-400/20 bg-[#101a35] px-4 py-3 shadow-xl">
        <p className="text-xs text-gray-400">{label}</p>
        <p className="mt-1 text-base font-bold text-blue-300">
          {money(payload[0].value)}
        </p>
      </div>
    );
  }

  return null;
}

function EarningsPayments() {
  const [period, setPeriod] = useState("This Year");
  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [withdrawMethod, setWithdrawMethod] = useState("BANK");
  const [withdrawMessage, setWithdrawMessage] = useState("");

  const availableBalance = 28500;
  const totalEarnings = 324500;
  const pendingPayments = 17500;
  const totalWithdrawn = 296000;

  const filteredTransactions = useMemo(() => {
    return transactionsData.filter((transaction) => {
      const matchesFilter =
        filter === "ALL" || transaction.type === filter;

      const matchesSearch =
        transaction.project.toLowerCase().includes(search.toLowerCase()) ||
        transaction.client.toLowerCase().includes(search.toLowerCase()) ||
        transaction.id.toLowerCase().includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [filter, search]);

  const handleWithdraw = (e) => {
    e.preventDefault();

    const amount = Number(withdrawAmount);

    if (!amount || amount <= 0) {
      setWithdrawMessage("Enter a valid withdrawal amount.");
      return;
    }

    if (amount > availableBalance) {
      setWithdrawMessage("Insufficient available balance.");
      return;
    }

    setWithdrawMessage(
      "Demo only: Withdrawal request UI validated. Connect the backend to process it."
    );
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#050509] pt-24 text-white">
      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[140px]" />
        <div className="absolute -right-40 top-96 h-96 w-96 rounded-full bg-indigo-600/10 blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(96,165,250,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.5) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />
      </div>

      <main className="relative mx-auto w-full max-w-[1130px] px-4 pb-16 sm:px-6 font-outfit">

        {/* Heading */}
        <section className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-blue-400 font-outfit">
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl font-outfit1">
              Earnings &{" "}
              <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
                Payments
              </span>
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-gray-400 font-outfit">
              Track your income, manage your balance and stay updated
              with every transaction.
            </p>
          </div>

          <button
            onClick={() => setShowWithdraw(true)}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:shadow-blue-500/30 font-outfit"
          >
            <ArrowUpRight size={18} />
            Withdraw Funds
          </button>
        </section>

        {/* Balance hero card */}
        <section className="relative mb-7 overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-[#102b60] via-[#101b3c] to-[#11112c] p-6 shadow-[0_20px_70px_rgba(30,64,175,0.13)] sm:p-8">
          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border border-blue-300/10" />
          <div className="absolute -right-10 -top-20 h-60 w-60 rounded-full border border-blue-300/10" />
          <div className="absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-blue-400/10 blur-[80px]" />

          <div className="relative grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
            <div>
              <div className="flex items-center gap-2 text-sm text-blue-200 font-outfit">
                <Wallet size={18} />
                Available Balance
                <ShieldCheck size={15} className="text-emerald-300" />
              </div>

              <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                {money(availableBalance)}
              </h2>

              <p className="mt-3 max-w-sm text-sm leading-6 text-blue-100/60 font-outfit">
                Your available earnings are ready for withdrawal.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={() => setShowWithdraw(true)}
                  className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-950 transition hover:bg-blue-50"
                >
                  <ArrowUpRight size={17} />
                  Withdraw Money
                </button>

                <Link
                  to="/freelancer/contracts"
                  className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  View Contracts
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur-xl">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                  <ArrowDownLeft size={19} />
                </div>
                <p className="text-xs text-blue-100/60">Total Received</p>
                <h3 className="mt-1 text-xl font-bold">
                  {money(totalEarnings)}
                </h3>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur-xl">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
                  <Clock3 size={19} />
                </div>
                <p className="text-xs text-blue-100/60">In Escrow / Pending</p>
                <h3 className="mt-1 text-xl font-bold">
                  {money(pendingPayments)}
                </h3>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard
            title="Total Earnings"
            amount={totalEarnings}
            description="Lifetime project earnings"
            icon={CircleDollarSign}
            trend="+18.5%"
            trendType="up"
            accent="bg-blue-500/15"
          />

          <StatCard
            title="Pending Payments"
            amount={pendingPayments}
            description="Awaiting client approval or release"
            icon={Clock3}
            trend="In progress"
            trendType="pending"
            accent="bg-amber-500/10"
          />

          <StatCard
            title="Total Withdrawn"
            amount={totalWithdrawn}
            description="Successfully withdrawn to your account"
            icon={Landmark}
            trend="Completed"
            trendType="up"
            accent="bg-indigo-500/15"
          />
        </section>

        {/* Earnings analytics */}
        <section className="mb-7 rounded-2xl border border-white/[0.07] bg-[#0c1225]/90 p-5 sm:p-6">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-white">
                Earnings Analytics
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Track your earnings over time
              </p>
            </div>

            <div className="relative">
              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="appearance-none rounded-xl border border-white/10 bg-[#101a35] py-2.5 pl-4 pr-10 text-sm text-gray-300 outline-none focus:border-blue-400/40"
              >
                <option>This Year</option>
                <option>Last 6 Months</option>
                <option>Last 3 Months</option>
              </select>
              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
              />
            </div>
          </div>

          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs text-gray-500">Total earnings this year</p>
              <h3 className="mt-1 text-3xl font-bold text-white">
                {money(totalEarnings)}
              </h3>
            </div>

            <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
              <TrendingUp size={14} />
              18.5% vs last year
            </span>
          </div>

          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={
                  period === "Last 3 Months"
                    ? earningsData.slice(-3)
                    : period === "Last 6 Months"
                    ? earningsData.slice(-6)
                    : earningsData
                }
                margin={{ top: 10, right: 8, left: -15, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="earningsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  stroke="rgba(148,163,184,0.08)"
                  vertical={false}
                />

                <XAxis
                  dataKey="month"
                  stroke="#64748b"
                  tick={{ fill: "#64748b", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  stroke="#64748b"
                  tick={{ fill: "#64748b", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(value) => `₹${value / 1000}k`}
                />

                <Tooltip content={<CustomTooltip />} />

                <Area
                  type="monotone"
                  dataKey="earnings"
                  stroke="#60A5FA"
                  strokeWidth={3}
                  fill="url(#earningsGradient)"
                  activeDot={{
                    r: 6,
                    fill: "#60A5FA",
                    stroke: "#0c1225",
                    strokeWidth: 3,
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
            <span className="h-2 w-2 rounded-full bg-blue-400" />
            Earnings from completed projects
          </div>
        </section>

        {/* Payment methods */}
        <section className="mb-7 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/90 p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-bold text-white">Payment Method</h2>
                <p className="mt-1 text-xs text-gray-500">
                  Your preferred withdrawal method
                </p>
              </div>
              <CreditCard size={20} className="text-blue-300" />
            </div>

            <div className="mt-5 flex items-center gap-4 rounded-xl border border-blue-400/20 bg-gradient-to-r from-blue-950/60 to-[#111a33] p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
                <Landmark size={24} />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-white">Bank Account</p>
                <p className="mt-1 text-xs text-gray-500">
                  Add your verified bank details
                </p>
              </div>
              <span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-2.5 py-1 text-xs text-amber-300">
                Not linked
              </span>
            </div>

            <Link
              to="/freelancer/settings"
              className="mt-4 flex items-center justify-between text-sm font-medium text-blue-300 transition hover:text-blue-200"
            >
              Manage Payment Settings
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-blue-400/15 bg-gradient-to-br from-[#101a35] to-[#0c1225] p-5 sm:p-6">
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-indigo-500/10 blur-[60px]" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-white">Payment Security</h2>
                <ShieldCheck size={21} className="text-emerald-300" />
              </div>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                Payments for active contracts can be held in escrow until
                the client approves submitted work.
              </p>

              <div className="mt-5 space-y-3">
                <div className="flex items-center gap-2 text-xs text-gray-300">
                  <CheckCircle2 size={15} className="text-emerald-300" />
                  Contract-based payment tracking
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-300">
                  <CheckCircle2 size={15} className="text-emerald-300" />
                  Milestone payment records
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-300">
                  <CheckCircle2 size={15} className="text-emerald-300" />
                  Transaction history
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Transactions */}
        <section className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0c1225]/90">
          <div className="border-b border-white/[0.07] p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-bold text-white">
                  Recent Transactions
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Review your latest payments and withdrawals
                </p>
              </div>

              <button className="flex items-center gap-2 self-start rounded-xl border border-white/10 px-4 py-2.5 text-sm text-gray-300 transition hover:border-blue-400/30 hover:text-blue-300">
                <Download size={15} />
                Export History
              </button>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search transactions..."
                  className="w-full rounded-xl border border-white/10 bg-[#080d1b] py-2.5 pl-10 pr-4 text-sm text-white outline-none placeholder:text-gray-600 focus:border-blue-400/40"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {["ALL", "RECEIVED", "WITHDRAWAL"].map((item) => (
                  <button
                    key={item}
                    onClick={() => setFilter(item)}
                    className={`rounded-xl border px-3 py-2 text-xs font-medium transition ${
                      filter === item
                        ? "border-blue-400/30 bg-blue-500/15 text-blue-300"
                        : "border-white/10 bg-white/[0.02] text-gray-400 hover:text-white"
                    }`}
                  >
                    {item === "ALL"
                      ? "All"
                      : item === "RECEIVED"
                      ? "Received"
                      : "Withdrawals"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Transaction rows */}
          <div className="divide-y divide-white/[0.06]">
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex flex-col gap-4 px-5 py-5 transition hover:bg-white/[0.02] sm:flex-row sm:items-center sm:justify-between sm:px-6"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                        transaction.type === "RECEIVED"
                          ? "bg-emerald-400/10 text-emerald-300"
                          : "bg-blue-400/10 text-blue-300"
                      }`}
                    >
                      {transaction.type === "RECEIVED" ? (
                        <ArrowDownLeft size={21} />
                      ) : (
                        <ArrowUpRight size={21} />
                      )}
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold text-white">
                        {transaction.project}
                      </h3>
                      <p className="mt-1 truncate text-xs text-gray-500">
                        {transaction.client} · {transaction.date}
                      </p>
                      <p className="mt-1 text-[11px] text-gray-600">
                        {transaction.id} · {transaction.method}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <div className="sm:text-right">
                      <p
                        className={`text-base font-bold ${
                          transaction.type === "RECEIVED"
                            ? "text-emerald-300"
                            : "text-white"
                        }`}
                      >
                        {transaction.type === "RECEIVED" ? "+" : "-"}
                        {money(transaction.amount)}
                      </p>
                      <div className="mt-1">
                        <StatusBadge status={transaction.status} />
                      </div>
                    </div>

                    <button
                      title="Download invoice (demo)"
                      className="rounded-lg border border-white/10 p-2 text-gray-500 transition hover:border-blue-400/30 hover:text-blue-300"
                    >
                      <Download size={16} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="px-5 py-14 text-center">
                <Receipt size={28} className="mx-auto text-gray-600" />
                <p className="mt-3 font-semibold text-white">
                  No transactions found
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Try another search or filter.
                </p>
              </div>
            )}
          </div>

          <div className="border-t border-white/[0.07] px-5 py-4 sm:px-6">
            <p className="text-center text-xs text-gray-500">
              Showing {filteredTransactions.length} transactions
            </p>
          </div>
        </section>

        {/* Footer note */}
        <div className="mt-6 flex items-start gap-2 rounded-xl border border-blue-400/10 bg-blue-500/[0.04] p-4 text-xs leading-5 text-gray-400">
          <Sparkles size={16} className="mt-0.5 shrink-0 text-blue-300" />
          All figures shown are sample project data. Actual earnings and
          transaction statuses will come from your FreelanceGo backend.
        </div>
      </main>

      {/* Withdrawal modal */}
      {showWithdraw && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
          <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-blue-400/20 bg-[#0c1225] p-6 shadow-[0_20px_80px_rgba(0,0,0,0.6)]">
            <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-500/15 blur-[65px]" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <div>
                  <div className="mb-2 flex items-center gap-2 text-blue-300">
                    <Wallet size={18} />
                    <span className="text-xs font-semibold">
                      WITHDRAWAL REQUEST
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-white">
                    Withdraw Funds
                  </h2>
                </div>

                <button
                  onClick={() => {
                    setShowWithdraw(false);
                    setWithdrawMessage("");
                  }}
                  className="rounded-lg border border-white/10 p-2 text-gray-400 transition hover:text-white"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="mt-5 rounded-xl border border-blue-400/15 bg-blue-500/[0.07] p-4">
                <p className="text-xs text-gray-400">Available balance</p>
                <p className="mt-1 text-2xl font-bold text-white">
                  {money(availableBalance)}
                </p>
              </div>

              <form onSubmit={handleWithdraw} className="mt-5 space-y-4">
                <div>
                  <label className="mb-2 block text-xs font-medium text-gray-400">
                    Withdrawal Amount
                  </label>
                  <div className="relative">
                    <IndianRupee
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                    />
                    <input
                      type="number"
                      min="1"
                      max={availableBalance}
                      value={withdrawAmount}
                      onChange={(e) => {
                        setWithdrawAmount(e.target.value);
                        setWithdrawMessage("");
                      }}
                      placeholder="Enter amount"
                      className="w-full rounded-xl border border-white/10 bg-[#080d1b] py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-gray-600 focus:border-blue-400/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium text-gray-400">
                    Withdrawal Method
                  </label>
                  <select
                    value={withdrawMethod}
                    onChange={(e) => setWithdrawMethod(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#080d1b] px-4 py-3 text-sm text-white outline-none focus:border-blue-400/50"
                  >
                    <option value="BANK">Bank Transfer</option>
                    <option value="UPI">UPI</option>
                  </select>
                </div>

                {withdrawMessage && (
                  <p className="rounded-lg border border-blue-400/20 bg-blue-500/10 p-3 text-xs leading-5 text-blue-200">
                    {withdrawMessage}
                  </p>
                )}

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 py-3 text-sm font-bold text-white transition hover:brightness-110"
                >
                  Submit Withdrawal Request
                  <ArrowUpRight size={17} />
                </button>

                <p className="text-center text-[11px] leading-5 text-gray-500">
                  Demo interface only. Connect a payment provider and backend
                  before processing real withdrawals.
                </p>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default EarningsPayments;
