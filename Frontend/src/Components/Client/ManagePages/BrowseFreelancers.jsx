
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  MapPin,
  Star,
  BriefcaseBusiness,
  Clock3,
  Bookmark,
  ArrowUpRight,
  CheckCircle2,

  Users,
  Sparkles,

  ChevronDown,
  IndianRupee,
} from "lucide-react";

const freelancersData = [
  {
    id: 1,
    name: "Arjun Sharma",
    role: "Full Stack Java Developer",
    initials: "AS",
    color: "from-blue-500 to-indigo-600",
    location: "Pune, India",
    rating: 4.9,
    reviews: 28,
    projects: 34,
    experience: "3+ Years",
    hourlyRate: 850,
    availability: "Available",
    verified: true,
    skills: ["Java", "Spring Boot", "React", "MySQL", "REST API"],
    description:
      "I build scalable web applications using Java, Spring Boot and modern frontend technologies.",
    completion: 98,
  },
  {
    id: 2,
    name: "Sneha Patil",
    role: "UI/UX Designer",
    initials: "SP",
    color: "from-purple-500 to-pink-600",
    location: "Mumbai, India",
    rating: 5.0,
    reviews: 42,
    projects: 51,
    experience: "4+ Years",
    hourlyRate: 1200,
    availability: "Available",
    verified: true,
    skills: ["Figma", "UI Design", "UX Research", "Prototyping"],
    description:
      "Creating beautiful, intuitive and user-focused digital experiences for modern businesses.",
    completion: 100,
  },
  {
    id: 3,
    name: "Vikram Desai",
    role: "React Frontend Developer",
    initials: "VD",
    color: "from-cyan-500 to-blue-600",
    location: "Bangalore, India",
    rating: 4.8,
    reviews: 19,
    projects: 23,
    experience: "2+ Years",
    hourlyRate: 700,
    availability: "Busy",
    verified: true,
    skills: ["React", "JavaScript", "Tailwind CSS", "TypeScript"],
    description:
      "Specialized in responsive React applications, reusable components and pixel-perfect interfaces.",
    completion: 96,
  },
  {
    id: 4,
    name: "Priya Kulkarni",
    role: "Python Backend Developer",
    initials: "PK",
    color: "from-emerald-500 to-teal-600",
    location: "Hyderabad, India",
    rating: 4.9,
    reviews: 31,
    projects: 39,
    experience: "3+ Years",
    hourlyRate: 950,
    availability: "Available",
    verified: true,
    skills: ["Python", "Django", "FastAPI", "PostgreSQL"],
    description:
      "Backend engineer focused on secure APIs, database architecture and high-performance systems.",
    completion: 99,
  },
  {
    id: 5,
    name: "Rahul Mehta",
    role: "Mobile App Developer",
    initials: "RM",
    color: "from-orange-500 to-amber-600",
    location: "Delhi, India",
    rating: 4.7,
    reviews: 15,
    projects: 18,
    experience: "2+ Years",
    hourlyRate: 800,
    availability: "Available",
    verified: false,
    skills: ["Flutter", "Dart", "Firebase", "Android"],
    description:
      "Building smooth cross-platform mobile applications with clean architecture and great UX.",
    completion: 94,
  },
  {
    id: 6,
    name: "Aisha Khan",
    role: "Graphic Designer",
    initials: "AK",
    color: "from-pink-500 to-rose-600",
    location: "Jaipur, India",
    rating: 4.9,
    reviews: 36,
    projects: 45,
    experience: "4+ Years",
    hourlyRate: 650,
    availability: "Available",
    verified: true,
    skills: ["Photoshop", "Illustrator", "Branding", "Figma"],
    description:
      "Helping brands stand out through creative visual identities, illustrations and brand design.",
    completion: 97,
  },
];

const categories = [
  "All Categories",
  "Development",
  "Design",
  "Mobile Development",
];

function FreelancerCard({ freelancer, saved, onSave }) {
  return (
    <div className="group relative rounded-2xl border border-white/[0.08] bg-[#0c1225]/80 p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:bg-[#101a35] hover:shadow-[0_15px_45px_rgba(37,99,235,0.10)]">

      {/* Top section */}
      <div className="flex items-start justify-between gap-3">

        <div className="flex items-center gap-3">
          <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${freelancer.color} text-lg font-bold shadow-lg`}>
            {freelancer.initials}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-1.5">
              <h3 className="font-outfit text-base font-semibold text-white">
                {freelancer.name}
              </h3>

              {freelancer.verified && (
                <CheckCircle2 size={14} className="text-blue-400" />
              )}
            </div>

            <p className="mt-0.5 text-xs text-slate-400">
              {freelancer.role}
            </p>
          </div>
        </div>

        <button
          onClick={() => onSave(freelancer.id)}
          className={`rounded-xl border p-2 transition ${
            saved
              ? "border-blue-400/30 bg-blue-500/15 text-blue-400"
              : "border-white/10 text-slate-400 hover:border-blue-400/30 hover:text-blue-400"
          }`}
          aria-label="Save freelancer"
        >
          <Bookmark size={17} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>

      {/* Description */}
      <p className="mt-5 min-h-[42px] text-xs leading-6 text-slate-400">
        {freelancer.description}
      </p>

      {/* Location and rating */}
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
        <span className="flex items-center gap-1.5 text-slate-400">
          <MapPin size={14} className="text-blue-400" />
          {freelancer.location}
        </span>

        <span className="flex items-center gap-1 text-amber-400">
          <Star size={14} fill="currentColor" />
          {freelancer.rating}
          <span className="text-slate-500">
            ({freelancer.reviews})
          </span>
        </span>
      </div>

      {/* Skills */}
      <div className="mt-5 flex flex-wrap gap-2">
        {freelancer.skills.slice(0, 4).map((skill) => (
          <span
            key={skill}
            className="rounded-lg border border-blue-400/10 bg-blue-500/[0.07] px-2.5 py-1.5 text-[10px] text-blue-300"
          >
            {skill}
          </span>
        ))}

        {freelancer.skills.length > 4 && (
          <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[10px] text-slate-400">
            +{freelancer.skills.length - 4}
          </span>
        )}
      </div>

      {/* Stats */}
      <div className="mt-5 grid grid-cols-3 gap-2 border-y border-white/[0.07] py-4">
        <div>
          <p className="text-[10px] text-slate-500">Projects</p>
          <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-white">
            <BriefcaseBusiness size={13} className="text-blue-400" />
            {freelancer.projects}
          </p>
        </div>

        <div>
          <p className="text-[10px] text-slate-500">Experience</p>
          <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-white">
            <Clock3 size={13} className="text-blue-400" />
            {freelancer.experience}
          </p>
        </div>

        <div>
          <p className="text-[10px] text-slate-500">Success Rate</p>
          <p className="mt-1 text-sm font-semibold text-white">
            {freelancer.completion}%
          </p>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-[10px] text-slate-500">Hourly Rate</p>
          <p className="mt-1 flex items-center text-lg font-bold text-white">
            <IndianRupee size={15} />
            {freelancer.hourlyRate}
            <span className="ml-1 text-[10px] font-normal text-slate-500">
              /hr
            </span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`hidden rounded-full px-2.5 py-1 text-[10px] sm:inline-block ${
              freelancer.availability === "Available"
                ? "bg-emerald-400/10 text-emerald-400"
                : "bg-amber-400/10 text-amber-400"
            }`}
          >
            {freelancer.availability}
          </span>

          <Link
            to={`/client/freelancers/${freelancer.id}`}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:from-blue-400 hover:to-indigo-500"
          >
            View Profile
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}

function BrowseFreelancers() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [experience, setExperience] = useState("All Experience");
  const [availability, setAvailability] = useState("All");
  const [sort, setSort] = useState("Recommended");
  const [savedFreelancers, setSavedFreelancers] = useState([]);

  const [filtersOpen, setFiltersOpen] = useState(false);

  const toggleSave = (id) => {
    setSavedFreelancers((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const filteredFreelancers = useMemo(() => {
    let result = freelancersData.filter((freelancer) => {
      const searchMatch =
        `${freelancer.name} ${freelancer.role} ${freelancer.skills.join(" ")}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const categoryMatch =
        category === "All Categories" ||
        (category === "Development" &&
          /developer/i.test(freelancer.role)) ||
        (category === "Design" &&
          /designer/i.test(freelancer.role)) ||
        (category === "Mobile Development" &&
          /mobile/i.test(freelancer.role));

      const experienceMatch =
        experience === "All Experience" ||
        (experience === "1-2 Years" &&
          /1|2/.test(freelancer.experience)) ||
        (experience === "3+ Years" &&
          parseInt(freelancer.experience) >= 3);

      const availabilityMatch =
        availability === "All" ||
        freelancer.availability === availability;

      return (
        searchMatch &&
        categoryMatch &&
        experienceMatch &&
        availabilityMatch
      );
    });

    if (sort === "Highest Rated") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sort === "Lowest Rate") {
      result.sort((a, b) => a.hourlyRate - b.hourlyRate);
    } else if (sort === "Highest Rate") {
      result.sort((a, b) => b.hourlyRate - a.hourlyRate);
    } else if (sort === "Most Projects") {
      result.sort((a, b) => b.projects - a.projects);
    }

    return result;
  }, [search, category, experience, availability, sort]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#050509] pt-24 text-white">

      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-blue-600/[0.10] blur-[150px]" />
      <div className="pointer-events-none absolute -right-40 top-[500px] h-[450px] w-[450px] rounded-full bg-indigo-600/[0.08] blur-[150px]" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(96,165,250,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.5) 1px, transparent 1px)",
          backgroundSize: "55px 55px",
        }}
      />

      <main className="relative mx-auto w-full max-w-[1100px] px-4 pb-20 pt-7 sm:px-6">

        {/* Heading */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-3 py-1.5 text-[10px] font-medium text-blue-300">
              <Sparkles size={13} />
              Discover Amazing Talent
            </div>

            <h1 className="font-outfit text-3xl font-bold tracking-tight sm:text-4xl">
              Browse{" "}
              <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
                Freelancers.
              </span>
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              Find the right talent to bring your next big idea to life.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#0c1225] px-4 py-3">
            <Users size={18} className="text-blue-400" />
            <div>
              <p className="text-lg font-bold text-white">
                {freelancersData.length}
              </p>
              <p className="text-[10px] text-slate-500">
                Talented Freelancers
              </p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#0c1225]/90 p-3 shadow-xl shadow-black/20">
          <div className="flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search freelancers, skills or job titles..."
                className="w-full rounded-xl border border-white/[0.07] bg-[#080d1b] py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400/40"
              />
            </div>

            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="flex items-center justify-center gap-2 rounded-xl border border-blue-400/20 bg-blue-500/10 px-5 py-3 text-sm text-blue-300 transition hover:bg-blue-500/20"
            >
              <SlidersHorizontal size={16} />
              Filters
              <ChevronDown
                size={15}
                className={`transition ${filtersOpen ? "rotate-180" : ""}`}
              />
            </button>
          </div>

          {/* Filters */}
          {filtersOpen && (
            <div className="mt-4 grid gap-3 border-t border-white/[0.07] pt-4 sm:grid-cols-3">
              <div>
                <label className="mb-2 block text-xs text-slate-400">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#080d1b] px-3 py-3 text-xs text-white outline-none focus:border-blue-400/40"
                >
                  {categories.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs text-slate-400">
                  Experience
                </label>
                <select
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#080d1b] px-3 py-3 text-xs text-white outline-none focus:border-blue-400/40"
                >
                  <option>All Experience</option>
                  <option>1-2 Years</option>
                  <option>3+ Years</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs text-slate-400">
                  Availability
                </label>
                <select
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#080d1b] px-3 py-3 text-xs text-white outline-none focus:border-blue-400/40"
                >
                  <option>All</option>
                  <option>Available</option>
                  <option>Busy</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Results heading and sorting */}
        <div className="mt-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-outfit text-lg font-semibold text-white">
              Explore Talent
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Showing {filteredFreelancers.length} freelancers
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="whitespace-nowrap text-xs text-slate-500">
              Sort by
            </span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#0c1225] px-3 py-2.5 text-xs text-slate-300 outline-none focus:border-blue-400/40"
            >
              <option>Recommended</option>
              <option>Highest Rated</option>
              <option>Lowest Rate</option>
              <option>Highest Rate</option>
              <option>Most Projects</option>
            </select>
          </div>
        </div>

        {/* Freelancer cards */}
        {filteredFreelancers.length > 0 ? (
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {filteredFreelancers.map((freelancer) => (
              <FreelancerCard
                key={freelancer.id}
                freelancer={freelancer}
                saved={savedFreelancers.includes(freelancer.id)}
                onSave={toggleSave}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#0c1225]/70 px-5 py-16 text-center">
            <Search size={32} className="mx-auto text-slate-600" />
            <h3 className="mt-4 text-lg font-semibold text-white">
              No freelancers found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Try changing your search or filters.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setCategory("All Categories");
                setExperience("All Experience");
                setAvailability("All");
              }}
              className="mt-5 rounded-xl bg-blue-500/15 px-5 py-2.5 text-xs font-medium text-blue-300 hover:bg-blue-500/25"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Bottom banner */}
        <div className="relative mt-10 overflow-hidden rounded-2xl border border-blue-400/20 bg-gradient-to-r from-blue-950/70 via-[#101a35] to-indigo-950/70 p-6 sm:p-8">
          <div className="pointer-events-none absolute -right-10 -top-20 h-56 w-56 rounded-full bg-blue-500/15 blur-[70px]" />

          <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 text-blue-300">
                <Sparkles size={16} />
                <span className="text-xs font-semibold">
                  FIND YOUR PERFECT MATCH
                </span>
              </div>

              <h3 className="mt-3 font-outfit text-xl font-bold text-white">
                Have a project in mind?
              </h3>

              <p className="mt-2 max-w-md text-xs leading-6 text-slate-400">
                Post your project and let talented freelancers come to you with
                their proposals.
              </p>
            </div>

            <Link
              to="/client/projects/post"
              className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-5 py-3 text-xs font-semibold text-white transition hover:scale-[1.02]"
            >
              Post a Project
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

      </main>
    </div>
  );
}

export default BrowseFreelancers;
