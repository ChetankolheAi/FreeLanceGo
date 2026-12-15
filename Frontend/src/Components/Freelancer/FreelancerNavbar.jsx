
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  BriefcaseBusiness,
  FolderKanban,
  MessageCircle,
  Bell,
  UserRound,
  ChevronDown,
  Search,
  Bookmark,
  FileText,
  Wallet,
  Settings,
  LogOut,
  Sparkles,

  CircleUserRound,
  Menu,
  X,
} from "lucide-react";

function FreelancerNavbar() {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = useNavigate();

  const dropdownClass =
    "absolute right-0 top-full mt-4 w-60 rounded-xl border border-blue-400/20 bg-[#0c1225]/95 p-2 shadow-[0_10px_40px_rgba(0,0,0,0.5)] backdrop-blur-2xl";

  const linkClass =
    "group flex items-center justify-between rounded-lg px-3 py-2.5 text-xs text-gray-300 transition-all duration-200 hover:bg-blue-500/10 hover:pl-4 hover:text-blue-300";

  const toggleDropdown = (name) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  const closeMenus = () => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  };

  const menuItem = (label, path, Icon) => (
    <Link
      to={path}
      className={linkClass}
      onClick={closeMenus}
    >
      <span className="flex items-center gap-3">
        <Icon size={15} className="text-blue-400" />
        {label}
      </span>

      <span className="text-blue-400 opacity-0 transition group-hover:opacity-100">
        →
      </span>
    </Link>
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    closeMenus();
    navigate("/login");
  };

  return (
    <nav className="fixed left-0 top-0 z-[9999] flex w-full justify-center px-2 py-3">

      <div className="relative flex w-full max-w-[1100px] items-center justify-between rounded-xl border border-white/10 bg-[#101225]/90 px-3 py-3 shadow-lg shadow-black/20 backdrop-blur-xl lg:px-5">

        {/* LOGO */}
        <Link
          to="/freelancer/dashboard"
          onClick={closeMenus}
          className="shrink-0 text-xl font-bold tracking-tight text-white"
        >
          Freelance
          <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-700 bg-clip-text text-transparent">
            Go
          </span>
          <strong className="text-gray-500">.</strong>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-5 px-2 font-outfit text-[13px] text-gray-300 xl:flex">

          {/* DASHBOARD */}
          <Link
            to="/freelancer/Dashboard"
            className="flex items-center gap-2 transition hover:text-blue-300"
          >
            <LayoutDashboard size={16} className="text-blue-400" />
            Dashboard
          </Link>

          {/* OPPORTUNITIES */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("opportunities")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              onClick={() => toggleDropdown("opportunities")}
              className="flex items-center gap-2 transition hover:text-blue-300"
            >
              <BriefcaseBusiness size={16} className="text-blue-400" />
              Opportunities

              <ChevronDown
                size={13}
                className={`transition-transform ${
                  activeDropdown === "opportunities" ? "rotate-180" : ""
                }`}
              />
            </button>

            {activeDropdown === "opportunities" && (
              <div className={dropdownClass}>
                <p className="px-3 py-2 text-[9px] font-semibold uppercase tracking-[2px] text-blue-400">
                  Discover Work
                </p>

                {menuItem("Browse Projects", "/freelancer/browse-projects", Search)}
                {menuItem("Recommended Projects", "/freelancer/RecommendedProjects", Sparkles)}
                {menuItem("Saved Projects", "/freelancer/saved-projects", Bookmark)}
                {menuItem("My Proposals", "/freelancer/proposals", FileText)}
              </div>
            )}
          </div>

          {/* MY WORK */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("work")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              onClick={() => toggleDropdown("work")}
              className="flex items-center gap-2 transition hover:text-blue-300"
            >
              <FolderKanban size={16} className="text-blue-400" />
              My Work

              <ChevronDown
                size={13}
                className={`transition-transform ${
                  activeDropdown === "work" ? "rotate-180" : ""
                }`}
              />
            </button>

            {activeDropdown === "work" && (
              <div className={dropdownClass}>
                <p className="px-3 py-2 text-[9px] font-semibold uppercase tracking-[2px] text-blue-400">
                  Manage Work
                </p>

              {menuItem("My Contracts", "/freelancer/all-contracts", FileText)}
              {menuItem("All Projects", "/freelancer/all-projects", FolderKanban)}
              {menuItem("Earnings & Payments", "/freelancer/EarningsPayments", Wallet)}
              </div>
            )}
          </div>

          {/* MESSAGES */}
          <Link
            to="/freelancer/messages"
            className="flex items-center gap-2 transition hover:text-blue-300"
          >
            <MessageCircle size={16} className="text-blue-400" />
            Messages
          </Link>

        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-2 sm:gap-4">

          {/* NOTIFICATIONS */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("notifications")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              onClick={() => toggleDropdown("notifications")}
              className="relative rounded-lg p-2 text-gray-300 transition hover:bg-blue-500/10 hover:text-blue-300"
              aria-label="Notifications"
            >
              <Bell size={19} />

              {/* Notification indicator */}
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-blue-400 ring-2 ring-[#101225]" />
            </button>

            {activeDropdown === "notifications" && (
              <div className={dropdownClass}>

                <div className="flex items-center justify-between px-3 py-2">
                  <p className="text-sm font-semibold text-white">
                    Notifications
                  </p>

                  <Link
                    to="/freelancer/notifications"
                    onClick={closeMenus}
                    className="text-[10px] text-blue-400 hover:text-blue-300"
                  >
                    View all
                  </Link>
                </div>

                <div className="border-t border-white/10 p-3 transition hover:bg-blue-500/5">
                  <div className="flex items-start gap-3">
                    <BriefcaseBusiness size={16} className="mt-1 text-blue-400" />
                    <div>
                      <p className="text-xs text-gray-200">
                        New project recommendation
                      </p>
                      <p className="mt-1 text-[10px] text-gray-500">
                        Sample notification
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/10 p-3 transition hover:bg-blue-500/5">
                  <div className="flex items-start gap-3">
                    <MessageCircle size={16} className="mt-1 text-blue-400" />
                    <div>
                      <p className="text-xs text-gray-200">
                        You have a new message
                      </p>
                      <p className="mt-1 text-[10px] text-gray-500">
                        Sample notification
                      </p>
                    </div>
                  </div>
                </div>

                <Link
                  to="/freelancer/notifications"
                  onClick={closeMenus}
                  className="block rounded-lg px-3 py-2 text-center text-xs text-blue-400 hover:bg-blue-500/10"
                >
                  See all notifications →
                </Link>
              </div>
            )}
          </div>

          {/* PROFILE DROPDOWN */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("profile")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              onClick={() => toggleDropdown("profile")}
              className="flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 p-1.5 pr-3 transition hover:bg-blue-500/20"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-indigo-700 text-sm font-bold text-white">
                <UserRound size={17} />
              </div>

              <span className="hidden text-xs text-gray-200 sm:block font-outfit">
                Freelancer
              </span>

              <ChevronDown size={12} className="text-blue-300" />
            </button>

            {activeDropdown === "profile" && (
              <div className={`${dropdownClass} font-outfit1`}>
                <p className="px-3 py-2 text-[9px] font-semibold uppercase tracking-[2px] text-blue-400 font-outfit">
                  My Account
                </p>

                {menuItem("My Profile", "/freelancer/ProfilePage", CircleUserRound)}
                {menuItem("Edit Profile", "/freelancer/edit-profile", UserRound)}
                {menuItem("Account Settings", "/freelancer/settings", Settings)}

                <div className="my-2 border-t border-white/10" />

                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-xs text-gray-300 transition hover:bg-blue-500/10 hover:text-blue-300"
                >
                  <LogOut size={15} className="text-blue-400" />
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 text-gray-300 hover:bg-blue-500/10 hover:text-blue-300 xl:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

        </div>

        {/* MOBILE NAVIGATION */}
        {mobileMenuOpen && (
          <div className="absolute left-0 top-full mt-3 max-h-[80vh] w-full overflow-y-auto rounded-xl border border-blue-400/20 bg-[#0c1225]/98 p-4 shadow-2xl backdrop-blur-2xl xl:hidden">

            <div className="flex flex-col gap-2 font-outfit text-sm text-gray-300">

              <Link
                to="/freelancer/dashboard"
                onClick={closeMenus}
                className={linkClass}
              >
                <span className="flex items-center gap-3">
                  <LayoutDashboard size={16} className="text-blue-400" />
                  Dashboard
                </span>
              </Link>

              <p className="px-3 pt-3 text-[9px] font-semibold uppercase tracking-[2px] text-blue-400">
                Opportunities
              </p>

              {menuItem("Browse Projects", "/freelancer/projects", Search)}
              {menuItem("Recommended Projects", "/freelancer/recommended", Sparkles)}
              {menuItem("Saved Projects", "/freelancer/saved-projects", Bookmark)}
              {menuItem("My Proposals", "/freelancer/proposals", FileText)}

              <p className="px-3 pt-3 text-[9px] font-semibold uppercase tracking-[2px] text-blue-400">
                My Work
              </p>

              {menuItem("My Contracts", "/freelancer/all-contracts", FileText)}
              {menuItem("All Projects", "/freelancer/all-projects", FolderKanban)}
              {menuItem("Earnings & Payments", "/freelancer/EarningsPayments", Wallet)}

              <p className="px-3 pt-3 text-[9px] font-semibold uppercase tracking-[2px] text-blue-400">
                Communication
              </p>

              {menuItem("Messages", "/freelancer/messages", MessageCircle)}
              {menuItem("Notifications", "/freelancer/notifications", Bell)}

              <p className="px-3 pt-3 text-[9px] font-semibold uppercase tracking-[2px] text-blue-400">
                Account
              </p>

              {menuItem("My Profile", "/freelancer/profile", CircleUserRound)}
              {menuItem("Edit Profile", "/freelancer/edit-profile", UserRound)}
              {menuItem("Settings", "/freelancer/settings", Settings)}

              <button
                onClick={handleLogout}
                className="mt-2 flex items-center gap-3 rounded-lg border-t border-white/10 px-3 py-3 text-left text-xs text-gray-300 hover:bg-blue-500/10 hover:text-blue-300"
              >
                <LogOut size={15} className="text-blue-400" />
                Logout
              </button>

            </div>
          </div>
        )}

      </div>
    </nav>
  );
}

export default FreelancerNavbar;
