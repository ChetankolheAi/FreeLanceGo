
import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const dropdownClass =
    "absolute left-0 top-full mt-4 w-56 rounded-xl border border-blue-400/20 bg-[#0c1225]/95 p-2 shadow-[0_10px_40px_rgba(0,0,0,0.5)] backdrop-blur-2xl";

  const linkClass =
    "flex items-center justify-between rounded-lg px-3 py-2.5 text-xs text-gray-300 transition-all duration-200 hover:bg-blue-500/10 hover:pl-4 hover:text-blue-300";

  const menuItem = (label, path) => (
    <Link to={path} className={linkClass}>
      {label}
      <span className="text-blue-400 opacity-0 transition group-hover:opacity-100">
        →
      </span>
    </Link>
  );

  return (
    <nav className="fixed left-0 top-0 z-[9999] flex w-full justify-center px-2 py-3">
      <div className="flex w-full max-w-[1100px] items-center justify-between rounded-sm border border-white/10 bg-[#101225]/80 px-2 py-2 shadow-lg shadow-black/20 backdrop-blur-xl lg:px-4">

        {/* LOGO */}
        <Link to="/" className="text-xl font-bold tracking-tight text-white ">
          Freelance
          <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-700 bg-clip-text text-transparent">
            Go
          </span>
          <strong className="text-[16px] text-gray-500">.</strong>
        </Link>

        {/* NAVIGATION */}
        <div className="hidden items-center gap-7 px-3 py-2 text-[13px] text-gray-300 font-outfit md:flex">

          {/* EXPLORE */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("explore")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              onClick={() =>
                setActiveDropdown(
                  activeDropdown === "explore" ? null : "explore"
                )
              }
              className="flex items-center gap-1.5 transition hover:text-blue-300"
            >
              Explore
              <span className={`text-[10px] transition-transform ${activeDropdown === "explore" ? "rotate-180" : ""}`}>
                ▼
              </span>
            </button>

            {activeDropdown === "explore" && (
              <div className={`${dropdownClass} animate-in fade-in slide-in-from-top-2 duration-200`}>
                <p className="px-3 py-2 text-[9px] font-semibold uppercase tracking-[2px] text-blue-400">
                  Discover Work
                </p>

                {menuItem("Browse Projects", "/projects")}
                {menuItem("Project Categories", "/categories")}
                {menuItem("Featured Projects", "/featured-projects")}
                {menuItem("Recently Posted", "/recent-projects")}
              </div>
            )}
          </div>

          {/* FIND TALENT */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("talent")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              onClick={() =>
                setActiveDropdown(
                  activeDropdown === "talent" ? null : "talent"
                )
              }
              className="flex items-center gap-1.5 transition hover:text-blue-300"
            >
              Find Talent
              <span className={`text-[10px] transition-transform ${activeDropdown === "talent" ? "rotate-180" : ""}`}>
                ▼
              </span>
            </button>

            {activeDropdown === "talent" && (
              <div className={`${dropdownClass} animate-in fade-in slide-in-from-top-2 duration-200`}>
                <p className="px-3 py-2 text-[9px] font-semibold uppercase tracking-[2px] text-blue-400">
                  Hire Professionals
                </p>

                {menuItem("Browse Freelancers", "/freelancers")}
                {menuItem("Explore Skills", "/skills")}
                {menuItem("Top Freelancers", "/top-freelancers")}
                {menuItem("Post a Project", "/post-project")}
              </div>
            )}
          </div>

          {/* HOW IT WORKS */}
          <a
            href="/#how-it-works"
            className="transition hover:text-blue-300"
          >
            How It Works
          </a>

          {/* ABOUT */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("about")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              onClick={() =>
                setActiveDropdown(
                  activeDropdown === "about" ? null : "about"
                )
              }
              className="flex items-center gap-1.5 transition hover:text-blue-300"
            >
              About Us
              <span className={`text-[10px] transition-transform ${activeDropdown === "about" ? "rotate-180" : ""}`}>
                ▼
              </span>
            </button>

            {activeDropdown === "about" && (
              <div className={`${dropdownClass} animate-in fade-in slide-in-from-top-2 duration-200`}>
                <p className="px-3 py-2 text-[9px] font-semibold uppercase tracking-[2px] text-blue-400">
                  FreelanceGo
                </p>

                {menuItem("About Our Story", "/about")}
                {menuItem("Contact Us", "/contact")}
                {menuItem("Help Center", "/help")}
                {menuItem("Privacy Policy", "/privacy")}
              </div>
            )}
          </div>

        </div>

        {/* LOGIN / REGISTER */}
        <div className="flex items-center gap-2 font-outfit">

          <Link
            to="/login"
            className="hidden rounded-sm bg-white px-3 py-1.5 text-[13px] text-black transition hover:bg-gray-200 sm:block"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="hidden rounded-sm bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-700 px-3 py-1.5 text-[13px] text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/20 sm:block"
          >
            Register
          </Link>

        </div>
        {/* LOGIN / REGISTER
        <div className="flex items-center gap-2 font-outfit">

          <Link
            to="/login"
            className="hidden rounded-sm bg-white px-3 py-1.5 text-[13px] text-black transition hover:bg-gray-200 sm:block"
          >
            Profile
          </Link>

          <Link
            to="/register"
            className="hidden rounded-sm bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-700 px-3 py-1.5 text-[13px] text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/20 sm:block"
          >
            Logout 
          </Link>

        </div> */}

      </div>
    </nav>
  );
}

export default Navbar;
