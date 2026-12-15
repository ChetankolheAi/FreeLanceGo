
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Search,
  Clock3,
  CheckCircle2,
  XCircle,
  AlertCircle,

  Eye,
  X,
  ArrowUpRight,
  Send,
  Timer,
  Trash2,
  Filter,
} from "lucide-react";

const initialProposals = [
  {
    id: "PROP-1024",
    projectId: 101,
    project: "Full Stack E-commerce Website",
    category: "Web Development",
    client: "Morgan Technologies",
    clientRating: 4.8,
    bidAmount: 42000,
    projectBudget: "₹35,000 - ₹50,000",
    deliveryTime: "25 Days",
    submitted: "2026-12-12",
    status: "PENDING",
    coverLetter:
      "I have experience building full-stack applications using React, Spring Boot and MySQL. I can develop a responsive e-commerce platform with secure authentication, product management and payment integration.",
    skills: ["React", "Spring Boot", "MySQL", "REST API"],
  },
  {
    id: "PROP-1025",
    projectId: 102,
    project: "Mobile App UI/UX Design",
    category: "UI/UX Design",
    client: "Pixel Studios",
    clientRating: 4.9,
    bidAmount: 18000,
    projectBudget: "₹15,000 - ₹25,000",
    deliveryTime: "12 Days",
    submitted: "2026-12-10",
    status: "ACCEPTED",
    coverLetter:
      "I can create a clean and modern mobile application design with user-friendly navigation, consistent components and interactive prototypes.",
    skills: ["Figma", "UI Design", "Prototyping"],
  },
  {
    id: "PROP-1026",
    projectId: 103,
    project: "Spring Boot REST API Development",
    category: "Backend Development",
    client: "TechNova Solutions",
    clientRating: 4.7,
    bidAmount: 22000,
    projectBudget: "₹18,000 - ₹30,000",
    deliveryTime: "15 Days",
    submitted: "2026-12-08",
    status: "REJECTED",
    coverLetter:
      "I can develop scalable REST APIs using Spring Boot, Hibernate and MySQL with proper validation, exception handling and documentation.",
    skills: ["Java", "Spring Boot", "Hibernate", "MySQL"],
  },
  {
    id: "PROP-1027",
    projectId: 104,
    project: "React Frontend Developer Required",
    category: "Frontend Development",
    client: "Creative Labs",
    clientRating: 4.6,
    bidAmount: 15000,
    projectBudget: "₹12,000 - ₹20,000",
    deliveryTime: "10 Days",
    submitted: "2026-12-06",
    status: "PENDING",
    coverLetter:
      "I can build a responsive frontend with reusable React components, clean layouts and API integration.",
    skills: ["React", "JavaScript", "Tailwind CSS"],
  },
  {
    id: "PROP-1028",
    projectId: 105,
    project: "Portfolio Website Development",
    category: "Web Development",
    client: "Digital Edge",
    clientRating: 4.5,
    bidAmount: 12000,
    projectBudget: "₹10,000 - ₹18,000",
    deliveryTime: "8 Days",
    submitted: "2026-12-04",
    status: "WITHDRAWN",
    coverLetter:
      "I can develop a professional portfolio website with responsive sections and smooth interactions.",
    skills: ["React", "CSS", "JavaScript"],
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

const statusConfig = {
  PENDING: {
    label: "Pending Review",
    icon: Clock3,
    className: "border-amber-400/20 bg-amber-400/10 text-amber-300",
  },
  ACCEPTED: {
    label: "Accepted",
    icon: CheckCircle2,
    className: "border-blue-400/20 bg-blue-400/10 text-blue-300",
  },
  REJECTED: {
    label: "Rejected",
    icon: XCircle,
    className: "border-slate-400/20 bg-slate-400/10 text-slate-300",
  },
  WITHDRAWN: {
    label: "Withdrawn",
    icon: AlertCircle,
    className: "border-orange-400/20 bg-orange-400/10 text-orange-300",
  },
};

function StatusBadge({ status }) {
  const config = statusConfig[status] || statusConfig.PENDING;
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold ${config.className}`}
    >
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

function ProposalCard({ proposal, onView, onWithdraw }) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/85 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-blue-400/25 hover:shadow-lg hover:shadow-blue-950/20 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-blue-400">
            {proposal.category}
          </p>
          <h3 className="mt-2 text-base font-semibold text-white sm:text-lg">
            {proposal.project}
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Proposal ID: {proposal.id}
          </p>
        </div>
        <StatusBadge status={proposal.status} />
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-white/[0.05] bg-[#080d1b] p-4 sm:grid-cols-4">
        <div>
          <p className="text-[11px] text-slate-500">Your Bid</p>
          <p className="mt-1 text-sm font-bold text-blue-300">
            {formatCurrency(proposal.bidAmount)}
          </p>
        </div>
        <div>
          <p className="text-[11px] text-slate-500">Delivery Time</p>
          <p className="mt-1 text-sm font-semibold text-white">
            {proposal.deliveryTime}
          </p>
        </div>
        <div>
          <p className="text-[11px] text-slate-500">Client Rating</p>
          <p className="mt-1 text-sm font-semibold text-white">
            ★ {proposal.clientRating}/5
          </p>
        </div>
        <div>
          <p className="text-[11px] text-slate-500">Submitted On</p>
          <p className="mt-1 text-sm font-semibold text-white">
            {formatDate(proposal.submitted)}
          </p>
        </div>
      </div>

      <div className="mt-4">
        <p className="text-xs text-slate-500">Client</p>
        <p className="mt-1 text-sm font-medium text-slate-200">
          {proposal.client}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {proposal.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-lg border border-blue-400/10 bg-blue-500/[0.07] px-2.5 py-1 text-[11px] text-blue-200"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
        <button
          onClick={() => onView(proposal)}
          className="inline-flex items-center gap-2 text-xs font-semibold text-blue-300 transition hover:text-blue-200"
        >
          <Eye size={15} />
          View Proposal
        </button>

        <div className="flex gap-2">
          {proposal.status === "PENDING" && (
            <button
              onClick={() => onWithdraw(proposal)}
              className="rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-slate-400 transition hover:border-orange-400/30 hover:text-orange-300"
            >
              Withdraw
            </button>
          )}

          {proposal.status === "ACCEPTED" && (
            <Link
              to="/freelancer/contracts"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
            >
              View Contract <ArrowUpRight size={14} />
            </Link>
          )}

          {proposal.status === "PENDING" && (
            <Link
              to={`/freelancer/projects/${proposal.projectId}`}
              className="rounded-lg bg-blue-500/10 px-3 py-2 text-xs font-semibold text-blue-300 transition hover:bg-blue-500/20"
            >
              View Project
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default function MyProposals() {
  const [proposals, setProposals] = useState(initialProposals);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("NEWEST");
  const [selectedProposal, setSelectedProposal] = useState(null);
  const [withdrawProposal, setWithdrawProposal] = useState(null);
  const [notice, setNotice] = useState("");

  const stats = useMemo(() => ({
    total: proposals.length,
    pending: proposals.filter((p) => p.status === "PENDING").length,
    accepted: proposals.filter((p) => p.status === "ACCEPTED").length,
    rejected: proposals.filter((p) => p.status === "REJECTED").length,
  }), [proposals]);

  const filteredProposals = useMemo(() => {
    let result = proposals.filter((proposal) => {
      const query = search.toLowerCase().trim();

      const matchesSearch =
        proposal.project.toLowerCase().includes(query) ||
        proposal.client.toLowerCase().includes(query) ||
        proposal.id.toLowerCase().includes(query) ||
        proposal.skills.some((skill) =>
          skill.toLowerCase().includes(query)
        );

      const matchesFilter =
        activeFilter === "ALL" || proposal.status === activeFilter;

      return matchesSearch && matchesFilter;
    });

    result = [...result].sort((a, b) => {
      if (sortBy === "NEWEST") {
        return new Date(b.submitted) - new Date(a.submitted);
      }
      if (sortBy === "OLDEST") {
        return new Date(a.submitted) - new Date(b.submitted);
      }
      if (sortBy === "HIGHEST_BID") {
        return b.bidAmount - a.bidAmount;
      }
      if (sortBy === "LOWEST_BID") {
        return a.bidAmount - b.bidAmount;
      }
      return 0;
    });

    return result;
  }, [proposals, search, activeFilter, sortBy]);

  const handleWithdraw = () => {
    setProposals((previous) =>
      previous.map((proposal) =>
        proposal.id === withdrawProposal.id
          ? { ...proposal, status: "WITHDRAWN" }
          : proposal
      )
    );

    setWithdrawProposal(null);
    setNotice("Proposal withdrawn successfully (demo).");
    setTimeout(() => setNotice(""), 3000);
  };

  const filters = [
    { label: "All Proposals", value: "ALL" },
    { label: "Pending", value: "PENDING" },
    { label: "Accepted", value: "ACCEPTED" },
    { label: "Rejected", value: "REJECTED" },
    { label: "Withdrawn", value: "WITHDRAWN" },
  ];

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#050509] pt-24 text-white">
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
            <div className="mb-3 flex items-center gap-2 text-xs text-blue-400 font-outfit">
              <FileText size={15} />
              <span>Freelancer Workspace</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl font-outfit1 ">
              My <span className="bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">Proposals</span>
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Track your submitted proposals and stay updated on client decisions.
            </p>
          </div>

          <Link
            to="/freelancer/browse-projects"
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:brightness-110 sm:self-center"
          >
            <Search size={16} />
            Browse Projects
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatCard
            icon={FileText}
            label="Total Proposals"
            value={stats.total}
            description="All submissions"
          />
          <StatCard
            icon={Clock3}
            label="Pending"
            value={stats.pending}
            description="Awaiting client response"
          />
          <StatCard
            icon={CheckCircle2}
            label="Accepted"
            value={stats.accepted}
            description="Successfully selected"
          />
          <StatCard
            icon={XCircle}
            label="Rejected"
            value={stats.rejected}
            description="Not selected"
          />
        </div>

        {/* Information banner */}
        <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-blue-400/15 bg-gradient-to-r from-blue-500/[0.10] to-indigo-500/[0.06] p-5 sm:flex-row sm:items-center">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
            <Send size={20} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">
              Keep your proposals strong
            </h3>
            <p className="mt-1 text-xs leading-5 text-slate-400">
              Write personalized cover letters, choose realistic bids and keep your delivery timelines clear.
            </p>
          </div>
        </div>

        {/* Search and filters */}
        <div className="mt-8">
          <div className="flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <Search
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by project, client, proposal ID or skill..."
                className="w-full rounded-xl border border-white/10 bg-[#0c1225] py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400/40"
              />
            </div>

            <div className="relative">
              <Filter
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full appearance-none rounded-xl border border-white/10 bg-[#0c1225] py-3 pl-9 pr-9 text-sm text-slate-300 outline-none focus:border-blue-400/40 md:w-48"
              >
                <option value="NEWEST">Newest First</option>
                <option value="OLDEST">Oldest First</option>
                <option value="HIGHEST_BID">Highest Bid</option>
                <option value="LOWEST_BID">Lowest Bid</option>
              </select>
            </div>
          </div>

          <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`whitespace-nowrap rounded-lg border px-4 py-2 text-xs font-medium transition ${
                  activeFilter === filter.value
                    ? "border-blue-400/30 bg-blue-500/15 text-blue-300"
                    : "border-white/[0.07] bg-[#0c1225] text-slate-400 hover:border-blue-400/20 hover:text-white"
                }`}
              >
                {filter.label}
                {filter.value === "ALL" && (
                  <span className="ml-2 text-[10px] opacity-70">{stats.total}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Proposal list */}
        <div className="mt-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">
            Submitted Proposals
          </h2>
          <span className="text-xs text-slate-500">
            {filteredProposals.length} results
          </span>
        </div>

        <div className="mt-4 space-y-4">
          {filteredProposals.length > 0 ? (
            filteredProposals.map((proposal) => (
              <ProposalCard
                key={proposal.id}
                proposal={proposal}
                onView={setSelectedProposal}
                onWithdraw={setWithdrawProposal}
              />
            ))
          ) : (
            <div className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/70 px-5 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300">
                <FileText size={25} />
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">
                No proposals found
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Try changing your search or filters, or explore new projects.
              </p>
              <Link
                to="/freelancer/projects"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-500/10 px-4 py-2.5 text-xs font-semibold text-blue-300 hover:bg-blue-500/20"
              >
                Browse Projects <ArrowUpRight size={14} />
              </Link>
            </div>
          )}
        </div>

        {/* Bottom tip */}
        <div className="mt-8 rounded-2xl border border-white/[0.07] bg-[#0c1225]/60 p-5">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-blue-500/10 p-2 text-blue-300">
              <Timer size={18} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">
                What happens after acceptance?
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-400">
                Once a client accepts your proposal, a contract can be created.
                You can then track milestones, submit deliverables and monitor
                payments through your workspace.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Proposal details modal */}
      {selectedProposal && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm">
          <div className="my-auto w-full max-w-xl rounded-2xl border border-blue-400/15 bg-[#0c1225] p-6 shadow-2xl shadow-black/50">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-blue-400">{selectedProposal.id}</p>
                <h2 className="mt-2 text-xl font-bold text-white">
                  Proposal Details
                </h2>
              </div>
              <button
                onClick={() => setSelectedProposal(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white"
              >
                <X size={19} />
              </button>
            </div>

            <div className="mt-5 rounded-xl border border-white/[0.07] bg-[#080d1b] p-4">
              <p className="text-xs text-slate-500">Project</p>
              <h3 className="mt-1 font-semibold text-white">
                {selectedProposal.project}
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Client: {selectedProposal.client}
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/[0.07] p-4">
                <p className="text-xs text-slate-500">Your Bid</p>
                <p className="mt-1 font-bold text-blue-300">
                  {formatCurrency(selectedProposal.bidAmount)}
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.07] p-4">
                <p className="text-xs text-slate-500">Delivery Time</p>
                <p className="mt-1 font-semibold text-white">
                  {selectedProposal.deliveryTime}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <p className="text-xs font-semibold text-slate-300">
                Cover Letter
              </p>
              <p className="mt-2 rounded-xl border border-white/[0.06] bg-[#080d1b] p-4 text-sm leading-6 text-slate-400">
                {selectedProposal.coverLetter}
              </p>
            </div>

            <div className="mt-5">
              <p className="mb-2 text-xs font-semibold text-slate-300">
                Proposed Skills
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedProposal.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-blue-500/10 px-3 py-1.5 text-xs text-blue-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
              <StatusBadge status={selectedProposal.status} />
              <button
                onClick={() => setSelectedProposal(null)}
                className="rounded-lg bg-blue-500 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-400"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Withdraw confirmation modal */}
      {withdrawProposal && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0c1225] p-6 shadow-2xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-300">
              <Trash2 size={21} />
            </div>
            <h2 className="mt-4 text-lg font-bold text-white">
              Withdraw Proposal?
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Are you sure you want to withdraw your proposal for{" "}
              <span className="font-semibold text-white">
                {withdrawProposal.project}
              </span>
              ? This action will change its status to withdrawn.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setWithdrawProposal(null)}
                className="flex-1 rounded-xl border border-white/10 py-3 text-sm font-semibold text-slate-300 hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                onClick={handleWithdraw}
                className="flex-1 rounded-xl bg-blue-500 py-3 text-sm font-semibold text-white hover:bg-blue-400"
              >
                Confirm Withdraw
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Demo notification */}
      {notice && (
        <div className="fixed bottom-6 right-5 z-[11000] flex items-center gap-3 rounded-xl border border-blue-400/20 bg-[#101a35] px-5 py-4 text-sm text-blue-200 shadow-xl">
          <CheckCircle2 size={18} />
          {notice}
        </div>
      )}
    </div>
  );
}
