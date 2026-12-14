import { Link } from "react-router-dom";

function About() {
  const features = [
    {
      number: "01",
      title: "Freelance Opportunities",
      description:
        "Freelancers can explore a variety of projects based on their skills, interests and experience. Clients can publish opportunities and connect with suitable professionals.",
    },
    {
      number: "02",
      title: "Transparent Bidding",
      description:
        "Freelancers can submit proposals with their expected budget, delivery time and project approach. Clients can review and compare proposals before making a decision.",
    },
    {
      number: "03",
      title: "Project Management",
      description:
        "Manage projects through organized workflows, track progress, coordinate deliverables and keep project activities in one place.",
    },
    {
      number: "04",
      title: "Payment Management",
      description:
        "A structured payment workflow aims to make project transactions more transparent, with payment status tracking throughout the project.",
    },
    {
      number: "05",
      title: "AI-Based Matching",
      description:
        "Skill-based recommendations can help clients discover relevant freelancers and help freelancers find projects that match their expertise.",
    },
    {
      number: "06",
      title: "Ratings & Reviews",
      description:
        "Clients and freelancers can share feedback after project completion, helping build professional credibility and trust.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Create an Account",
      description:
        "Register as a client or freelancer and complete your profile with the relevant information.",
    },
    {
      number: "02",
      title: "Discover Opportunities",
      description:
        "Clients publish projects, while freelancers explore available opportunities and find suitable work.",
    },
    {
      number: "03",
      title: "Submit & Select Proposals",
      description:
        "Freelancers submit proposals, and clients compare bids to select the right professional.",
    },
    {
      number: "04",
      title: "Collaborate & Complete",
      description:
        "Work together, manage project progress, complete deliverables and share feedback.",
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050509] px-4 pb-20 pt-28 text-white">
      {/* Background Glow */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-40 top-10 h-[450px] w-[450px] rounded-full bg-blue-700/20 blur-[150px]" />
        <div className="absolute -right-40 top-[40%] h-[450px] w-[450px] rounded-full bg-indigo-700/20 blur-[150px]" />
        <div className="absolute bottom-0 left-1/3 h-[350px] w-[350px] rounded-full bg-blue-500/10 blur-[150px]" />
      </div>

      {/* Grid */}
      <div
        className="pointer-events-none fixed inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(180,180,195,0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(180,180,195,0.15) 1px, transparent 1px)
          `,
          backgroundSize: "35px 35px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 85%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1100px]">
        {/* HERO */}

        {/* WHO WE ARE */}
        <section className="mt-12 grid items-center gap-8 md:grid-cols-2">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[3px] text-blue-400">
              Who We Are
            </p>

            <h2 className="mt-3 text-3xl font-bold">
              More Than Just a
              <span className="block bg-gradient-to-r from-blue-400 to-indigo-600 bg-clip-text text-transparent">
                Freelance Platform.
              </span>
            </h2>

            <p className="mt-5 text-xs leading-7 text-gray-400">
              FreelanceGo brings clients and freelancers together in a shared
              digital workspace. It provides a structured environment where
              businesses can find professionals and freelancers can discover
              projects that match their capabilities.
            </p>

            <p className="mt-4 text-xs leading-7 text-gray-400">
              From creating a project and submitting proposals to managing
              deliverables and collecting feedback, our goal is to make the
              entire freelance journey simpler and more organized.
            </p>
          </div>

          {/* Mission & Vision */}
          <div className="relative overflow-hidden rounded-2xl border border-blue-400/20 bg-gradient-to-br from-[#101d3b]/90 to-[#0b1020]/90 p-8 shadow-[0_0_40px_rgba(37,99,235,0.10)] backdrop-blur-xl">
            <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-blue-500/20 blur-[80px]" />

            <div className="relative">
              <p className="text-[10px] font-semibold uppercase tracking-[2px] text-blue-400">
                01 / Our Mission
              </p>

              <h3 className="mt-3 text-xl font-bold">
                Making Collaboration Easier.
              </h3>

              <p className="mt-3 text-xs leading-7 text-gray-400">
                Our mission is to create an accessible freelance marketplace
                where businesses can connect with the right professionals and
                freelancers can turn their skills into meaningful opportunities.
              </p>

              <div className="my-7 h-px bg-gradient-to-r from-blue-400/40 to-transparent" />

              <p className="text-[10px] font-semibold uppercase tracking-[2px] text-blue-400">
                02 / Our Vision
              </p>

              <h3 className="mt-3 text-xl font-bold">
                Building Better Opportunities.
              </h3>

              <p className="mt-3 text-xs leading-7 text-gray-400">
                We envision a collaborative digital ecosystem where talent,
                creativity and businesses come together to create valuable
                professional relationships.
              </p>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="mt-28">
          <div className="text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[3px] text-blue-400">
              Platform Capabilities
            </p>

            <h2 className="mt-3 text-3xl font-bold">
              What FreelanceGo
              <span className="block bg-gradient-to-r from-blue-400 to-indigo-600 bg-clip-text text-transparent">
                Brings to You.
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-xs leading-6 text-gray-400">
              A collection of features designed to support every stage of the
              freelance collaboration process.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.number}
                className="group rounded-xl border border-blue-400/15 bg-[#101a35]/60 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-[#142044]/80 hover:shadow-lg hover:shadow-blue-950/30"
              >
                <p className="text-3xl font-bold text-blue-400/50 transition group-hover:text-blue-400">
                  {feature.number}
                </p>

                <h3 className="mt-5 text-sm font-semibold text-white">
                  {feature.title}
                </h3>

                <p className="mt-3 text-[11px] leading-6 text-gray-400">
                  {feature.description}
                </p>

                <div className="mt-5 h-px w-10 bg-blue-400/40 transition-all duration-300 group-hover:w-20" />
              </div>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="mt-28">
          <div className="text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[3px] text-blue-400">
              Our Process
            </p>

            <h2 className="mt-3 text-3xl font-bold">How FreelanceGo Works</h2>

            <p className="mx-auto mt-4 max-w-xl text-xs leading-6 text-gray-400">
              A simple process that takes you from registration to successful
              project collaboration.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:border-blue-400/30 hover:bg-blue-500/[0.05]"
              >
                <p className="text-3xl font-bold text-blue-400/60">
                  {step.number}
                </p>

                <h3 className="mt-5 text-sm font-semibold">{step.title}</h3>

                <p className="mt-3 text-[11px] leading-6 text-gray-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* WHY FREELANCEGO */}
        <section className="mt-28 rounded-2xl border border-blue-400/20 bg-gradient-to-r from-[#101d3b]/90 to-[#101225]/90 p-8 text-center shadow-[0_0_40px_rgba(37,99,235,0.08)] md:p-12">
          <p className="text-[10px] font-semibold uppercase tracking-[3px] text-blue-400">
            The FreelanceGo Difference
          </p>

          <h2 className="mt-4 text-2xl font-bold md:text-3xl">
            Great Work Starts With
            <span className="block bg-gradient-to-r from-blue-400 to-indigo-600 bg-clip-text text-transparent">
              Great Connections.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-xs leading-7 text-gray-400">
            We believe that successful projects begin with the right people
            working together. FreelanceGo aims to provide a structured
            environment that makes discovering talent, managing work and
            building professional relationships easier.
          </p>

          <Link
            to="/register"
            className="mt-8 inline-flex rounded-full bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-700 px-7 py-3 text-xs font-semibold shadow-lg shadow-blue-900/30 transition hover:-translate-y-1 hover:shadow-blue-500/30"
          >
            Get Started Today →
          </Link>
        </section>
      </div>
    </main>
  );
}

export default About;
