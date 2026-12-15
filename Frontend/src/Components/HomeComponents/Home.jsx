import SocialLinks from "./SocialLinks";
import ProjectCard from "./ProjectCard";
import ClientReview from "./ClientReview";
import Laptop from "./img/laptop.png";
import Mobile from "./img/Mobile.png";
import AIMatchingBanner from "./AIMatchingBanner";
import Contact from "../../Pages/Contact";
import FeaturedFreelancers from "./FeaturedFreelancers";
function Home() {
  const projects = [
    {
      category: "Development",
      posted: "2h ago",
      title: "React Dashboard Development",
      description:
        "Build a modern analytics dashboard with React and interactive charts.",
      skills: ["React.js", "Tailwind CSS", "JavaScript", "REST API"],
      budget: "$1,200",
      duration: "15 Days",
      proposals: 12,
    },
    {
      category: "UI/UX Design",
      posted: "1d ago",
      title: "E-commerce Website Design",
      description:
        "Design a premium online shopping experience with modern UI.",
      skills: ["Figma", "UI Design", "Prototyping"],
      budget: "$850",
      duration: "10 Days",
      proposals: 8,
    },
    {
      category: "Backend",
      posted: "3h ago",
      title: "Spring Boot REST API",
      description: "Develop secure REST APIs using Spring Boot and MySQL.",
      skills: ["Java", "Spring Boot", "MySQL", "Hibernate"],
      budget: "$950",
      duration: "20 Days",
      proposals: 6,
    },
    {
      category: "Mobile App",
      posted: "5h ago",
      title: "Food Delivery Application",
      description: "Build a cross-platform app with live order tracking.",
      skills: ["React Native", "Node.js", "MongoDB"],
      budget: "$2,000",
      duration: "30 Days",
      proposals: 15,
    },
  ];
  return (
    <main className="min-h-screen overflow-hidden bg-[#050509] text-white">
      {/* Background Glow */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -top-40 right-10 h-[550px] w-[550px] rounded-full bg-[#0C07A3]/25 blur-[150px]" />
        <div className="absolute bottom-0 left-0 h-[350px] w-[350px] rounded-full bg-blue-700/15 blur-[140px]" />
      </div>

      <div className="pointer-events-none fixed inset-0 z-[3] overflow-hidden">
        <div className="relative mx-auto h-full w-full max-w-[950px]">
          <span className="absolute left-[12%] top-[20%] h-[2px] w-[2px] animate-pulse rounded-full bg-blue-300" />

          <span className="absolute left-[25%] top-[65%] h-[2px] w-[2px] animate-pulse rounded-full bg-white/70" />

          <span className="absolute left-[75%] top-[25%] h-[2px] w-[2px] animate-pulse rounded-full bg-blue-400" />

          <span className="absolute left-[85%] top-[70%] h-[2px] w-[2px] animate-pulse rounded-full bg-blue-300" />

          <span className="absolute left-[50%] top-[15%] h-[2px] w-[2px] animate-pulse rounded-full bg-white/60" />

          <span className="absolute left-[65%] top-[80%] h-[2px] w-[2px] animate-pulse rounded-full bg-blue-400" />

          <span className="absolute left-[8%] top-[85%] h-[2px] w-[2px] animate-pulse rounded-full bg-blue-300" />

          <span className="absolute left-[92%] top-[40%] h-[2px] w-[2px] animate-pulse rounded-full bg-white/70" />
        </div>
      </div>

      {/* Hero Section - Left Aligned */}

      {/* Hero Section */}
      <section className="relative z-10 mx-auto flex min-h-[600px] w-full max-w-[1100px] items-center px-4 pt-20 lg:px-2">
        <div className="grid w-full grid-cols-1 items-center gap-10 md:grid-cols-2">
          {/* LEFT CONTENT */}
          <div className="relative z-10 max-w-[570px]">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[3px] text-blue-400">
              The Next Generation of Freelancing
            </p>

            <h1 className="text-4xl font-bold leading-[1.15] tracking-tight md:text-5xl">
              Work without
              <br />
              <span className="animate-gradient bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-700 bg-[length:200%_auto] bg-clip-text text-transparent">
                boundaries.
              </span>
              <br />
              Earn without limits.
            </h1>

            <p className="mt-5 max-w-md text-[12px] leading-7 text-gray-400">
              Connect with talented professionals, discover exciting
              opportunities and turn your ideas into reality. Every project
              deserves a better beginning.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button className="rounded-full bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-700 px-5 py-3 text-[12px] font-semibold shadow-xl shadow-blue-900/40 transition duration-300 hover:-translate-y-1 hover:shadow-blue-500/30">
                Explore Projects
              </button>

              <button className="rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-[13px] font-semibold backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-blue-400/50 hover:bg-white/10">
                Hire Talent
              </button>
            </div>

            <SocialLinks />
          </div>

          {/* RIGHT IMAGE SECTION */}
          <div className="relative flex min-h-[500px] items-center justify-center">
            <div className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/30 blur-[120px]" />
            <div className="absolute left-10 top-10 h-[200px] w-[200px] rounded-full bg-white/10 blur-[100px]" />

            <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2">
              <div className="absolute inset-0 animate-[spin_25s_linear_infinite] rounded-full border border-blue-400/25 shadow-[0_0_25px_rgba(59,130,246,0.15)]">
                <div className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-blue-300 shadow-[0_0_20px_6px_rgba(59,130,246,0.8)]" />
              </div>
              <div className="absolute inset-[35px] animate-[spin_18s_linear_infinite_reverse] rounded-full border border-blue-300/30 shadow-[0_0_25px_rgba(59,130,246,0.2)]">
                <div className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-white shadow-[0_0_20px_6px_rgba(255,255,255,0.7)]" />
              </div>
              <div className="absolute inset-[75px] animate-[spin_12s_linear_infinite] rounded-full border border-white/15">
                <div className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-indigo-300 shadow-[0_0_18px_5px_rgba(129,140,248,0.8)]" />
              </div>
            </div>

            <div className="pointer-events-none absolute bottom-[55px] left-1/2 z-[5] h-[45px] w-[75%] -translate-x-1/2 rounded-full bg-white/[0.08] blur-[45px]" />
            <div className="pointer-events-none absolute bottom-[40px] left-1/2 z-[4] h-[35px] w-[95%] -translate-x-1/2 rounded-full bg-blue-400/[0.16] blur-[40px]" />

            {/* Laptop */}
            <img
              src={Laptop}
              alt="Laptop"
              className="relative z-10 w-full max-w-[700px] scale-110 object-contain drop-shadow-[0_0_40px_rgba(59,130,246,0.35)] animate-[float_6s_ease-in-out_infinite]"
            />

            {/* Mobile */}
            <img
              src={Mobile}
              alt="Mobile"
              className="absolute -left-40 top-5 z-20 w-full max-w-[450px] object-contain drop-shadow-[0_0_30px_rgba(255,255,255,0.30)] animate-[float_5s_ease-in-out_infinite]"
            />
          </div>
        </div>
      </section>

      <section
        id="about"
        className="relative z-10 mx-auto w-full max-w-[1100px] items-center border-y border-white/10 bg-white/[0.02]"
      >
        <div className="mx-auto max-w-[1100px] px-8 py-12 text-center lg:px-12">
          <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500">
            A smarter way to collaborate
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-x-12 gap-y-5 text-base font-semibold text-gray-500 md:text-lg">
            <span className="transition hover:text-white">Designers</span>
            <span className="transition hover:text-white">Developers</span>
            <span className="transition hover:text-white">Creators</span>
            <span className="transition hover:text-white">Startups</span>
            <span className="transition hover:text-white">Businesses</span>
          </div>
        </div>
      </section>

      {/* Available Projects Section */}
      <section
        id="projects"
        className="relative z-10 mx-auto w-full max-w-[1100px] px-4 py-16"
      >
        <div className="mb-8 text-left">
          <p className="text-xs uppercase tracking-[0.3em] text-blue-400">
            Explore opportunities
          </p>

          <h2 className="mt-3 text-2xl font-bold">
            Available{" "}
            <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-700 bg-clip-text text-transparent">
              Projects.
            </span>
          </h2>
        </div>

        <div className="flex gap-5 overflow-x-auto pb-5 pt-1 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex gap-5 overflow-x-auto pb-5 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {projects.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>
        </div>

        {/* View More Button - Center */}
        <div className="mt-2 flex justify-center">
          <a
            href="/projects"
            className="rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-blue-400/60 hover:bg-blue-500/20 hover:shadow-lg hover:shadow-blue-900/30"
          >
            View More →
          </a>
        </div>
      </section>
      <FeaturedFreelancers/>
      <ClientReview />
      <AIMatchingBanner />
      <Contact />
    </main>
  );
}

export default Home;
