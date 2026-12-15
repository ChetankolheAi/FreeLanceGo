
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  FileText,
  BriefcaseBusiness,
  Clock3,
  CheckCircle2,
  XCircle,
  Star,
  MapPin,
 
  Eye,
  MessageCircle,
  ChevronRight,
  X,
  
  ShieldCheck,
  Sparkles,
  SlidersHorizontal,
  
  ArrowUpRight,
  
} from "lucide-react";

const initialProposals = [
  {
    id: "PROP-1001",
    projectId: 101,
    project: "E-commerce Website Development",
    category: "Web Development",
    freelancer: "Arjun Sharma",
    title: "Full Stack Developer",
    avatar: "AS",
    location: "Pune, India",
    rating: 4.9,
    reviews: 28,
    completedProjects: 34,
    experience: "3+ Years",
    bidAmount: 42000,
    projectBudget: 45000,
    deliveryTime: "25 Days",
    submitted: "2026-12-14",
    status: "PENDING",
    coverLetter:
      "Hello! I have carefully reviewed your project requirements. I have 3+ years of experience building scalable e-commerce applications using React, Spring Boot, and MySQL. I can develop a clean, responsive, and secure platform with product management, cart functionality, authentication, and payment integration. I would love to discuss your requirements in more detail.",
    skills: ["React", "Spring Boot", "MySQL", "Java", "REST API"],
  },
  {
    id: "PROP-1002",
    projectId: 101,
    project: "E-commerce Website Development",
    category: "Web Development",
    freelancer: "Sneha Patil",
    title: "Frontend Developer",
    avatar: "SP",
    location: "Mumbai, India",
    rating: 5.0,
    reviews: 19,
    completedProjects: 22,
    experience: "2+ Years",
    bidAmount: 38000,
    projectBudget: 45000,
    deliveryTime: "30 Days",
    submitted: "2026-12-13",
    status: "PENDING",
    coverLetter:
      "I specialize in modern frontend development with React and Tailwind CSS. I can create a beautiful and responsive shopping experience with smooth animations and reusable components. I focus on clean code, performance, and user experience.",
    skills: ["React", "Tailwind CSS", "JavaScript", "HTML", "CSS"],
  },
  {
    id: "PROP-1003",
    projectId: 102,
    project: "Mobile App UI/UX Design",
    category: "UI/UX Design",
    freelancer: "Priya Kulkarni",
    title: "UI/UX Designer",
    avatar: "PK",
    location: "Nashik, India",
    rating: 4.8,
    reviews: 42,
    completedProjects: 51,
    experience: "4+ Years",
    bidAmount: 25000,
    projectBudget: 28000,
    deliveryTime: "18 Days",
    submitted: "2026-12-12",
    status: "PENDING",
    coverLetter:
      "I am an experienced UI/UX designer with a strong portfolio in mobile application design. I will provide user flows, wireframes, high-fidelity screens, and a complete Figma prototype. My design approach focuses on usability and consistency.",
    skills: ["Figma", "UI Design", "UX Research", "Prototyping"],
  },
  {
    id: "PROP-1004",
    projectId: 103,
    project: "REST API Development",
    category: "Backend Development",
    freelancer: "Vikram Desai",
    title: "Java Backend Developer",
    avatar: "VD",
    location: "Bangalore, India",
    rating: 4.7,
    reviews: 16,
    completedProjects: 20,
    experience: "2+ Years",
    bidAmount: 16000,
    projectBudget: 18000,
    deliveryTime: "12 Days",
    submitted: "2026-12-11",
    status: "ACCEPTED",
    coverLetter:
      "I have strong experience in Java, Spring Boot, Hibernate, and MySQL. I can develop secure REST APIs with proper validation, exception handling, authentication, and API documentation using Swagger.",
    skills: ["Java", "Spring Boot", "Hibernate", "MySQL", "Swagger"],
  },
  {
    id: "PROP-1005",
    projectId: 102,
    project: "Mobile App UI/UX Design",
    category: "UI/UX Design",
    freelancer: "Aisha Khan",
    title: "Product Designer",
    avatar: "AK",
    location: "Delhi, India",
    rating: 4.6,
    reviews: 13,
    completedProjects: 17,
    experience: "2+ Years",
    bidAmount: 27000,
    projectBudget: 28000,
    deliveryTime: "20 Days",
    submitted: "2026-12-10",
    status: "REJECTED",
    coverLetter:
      "I can help transform your mobile application idea into a polished user experience. My workflow includes research, wireframes, design systems, and interactive prototypes.",
    skills: ["Figma", "Adobe XD", "UI Design", "Wireframing"],
  },
  {
    id: "PROP-1006",
    projectId: 104,
    project: "Brand Identity & Logo Design",
    category: "Graphic Design",
    freelancer: "Rahul Mehta",
    title: "Brand Identity Designer",
    avatar: "RM",
    location: "Hyderabad, India",
    rating: 4.9,
    reviews: 31,
    completedProjects: 39,
    experience: "5+ Years",
    bidAmount: 10500,
    projectBudget: 12000,
    deliveryTime: "10 Days",
    submitted: "2026-12-09",
    status: "PENDING",
    coverLetter:
      "I create memorable brand identities that help businesses stand out. I can deliver logo concepts, typography, brand colors, and a complete brand guideline document.",
    skills: ["Illustrator", "Photoshop", "Branding", "Logo Design"],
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

function StatusBadge({ status }) {
  const styles = {
    PENDING: "border-amber-400/20 bg-amber-400/10 text-amber-300",
    ACCEPTED: "border-blue-400/20 bg-blue-400/10 text-blue-300",
    REJECTED: "border-white/10 bg-white/5 text-gray-400",
  };

  const labels = {
    PENDING: "Pending Review",
    ACCEPTED: "Accepted",
    REJECTED: "Rejected",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium ${
        styles[status] || styles.PENDING
      }`}
    >
      {status === "ACCEPTED" ? (
        <CheckCircle2 size={12} />
      ) : status === "REJECTED" ? (
        <XCircle size={12} />
      ) : (
        <Clock3 size={12} />
      )}
      {labels[status] || status}
    </span>
  );
}

function StatCard({ icon: Icon, label, value, description }) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/80 p-4 transition hover:border-blue-400/20">
      <div className="flex items-center justify-between">
        <div className="rounded-xl border border-blue-400/15 bg-blue-500/10 p-2.5 text-blue-300">
          <Icon size={18} />
        </div>
        <span className="text-[10px] text-gray-500">Overview</span>
      </div>

      <p className="mt-4 text-2xl font-semibold text-white">{value}</p>
      <p className="mt-1 text-sm font-medium text-gray-300">{label}</p>
      <p className="mt-1 text-[11px] text-gray-500">{description}</p>
    </div>
  );
}

function ProposalCard({ proposal, onView, onAccept, onReject }) {
  return (
    <div className="group rounded-2xl border border-white/[0.07] bg-[#0c1225]/80 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-blue-400/25 hover:bg-[#101a35] sm:p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row">
        <div className="flex gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-gradient-to-br from-blue-500/30 to-indigo-700/30 text-sm font-semibold text-blue-200">
            {proposal.avatar}
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-semibold text-white">
                {proposal.freelancer}
              </h3>
              {proposal.status === "ACCEPTED" && (
                <ShieldCheck size={15} className="text-blue-400" />
              )}
            </div>

            <p className="mt-0.5 text-xs text-gray-400">{proposal.title}</p>

            <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-gray-400">
              <span className="flex items-center gap-1 text-amber-300">
                <Star size={12} fill="currentColor" />
                {proposal.rating}
                <span className="text-gray-500">
                  ({proposal.reviews})
                </span>
              </span>

              <span className="flex items-center gap-1">
                <MapPin size={12} />
                {proposal.location}
              </span>

              <span>{proposal.experience}</span>
            </div>
          </div>
        </div>

        <div className="flex items-start sm:justify-end">
          <StatusBadge status={proposal.status} />
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-white/[0.06] bg-[#080d1c]/70 p-3.5">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
          Project
        </p>
        <Link
          to={`/client/projects/${proposal.projectId}`}
          className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-blue-300 transition hover:text-blue-200"
        >
          {proposal.project}
          <ArrowUpRight size={13} />
        </Link>
      </div>

      <p className="mt-4 line-clamp-2 text-xs leading-6 text-gray-400">
        {proposal.coverLetter}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {proposal.skills.slice(0, 5).map((skill) => (
          <span
            key={skill}
            className="rounded-lg border border-blue-400/10 bg-blue-500/[0.06] px-2.5 py-1 text-[10px] text-blue-200"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 sm:grid-cols-3">
        <div>
          <p className="text-[10px] text-gray-500">Bid Amount</p>
          <p className="mt-1 text-sm font-semibold text-white">
            {formatCurrency(proposal.bidAmount)}
          </p>
        </div>

        <div>
          <p className="text-[10px] text-gray-500">Delivery Time</p>
          <p className="mt-1 text-sm font-semibold text-white">
            {proposal.deliveryTime}
          </p>
        </div>

        <div className="col-span-2 sm:col-span-1">
          <p className="text-[10px] text-gray-500">Submitted</p>
          <p className="mt-1 text-sm font-semibold text-white">
            {formatDate(proposal.submitted)}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => onView(proposal)}
          className="inline-flex items-center gap-2 text-xs font-medium text-blue-300 transition hover:text-blue-200"
        >
          <Eye size={15} />
          View Proposal
          <ChevronRight size={14} />
        </button>

        {proposal.status === "PENDING" && (
          <div className="flex gap-2">
            <button
              onClick={() => onReject(proposal)}
              className="rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-300 transition hover:border-white/20 hover:bg-white/5"
            >
              Reject
            </button>

            <button
              onClick={() => onAccept(proposal)}
              className="rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 px-3 py-2 text-xs font-semibold text-white shadow-lg shadow-blue-500/10 transition hover:brightness-110"
            >
              Accept Proposal
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ClientProposals() {
  const [proposals, setProposals] = useState(initialProposals);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [selectedProposal, setSelectedProposal] = useState(null);
  const [confirmAction, setConfirmAction] = useState(null);
  const [notice, setNotice] = useState("");

  const filteredProposals = useMemo(() => {
    const query = search.trim().toLowerCase();

    return proposals.filter((proposal) => {
      const matchesSearch =
        proposal.freelancer.toLowerCase().includes(query) ||
        proposal.project.toLowerCase().includes(query) ||
        proposal.title.toLowerCase().includes(query) ||
        proposal.skills.some((skill) =>
          skill.toLowerCase().includes(query)
        );

      const matchesFilter =
        activeFilter === "ALL" || proposal.status === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [proposals, search, activeFilter]);

  const pendingCount = proposals.filter(
    (p) => p.status === "PENDING"
  ).length;

  const acceptedCount = proposals.filter(
    (p) => p.status === "ACCEPTED"
  ).length;

  const rejectedCount = proposals.filter(
    (p) => p.status === "REJECTED"
  ).length;

  const handleAction = () => {
    if (!confirmAction) return;

    const { proposal, action } = confirmAction;

    if (action === "ACCEPT") {
      const alreadyAccepted = proposals.some(
        (p) =>
          p.projectId === proposal.projectId &&
          p.status === "ACCEPTED"
      );

      if (alreadyAccepted) {
        setNotice("A proposal has already been accepted for this project.");
        setConfirmAction(null);
        return;
      }

      setProposals((current) =>
        current.map((p) => {
          if (p.id === proposal.id) {
            return { ...p, status: "ACCEPTED" };
          }

          // Demo behaviour: close other pending proposals for this project.
          if (
            p.projectId === proposal.projectId &&
            p.status === "PENDING"
          ) {
            return { ...p, status: "REJECTED" };
          }

          return p;
        })
      );

      setNotice("Proposal accepted successfully! Demo status updated.");
    } else {
      setProposals((current) =>
        current.map((p) =>
          p.id === proposal.id
            ? { ...p, status: "REJECTED" }
            : p
        )
      );

      setNotice("Proposal rejected. Demo status updated.");
    }

    setConfirmAction(null);
    setSelectedProposal(null);
  };

  const filters = [
    { label: "All Proposals", value: "ALL" },
    { label: "Pending", value: "PENDING" },
    { label: "Accepted", value: "ACCEPTED" },
    { label: "Rejected", value: "REJECTED" },
  ];

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#050509] pt-24 text-white">
      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-[400px] w-[400px] rounded-full bg-blue-600/[0.09] blur-[130px]" />
        <div className="absolute -right-40 top-[400px] h-[400px] w-[400px] rounded-full bg-indigo-600/[0.08] blur-[130px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(96,165,250,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.5) 1px, transparent 1px)",
            backgroundSize: "45px 45px",
          }}
        />
      </div>

      <main className="relative mx-auto w-full max-w-[1100px] px-4 pb-16 pt-7 sm:px-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-400/15 bg-blue-500/[0.07] px-3 py-1.5 text-[11px] text-blue-300">
              <Sparkles size={13} />
              Hiring Workspace
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Client <span className="bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">Proposals</span>
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-gray-400">
              Review freelancer applications, compare their offers, and find
              the right talent for your projects.
            </p>
          </div>

          <Link
            to="/client/projects"
            className="inline-flex items-center justify-center gap-2 rounded-xl  bg-gradient-to-r from-blue-500 to-indigo-600 hover:bg-gradient-to-r hover:from-blue-800 hover:to-indigo-800 px-4 py-3 text-xs font-medium text-gray-200 transition hover:border-blue-400/30 hover:bg-blue-500/10"
          >
            <BriefcaseBusiness size={15} />
            View My Projects
            <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={FileText}
            label="Total Proposals"
            value={proposals.length}
            description="Applications received"
          />
          <StatCard
            icon={Clock3}
            label="Pending Review"
            value={pendingCount}
            description="Waiting for your decision"
          />
          <StatCard
            icon={CheckCircle2}
            label="Accepted"
            value={acceptedCount}
            description="Freelancers selected"
          />
          <StatCard
            icon={XCircle}
            label="Rejected"
            value={rejectedCount}
            description="Applications declined"
          />
        </div>

        {/* Info banner */}
        <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-blue-400/15 bg-gradient-to-r from-blue-500/[0.10] to-indigo-600/[0.06] p-5 sm:flex-row sm:items-center">
          <div className="flex gap-3">
            <div className="rounded-xl border border-blue-400/20 bg-blue-500/10 p-2.5 text-blue-300">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">
                Choose the right freelancer
              </h3>
              <p className="mt-1 text-xs leading-5 text-gray-400">
                Compare skills, ratings, delivery time, and pricing before
                accepting a proposal.
              </p>
            </div>
          </div>

          <span className="whitespace-nowrap text-xs text-blue-300">
            {pendingCount} proposals need review
          </span>
        </div>

        {/* Search and filters */}
        <section className="mt-9">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-lg font-semibold text-white">
                Received Proposals
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Showing {filteredProposals.length} of {proposals.length} proposals
              </p>
            </div>

            <div className="relative w-full lg:max-w-[320px]">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search freelancer, project, skills..."
                className="w-full rounded-xl border border-white/10 bg-[#0c1225] py-3 pl-10 pr-4 text-xs text-white outline-none transition placeholder:text-gray-600 focus:border-blue-400/40"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <SlidersHorizontal size={15} className="mr-1 text-gray-500" />

            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`rounded-lg border px-3.5 py-2 text-xs transition ${
                  activeFilter === filter.value
                    ? "border-blue-400/30 bg-blue-500/15 text-blue-300"
                    : "border-white/[0.07] bg-white/[0.02] text-gray-400 hover:border-white/15 hover:text-white"
                }`}
              >
                {filter.label}
                {filter.value === "PENDING" && (
                  <span className="ml-2 rounded-md bg-white/10 px-1.5 py-0.5 text-[10px]">
                    {pendingCount}
                  </span>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* Proposal cards */}
        <section className="mt-5 space-y-4">
          {filteredProposals.length > 0 ? (
            filteredProposals.map((proposal) => (
              <ProposalCard
                key={proposal.id}
                proposal={proposal}
                onView={setSelectedProposal}
                onAccept={(p) =>
                  setConfirmAction({ proposal: p, action: "ACCEPT" })
                }
                onReject={(p) =>
                  setConfirmAction({ proposal: p, action: "REJECT" })
                }
              />
            ))
          ) : (
            <div className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/70 px-5 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/15 bg-blue-500/10 text-blue-300">
                <FileText size={24} />
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">
                No proposals found
              </h3>
              <p className="mx-auto mt-2 max-w-sm text-xs leading-6 text-gray-500">
                Try changing your search or selecting a different status filter.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveFilter("ALL");
                }}
                className="mt-5 text-xs font-medium text-blue-300 hover:text-blue-200"
              >
                Clear Filters
              </button>
            </div>
          )}
        </section>

        {/* Bottom CTA */}
        <div className="mt-8 rounded-2xl border border-white/[0.07] bg-[#0c1225]/70 p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-sm font-semibold text-white">
                Need more freelancer applications?
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                Publish a new project and connect with talented professionals.
              </p>
            </div>

            <Link
              to="/client/post-project"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600  hover:bg-gradient-to-r hover:from-blue-800 hover:to-indigo-800  px-4 py-3 text-xs font-semibold text-white transition hover:brightness-110"
            >
              Post a Project
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </main>

      {/* Proposal details modal */}
      {selectedProposal && (
        <div
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProposal(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-[620px] overflow-y-auto rounded-2xl border border-blue-400/15 bg-[#0c1225] shadow-2xl shadow-black/50"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 flex items-center justify-between border-b border-white/[0.07] bg-[#0c1225] p-5">
              <div>
                <h2 className="text-base font-semibold text-white">
                  Proposal Details
                </h2>
                <p className="mt-1 text-[11px] text-gray-500">
                  {selectedProposal.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedProposal(null)}
                className="rounded-lg border border-white/10 p-2 text-gray-400 transition hover:bg-white/5 hover:text-white"
              >
                <X size={17} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/30 to-indigo-700/30 font-semibold text-blue-200">
                    {selectedProposal.avatar}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {selectedProposal.freelancer}
                    </h3>
                    <p className="mt-1 text-xs text-gray-400">
                      {selectedProposal.title}
                    </p>
                  </div>
                </div>
                <StatusBadge status={selectedProposal.status} />
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  ["Bid Amount", formatCurrency(selectedProposal.bidAmount)],
                  ["Delivery", selectedProposal.deliveryTime],
                  ["Experience", selectedProposal.experience],
                  ["Rating", `${selectedProposal.rating} / 5`],
                  ["Completed", selectedProposal.completedProjects],
                  ["Reviews", selectedProposal.reviews],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3"
                  >
                    <p className="text-[10px] text-gray-500">{label}</p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="text-xs font-semibold text-gray-200">
                  Project
                </h4>
                <p className="mt-2 text-sm text-blue-300">
                  {selectedProposal.project}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  {selectedProposal.category}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-gray-200">
                  Cover Letter
                </h4>
                <p className="mt-2 rounded-xl border border-white/[0.07] bg-[#080d1c] p-4 text-xs leading-7 text-gray-400">
                  {selectedProposal.coverLetter}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-gray-200">
                  Skills Offered
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedProposal.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-blue-400/15 bg-blue-500/[0.07] px-3 py-1.5 text-[11px] text-blue-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/[0.07] pt-4">
                <span className="text-[11px] text-gray-500">
                  Submitted {formatDate(selectedProposal.submitted)}
                </span>
                <Link
                  to={`/client/messages?freelancer=${encodeURIComponent(selectedProposal.freelancer)}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-blue-400/20 bg-blue-500/10 px-3 py-2 text-xs text-blue-300 transition hover:bg-blue-500/15"
                >
                  <MessageCircle size={14} />
                  Message
                </Link>
              </div>

              {selectedProposal.status === "PENDING" && (
                <div className="flex flex-col gap-2 border-t border-white/[0.07] pt-4 sm:flex-row">
                  <button
                    onClick={() => {
                      setConfirmAction({
                        proposal: selectedProposal,
                        action: "REJECT",
                      });
                    }}
                    className="flex-1 rounded-xl border border-white/10 px-4 py-3 text-xs font-medium text-gray-300 transition hover:bg-white/5"
                  >
                    Reject Proposal
                  </button>

                  <button
                    onClick={() => {
                      setConfirmAction({
                        proposal: selectedProposal,
                        action: "ACCEPT",
                      });
                    }}
                    className="flex-1 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-3 text-xs font-semibold text-white transition hover:brightness-110"
                  >
                    Accept Proposal
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Accept / reject confirmation modal */}
      {confirmAction && (
        <div className="fixed inset-0 z-[10001] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-[420px] rounded-2xl border border-blue-400/15 bg-[#0c1225] p-6 shadow-2xl shadow-black/50">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
              {confirmAction.action === "ACCEPT" ? (
                <CheckCircle2 size={22} />
              ) : (
                <XCircle size={22} />
              )}
            </div>

            <h3 className="mt-4 text-center text-base font-semibold text-white">
              {confirmAction.action === "ACCEPT"
                ? "Accept this proposal?"
                : "Reject this proposal?"}
            </h3>

            <p className="mt-2 text-center text-xs leading-6 text-gray-400">
              {confirmAction.action === "ACCEPT"
                ? `You are selecting ${confirmAction.proposal.freelancer} for "${confirmAction.proposal.project}". Other pending proposals for this project will be closed in this demo.`
                : `Are you sure you want to reject the proposal from ${confirmAction.proposal.freelancer}?`}
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setConfirmAction(null)}
                className="flex-1 rounded-xl border border-white/10 px-4 py-3 text-xs font-medium text-gray-300 transition hover:bg-white/5"
              >
                Cancel
              </button>

              <button
                onClick={handleAction}
                className="flex-1 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-3 text-xs font-semibold text-white transition hover:brightness-110"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Demo notification */}
      {notice && (
        <div className="fixed bottom-6 right-5 z-[10002] flex max-w-[350px] items-center gap-3 rounded-xl border border-blue-400/20 bg-[#101a35] px-4 py-3 shadow-xl shadow-black/30">
          <CheckCircle2 size={17} className="shrink-0 text-blue-300" />
          <p className="text-xs text-gray-200">{notice}</p>
          <button
            onClick={() => setNotice("")}
            className="ml-2 text-gray-400 hover:text-white"
          >
            <X size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
