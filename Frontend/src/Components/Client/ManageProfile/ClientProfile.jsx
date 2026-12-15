
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  UserRound,
  Building2,
  Mail,
  Phone,
  MapPin,
  Globe,
  BriefcaseBusiness,
  CalendarDays,
  Clock3,
  CheckCircle2,
  ShieldCheck,
  IndianRupee,
  Pencil,
  Camera,
  ExternalLink,


  X,
  Save,
  Sparkles,
  FolderKanban,
  Users,
  ArrowUpRight,
  Settings,
  BadgeCheck,
  Target,
  FileText,
} from "lucide-react";

const initialProfile = {
  fullName: "Alex Morgan",
  email: "alex.morgan@example.com",
  phone: "+91 98765 43210",
  companyName: "Morgan Technologies",
  designation: "Founder & Project Manager",
  industry: "Information Technology",
  companySize: "11–50 Employees",
  location: "Pune, Maharashtra, India",
  website: "https://www.morgantechnologies.com",
  linkedin: "https://linkedin.com",
  bio: "I am a technology entrepreneur passionate about building innovative digital products. I work with talented freelancers and development teams to turn ideas into reliable, scalable solutions. I value clear communication, quality work, and long-term professional relationships.",
  memberSince: "January 2025",
  hiringPreference: "Long-term & Project Based",
};

const skills = [
  "Web Development",
  "Mobile App Development",
  "UI/UX Design",
  "Java",
  "React",
  "Spring Boot",
  "Digital Marketing",
];

const recentProjects = [
  {
    id: 1,
    title: "E-commerce Website Development",
    category: "Web Development",
    budget: 45000,
    status: "IN_PROGRESS",
    proposals: 12,
    date: "Dec 14, 2026",
  },
  {
    id: 2,
    title: "Mobile App UI/UX Design",
    category: "UI/UX Design",
    budget: 28000,
    status: "IN_PROGRESS",
    proposals: 18,
    date: "Dec 10, 2026",
  },
  {
    id: 3,
    title: "REST API Development",
    category: "Backend Development",
    budget: 18000,
    status: "OPEN",
    proposals: 9,
    date: "Dec 08, 2026",
  },
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

function InfoItem({ icon: Icon, label, value, link }) {
  return (
    <div className="flex items-start gap-3">
      <div className="rounded-lg border border-blue-400/15 bg-blue-500/[0.08] p-2 text-blue-300">
        <Icon size={15} />
      </div>

      <div className="min-w-0">
        <p className="text-[10px] uppercase tracking-wider text-gray-500">
          {label}
        </p>

        {link ? (
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="mt-1 block break-all text-xs text-blue-300 transition hover:text-blue-200"
          >
            {value}
            <ExternalLink size={11} className="ml-1 inline" />
          </a>
        ) : (
          <p className="mt-1 break-words text-xs text-gray-200">
            {value || "Not added"}
          </p>
        )}
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, description }) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/80 p-4 transition hover:border-blue-400/20">
      <div className="flex items-center justify-between">
        <div className="rounded-xl border border-blue-400/15 bg-blue-500/10 p-2.5 text-blue-300">
          <Icon size={18} />
        </div>
        <ArrowUpRight size={15} className="text-gray-600" />
      </div>

      <p className="mt-4 text-2xl font-semibold text-white">{value}</p>
      <p className="mt-1 text-xs font-medium text-gray-300">{label}</p>
      <p className="mt-1 text-[10px] text-gray-500">{description}</p>
    </div>
  );
}

function ProjectStatus({ status }) {
  const styles = {
    IN_PROGRESS: "border-blue-400/20 bg-blue-500/10 text-blue-300",
    OPEN: "border-amber-400/20 bg-amber-400/10 text-amber-300",
    COMPLETED: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
  };

  const labels = {
    IN_PROGRESS: "In Progress",
    OPEN: "Open",
    COMPLETED: "Completed",
  };

  return (
    <span
      className={`rounded-full border px-2.5 py-1 text-[10px] ${
        styles[status] || styles.OPEN
      }`}
    >
      {labels[status] || status}
    </span>
  );
}

export default function ClientProfile() {
  const [profile, setProfile] = useState(initialProfile);
  const [editOpen, setEditOpen] = useState(false);
  const [formData, setFormData] = useState(initialProfile);
  const [notice, setNotice] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setProfile(formData);
    setEditOpen(false);
    setNotice("Profile updated in this demo.");
  };

  const openEdit = () => {
    setFormData(profile);
    setEditOpen(true);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#050509] pt-24 text-white">
      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-blue-600/[0.09] blur-[140px]" />
        <div className="absolute -right-40 top-[400px] h-[400px] w-[400px] rounded-full bg-indigo-600/[0.08] blur-[140px]" />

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
        {/* Heading */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-400/15 bg-blue-500/[0.07] px-3 py-1.5 text-[11px] text-blue-300">
              <UserRound size={13} />
              Client Account
            </div>

            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl font-outfit font-bold">
              My <span className="bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">Profile</span>
            </h1>

            <p className="mt-2 text-sm text-gray-400">
              Manage your personal information and company profile.
            </p>
          </div>

          <button
            onClick={openEdit}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-5 py-3 text-xs font-semibold text-white shadow-lg shadow-blue-500/10 transition hover:brightness-110"
          >
            <Pencil size={14} />
            Edit Profile
          </button>
        </div>

        {/* Profile header */}
        <section className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0c1225]/90">
          <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-r from-blue-600/20 via-indigo-600/10 to-transparent" />

          <div className="absolute right-10 top-0 h-40 w-40 rounded-full bg-blue-500/[0.08] blur-[70px]" />

          <div className="relative p-5 sm:p-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
              <div className="relative w-fit">
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-blue-400/30 bg-gradient-to-br from-blue-500/30 to-indigo-700/40 text-3xl font-semibold text-blue-100 shadow-lg shadow-blue-500/10">
                  {profile.fullName
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)}
                </div>

                <button
                  onClick={() => setNotice("Connect image upload to change your photo.")}
                  className="absolute -bottom-2 -right-2 rounded-lg border border-white/10 bg-[#172442] p-2 text-blue-300 shadow-lg transition hover:bg-blue-500/20"
                  title="Change profile photo"
                >
                  <Camera size={14} />
                </button>
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-2xl font-semibold text-white">
                    {profile.fullName}
                  </h2>

                  <span className="inline-flex items-center gap-1 rounded-full border border-blue-400/20 bg-blue-500/10 px-2.5 py-1 text-[10px] text-blue-300">
                    <BadgeCheck size={12} />
                    Client
                  </span>
                </div>

                <p className="mt-1 text-sm text-gray-300">
                  {profile.designation}
                </p>

                <div className="mt-3 flex flex-wrap gap-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1.5">
                    <Building2 size={13} />
                    {profile.companyName}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin size={13} />
                    {profile.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CalendarDays size={13} />
                    Joined {profile.memberSince}
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-3 sm:min-w-[145px]">
                <div className="flex items-center gap-2 text-blue-300">
                  <ShieldCheck size={17} />
                  <span className="text-xs font-medium">Account</span>
                </div>
                <p className="mt-1 text-sm font-semibold text-white">
                  Demo Profile
                </p>
                <p className="mt-1 text-[10px] text-gray-500">
                  Verification not connected
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={FolderKanban}
            label="Total Projects"
            value="12"
            description="Projects posted"
          />
          <StatCard
            icon={CheckCircle2}
            label="Completed Projects"
            value="08"
            description="Successfully completed"
          />
          <StatCard
            icon={BriefcaseBusiness}
            label="Active Projects"
            value="03"
            description="Currently in progress"
          />
          <StatCard
            icon={IndianRupee}
            label="Total Spent"
            value="₹1.85L"
            description="Demo spending figure"
          />
        </div>

        {/* Main grid */}
        <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-[1.35fr_0.85fr]">
          {/* Left */}
          <div className="space-y-5">
            {/* About */}
            <section className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/80 p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                  <UserRound size={16} className="text-blue-300" />
                  About Me
                </h3>

                <button
                  onClick={openEdit}
                  className="text-gray-500 transition hover:text-blue-300"
                >
                  <Pencil size={14} />
                </button>
              </div>

              <p className="mt-4 text-xs leading-7 text-gray-400">
                {profile.bio}
              </p>
            </section>

            {/* Company information */}
            <section className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/80 p-5 sm:p-6">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                <Building2 size={16} className="text-blue-300" />
                Company Information
              </h3>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <InfoItem
                  icon={Building2}
                  label="Company Name"
                  value={profile.companyName}
                />
                <InfoItem
                  icon={BriefcaseBusiness}
                  label="Industry"
                  value={profile.industry}
                />
                <InfoItem
                  icon={Users}
                  label="Company Size"
                  value={profile.companySize}
                />
                <InfoItem
                  icon={MapPin}
                  label="Location"
                  value={profile.location}
                />
                <InfoItem
                  icon={Globe}
                  label="Website"
                  value={profile.website}
                  link={profile.website}
                />
                <InfoItem
                  icon={Target}
                  label="Hiring Preference"
                  value={profile.hiringPreference}
                />
              </div>
            </section>

            {/* Recent projects */}
            <section className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/80 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                    <FolderKanban size={16} className="text-blue-300" />
                    Recent Projects
                  </h3>
                  <p className="mt-1 text-[11px] text-gray-500">
                    Your latest posted projects
                  </p>
                </div>

                <Link
                  to="/client/all-projects"
                  className="text-xs text-blue-300 transition hover:text-blue-200"
                >
                  View All
                  <ArrowUpRight size={13} className="ml-1 inline" />
                </Link>
              </div>

              <div className="mt-5 space-y-3">
                {recentProjects.map((project) => (
                  <div
                    key={project.id}
                    className="rounded-xl border border-white/[0.06] bg-[#080d1c]/70 p-4 transition hover:border-blue-400/20"
                  >
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <h4 className="text-xs font-semibold text-gray-200">
                          {project.title}
                        </h4>
                        <p className="mt-1 text-[10px] text-gray-500">
                          {project.category}
                        </p>
                      </div>
                      <ProjectStatus status={project.status} />
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[11px] text-gray-400">
                      <span className="font-semibold text-white">
                        {formatCurrency(project.budget)}
                      </span>

                      <span className="flex items-center gap-1">
                        <FileText size={12} />
                        {project.proposals} Proposals
                      </span>

                      <span className="flex items-center gap-1">
                        <CalendarDays size={12} />
                        {project.date}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right */}
          <div className="space-y-5">
            {/* Contact details */}
            <section className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/80 p-5">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                <Mail size={16} className="text-blue-300" />
                Contact Information
              </h3>

              <div className="mt-5 space-y-5">
                <InfoItem
                  icon={Mail}
                  label="Email Address"
                  value={profile.email}
                />
                <InfoItem
                  icon={Phone}
                  label="Phone Number"
                  value={profile.phone}
                />
                <InfoItem
                  icon={MapPin}
                  label="Location"
                  value={profile.location}
                />
              </div>
            </section>

            {/* Hiring interests */}
            <section className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/80 p-5">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                <Target size={16} className="text-blue-300" />
                Hiring Interests
              </h3>

              <p className="mt-2 text-[11px] leading-5 text-gray-500">
                Technologies and services you commonly look for.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-blue-400/10 bg-blue-500/[0.06] px-2.5 py-1.5 text-[10px] text-blue-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            {/* Social links */}
            <section className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/80 p-5">
              <h3 className="text-sm font-semibold text-white">
                Professional Links
              </h3>

              <div className="mt-4 space-y-3">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] p-3 transition hover:border-blue-400/20 hover:bg-blue-500/[0.05]"
                >
                  <span className="flex items-center gap-3 text-xs text-gray-300">
                    {/* <Linkedin size={16} className="text-blue-300" /> */}
                    LinkedIn
                  </span>
                  <ExternalLink size={13} className="text-gray-500" />
                </a>

                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] p-3 transition hover:border-blue-400/20 hover:bg-blue-500/[0.05]"
                >
                  <span className="flex items-center gap-3 text-xs text-gray-300">
                    {/* <Github size={16} className="text-blue-300" /> */}
                    GitHub
                  </span>
                  <ExternalLink size={13} className="text-gray-500" />
                </a>
              </div>
            </section>

            {/* Account details */}
            <section className="rounded-2xl border border-white/[0.07] bg-[#0c1225]/80 p-5">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                <Settings size={16} className="text-blue-300" />
                Account Details
              </h3>

              <div className="mt-4 space-y-4">
                <InfoItem
                  icon={CalendarDays}
                  label="Member Since"
                  value={profile.memberSince}
                />
                <InfoItem
                  icon={Clock3}
                  label="Hiring Preference"
                  value={profile.hiringPreference}
                />
              </div>
            </section>

            {/* CTA */}
            <div className="rounded-2xl border border-blue-400/15 bg-gradient-to-br from-blue-500/[0.12] to-indigo-600/[0.06] p-5">
              <Sparkles size={21} className="text-blue-300" />
              <h3 className="mt-3 text-sm font-semibold text-white">
                Ready to hire talent?
              </h3>
              <p className="mt-2 text-xs leading-6 text-gray-400">
                Post your next project and connect with skilled freelancers.
              </p>

              <Link
                to="/client/post-project"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-3 text-xs font-semibold text-white transition hover:brightness-110"
              >
                Post a Project
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Edit profile modal */}
      {editOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-[650px] overflow-y-auto rounded-2xl border border-blue-400/15 bg-[#0c1225] shadow-2xl shadow-black/50">
            <div className="sticky top-0 flex items-center justify-between border-b border-white/[0.07] bg-[#0c1225] p-5">
              <div>
                <h2 className="text-base font-semibold text-white">
                  Edit Client Profile
                </h2>
                <p className="mt-1 text-[11px] text-gray-500">
                  Update your personal and company details.
                </p>
              </div>

              <button
                onClick={() => setEditOpen(false)}
                className="rounded-lg border border-white/10 p-2 text-gray-400 transition hover:bg-white/5 hover:text-white"
              >
                <X size={17} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-5 p-5">
              <div>
                <h3 className="mb-3 text-xs font-semibold text-blue-300">
                  Personal Information
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {[
                    { label: "Full Name", name: "fullName" },
                    { label: "Email Address", name: "email", type: "email" },
                    { label: "Phone Number", name: "phone" },
                    { label: "Designation", name: "designation" },
                    { label: "Location", name: "location" },
                  ].map((field) => (
                    <div key={field.name}>
                      <label className="mb-2 block text-[11px] text-gray-400">
                        {field.label}
                      </label>
                      <input
                        name={field.name}
                        type={field.type || "text"}
                        value={formData[field.name]}
                        onChange={handleChange}
                        required
                        className="w-full rounded-xl border border-white/10 bg-[#080d1c] px-3.5 py-3 text-xs text-white outline-none transition focus:border-blue-400/40"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/[0.07] pt-5">
                <h3 className="mb-3 text-xs font-semibold text-blue-300">
                  Company Information
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {[
                    { label: "Company Name", name: "companyName" },
                    { label: "Industry", name: "industry" },
                    { label: "Company Size", name: "companySize" },
                    { label: "Website", name: "website" },
                    { label: "LinkedIn URL", name: "linkedin" },
                    { label: "Hiring Preference", name: "hiringPreference" },
                  ].map((field) => (
                    <div key={field.name}>
                      <label className="mb-2 block text-[11px] text-gray-400">
                        {field.label}
                      </label>
                      <input
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-white/10 bg-[#080d1c] px-3.5 py-3 text-xs text-white outline-none transition focus:border-blue-400/40"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/[0.07] pt-5">
                <label className="mb-2 block text-[11px] text-gray-400">
                  About Company / Bio
                </label>
                <textarea
                  name="bio"
                  rows={4}
                  value={formData.bio}
                  onChange={handleChange}
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#080d1c] px-3.5 py-3 text-xs leading-6 text-white outline-none transition focus:border-blue-400/40"
                />
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-white/[0.07] pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setEditOpen(false)}
                  className="rounded-xl border border-white/10 px-5 py-3 text-xs text-gray-300 transition hover:bg-white/5"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-5 py-3 text-xs font-semibold text-white transition hover:brightness-110"
                >
                  <Save size={14} />
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Notification */}
      {notice && (
        <div className="fixed bottom-6 right-5 z-[10001] flex max-w-[350px] items-center gap-3 rounded-xl border border-blue-400/20 bg-[#101a35] px-4 py-3 shadow-xl">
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
