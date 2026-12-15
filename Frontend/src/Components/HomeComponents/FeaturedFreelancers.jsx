import { Link } from "react-router-dom";
import {
  MapPin,
  Star,
  ArrowUpRight,
  BriefcaseBusiness,
} from "lucide-react";

function FeaturedFreelancers() {
  const freelancers = [
    {
      id: 1,
      name: "Arjun Sharma",
      title: "Full Stack Java Developer",
      avatar: "AS",
      rating: "4.9",
      reviews: 28,
      rate: "$25",
      location: "Pune",
      projects: 32,
      skills: ["Java", "Spring Boot", "React"],
      color: "from-blue-400 to-indigo-600",
    },
    {
      id: 2,
      name: "Sneha Patil",
      title: "UI/UX Designer",
      avatar: "SP",
      rating: "5.0",
      reviews: 19,
      rate: "$22",
      location: "Mumbai",
      projects: 24,
      skills: ["Figma", "UI Design"],
      color: "from-purple-400 to-pink-600",
    },
    {
      id: 3,
      name: "Vikram Desai",
      title: "Backend Developer",
      avatar: "VD",
      rating: "4.8",
      reviews: 35,
      rate: "$30",
      location: "Bangalore",
      projects: 41,
      skills: ["Node.js", "Java", "MySQL"],
      color: "from-cyan-400 to-blue-600",
    },
    {
      id: 4,
      name: "Priya Kulkarni",
      title: "React Developer",
      avatar: "PK",
      rating: "4.9",
      reviews: 22,
      rate: "$20",
      location: "Pune",
      projects: 27,
      skills: ["React", "JavaScript"],
      color: "from-pink-400 to-purple-600",
    },
    {
      id: 5,
      name: "Rahul Mehta",
      title: "Mobile App Developer",
      avatar: "RM",
      rating: "4.7",
      reviews: 16,
      rate: "$28",
      location: "Delhi",
      projects: 19,
      skills: ["Flutter", "Firebase"],
      color: "from-emerald-400 to-teal-600",
    },
    {
      id: 6,
      name: "Aisha Khan",
      title: "Graphic Designer",
      avatar: "AK",
      rating: "5.0",
      reviews: 31,
      rate: "$18",
      location: "Hyderabad",
      projects: 38,
      skills: ["Photoshop", "Figma"],
      color: "from-orange-400 to-pink-600",
    },
  ];

  return (
    <section className="relative z-10 mx-auto w-full max-w-[1100px] px-4 py-8 font-outfit">
      {/* SECTION HEADING */}
      <div className="mb-8 flex items-end justify-between font-outfit">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="h-[1px] w-7 bg-blue-500" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-blue-400">
              Discover Talent
            </p>
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl font-outfit1 ">
            Meet Our{" "}
            <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
              Top Freelancers
            </span>
          </h2>

          <p className="mt-2 text-xs text-gray-400 font-outfit1">
            Work with skilled professionals who turn ideas into reality.
          </p>
        </div>

        <Link
          to="/login"
          className="group flex shrink-0 items-center gap-2 rounded-lg border border-blue-400/20 bg-blue-500/[0.06] px-3 py-2 text-[10px] font-semibold text-blue-300 transition hover:border-blue-400/50 hover:bg-blue-500/15 sm:text-xs"
        >
          Explore All
          <ArrowUpRight
            size={14}
            className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </div>

      {/* FREELANCER CARDS */}
      <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {freelancers.map((freelancer) => (
          <div
            key={freelancer.id}
            className="group relative w-[260px] min-w-[260px] snap-start overflow-hidden rounded-2xl border border-white/[0.12] bg-gradient-to-br from-blue-900/40 via-black/95 to-blue-900/60 p-5 shadow-[0_8px_30px_rgba(0,0,0,0.5)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25 hover:shadow-[0_15px_40px_rgba(255,255,255,0.08)]">
            {/* TOP GLOW */}
            <div className="pointer-events-none absolute -right-12 -top-16 h-36 w-36 rounded-full bg-blue-500/10 blur-3xl transition group-hover:bg-blue-500/20" />

            {/* PROFILE */}
            <div className="relative flex items-center gap-3">
              <div
                className={`rounded-full bg-gradient-to-br ${freelancer.color} p-[2px] shadow-lg`}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#10172b] text-base font-bold text-white">
                  {freelancer.avatar}
                </div>
              </div>

              <div className="min-w-0">
                <h3 className="text-sm font-bold text-white transition group-hover:text-blue-300">
                  {freelancer.name}
                </h3>
                <p className="mt-1 text-[10px] text-gray-400">
                  {freelancer.title}
                </p>
              </div>
            </div>

            {/* AVAILABILITY */}
            <div className="mt-4 flex items-center justify-between">
              <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-500/[0.08] px-2.5 py-1 text-[9px] font-medium text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_7px_rgba(52,211,153,0.8)]" />
                Available for work
              </span>

              <div className="flex items-center gap-1 text-[10px] text-gray-400">
                <MapPin size={11} />
                {freelancer.location}
              </div>
            </div>

            {/* RATING AND PROJECTS */}
            <div className="grid grid-cols-2">
            <div className="group relative snap-start overflow-hidden rounded-xl  p-2 transition-all duration-300 hover:-translate-y-1 hover:border-white/30">  
              <div className="flex items-center gap-1.5">
                  <Star
                    size={13}
                    className="fill-amber-400 text-amber-400"
                  />
                  <span className="text-sm font-bold text-white">
                    {freelancer.rating}
                  </span>
                </div>
                <p className="mt-1 text-[9px] text-gray-500">
                  {freelancer.reviews} Reviews
                </p>
              </div>

<div className="group relative snap-start overflow-hidden rounded-xl  p-2 transition-all duration-300 hover:-translate-y-1 hover:border-white/30">  
                <div className="flex items-center gap-1.5">
                  <BriefcaseBusiness size={13} className="text-blue-400" />
                  <span className="text-sm font-bold text-white">
                    {freelancer.projects}
                  </span>
                </div>
                <p className="mt-1 text-[9px] text-gray-500">
                  Projects Done
                </p>
              </div>
            </div>

            {/* SKILLS */}
            <div className="mt-4">
              <p className="mb-2 text-[9px] font-semibold uppercase tracking-wider text-gray-500">
                Top Skills
              </p>

              <div className="flex flex-wrap gap-1.5">
                {freelancer.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-blue-400/15 bg-blue-500/[0.07] px-2 py-1 text-[9px] text-blue-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* FOOTER */}
            <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4">
              <div>
                <p className="text-[9px] text-gray-500">Hourly Rate</p>
                <p className="mt-0.5 text-lg font-bold text-white">
                  {freelancer.rate}
                  <span className="text-[10px] font-normal text-gray-500">
                    {" "}
                    / hr
                  </span>
                </p>
              </div>

              <Link
                to={`/freelancers/${freelancer.id}`}
                className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 px-3 py-2.5 text-[10px] font-semibold text-white shadow-lg shadow-blue-900/20 transition hover:brightness-110"
              >
                View Profile
                <ArrowUpRight size={12} />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* SCROLL HINT */}
      <p className="mt-1 text-center text-[9px] tracking-widest text-gray-600">
        DISCOVER MORE TALENT BY SCROLLING →
      </p>
    </section>
  );
}

export default FeaturedFreelancers;