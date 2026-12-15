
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
  Clock3,
  CheckCircle2,
  CircleUserRound,
  Menu,
  X,
  Users,
  CreditCard,
  Plus,
} from "lucide-react";

function ClientNavbar() {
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

      <div className="relative flex w-full max-w-[1100px] items-center justify-between rounded-[5px] border border-white/10 bg-[#101225]/90 px-3 py-3 shadow-lg shadow-black/20 backdrop-blur-xl lg:px-5">

        {/* LOGO */}
        <Link
          to="/client/dashboard"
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
            to="/client/dashboard"
            className="flex items-center gap-2 transition hover:text-blue-300"
          >
            <LayoutDashboard size={16} className="text-blue-400" />
            Dashboard
          </Link>

          {/* MY PROJECTS */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("projects")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              onClick={() => toggleDropdown("projects")}
              className="flex items-center gap-2 transition hover:text-blue-300"
            >
              <BriefcaseBusiness size={16} className="text-blue-400" />
              My Projects

              <ChevronDown
                size={13}
                className={`transition-transform ${
                  activeDropdown === "projects" ? "rotate-180" : ""
                }`}
              />
            </button>

            {activeDropdown === "projects" && (
              <div className={dropdownClass}>
                <p className="px-3 py-2 text-[9px] font-semibold uppercase tracking-[2px] text-blue-400">
                  Manage Projects
                </p>

                {menuItem("Post a New Project", "/client/post-project", Plus)}
                {menuItem("All My Projects", "/client/all-projects", FolderKanban)}
              </div>
            )}
          </div>

          {/* FIND FREELANCERS */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("freelancers")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              onClick={() => toggleDropdown("freelancers")}
              className="flex items-center gap-2 transition hover:text-blue-300"
            >
              <Users size={16} className="text-blue-400" />
              Find Talent

              <ChevronDown
                size={13}
                className={`transition-transform ${
                  activeDropdown === "freelancers" ? "rotate-180" : ""
                }`}
              />
            </button>

            {activeDropdown === "freelancers" && (
              <div className={dropdownClass}>
                <p className="px-3 py-2 text-[9px] font-semibold uppercase tracking-[2px] text-blue-400">
                  Discover Talent
                </p>

                {menuItem("Browse Freelancers", "/client/browse-freelancer", Search)}
                {menuItem("Saved Freelancers", "/client/saved-freelancers", Bookmark)}
              </div>
            )}
          </div>

          {/* WORK */}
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

                {menuItem("My Contracts", "/client/contracts", FileText)}
          
                {menuItem("Payments & Escrow", "/client/payments", Wallet)}
                {menuItem("Payment History", "/client/payment-history", CreditCard)}
              </div>
            )}
          </div>

          {/* PROPOSALS */}
          <Link
            to="/client/proposals"
            className="flex items-center gap-2 transition hover:text-blue-300"
          >
            <FileText size={16} className="text-blue-400" />
            Proposals
          </Link>

          {/* MESSAGES */}
          <Link
            to="/client/messages"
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

              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-blue-400 ring-2 ring-[#101225]" />
            </button>

            {activeDropdown === "notifications" && (
              <div className={dropdownClass}>

                <div className="flex items-center justify-between px-3 py-2">
                  <p className="text-sm font-semibold text-white">
                    Notifications
                  </p>

                  <Link
                    to="/client/notifications"
                    onClick={closeMenus}
                    className="text-[10px] text-blue-400 hover:text-blue-300"
                  >
                    View all
                  </Link>
                </div>

                <div className="border-t border-white/10 p-3 transition hover:bg-blue-500/5">
                  <div className="flex items-start gap-3">
                    <FileText size={16} className="mt-1 text-blue-400" />
                    <div>
                      <p className="text-xs text-gray-200">
                        New proposal received
                      </p>
                      <p className="mt-1 text-[10px] text-gray-500">
                        Sample notification
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/10 p-3 transition hover:bg-blue-500/5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="mt-1 text-blue-400" />
                    <div>
                      <p className="text-xs text-gray-200">
                        Milestone submitted
                      </p>
                      <p className="mt-1 text-[10px] text-gray-500">
                        Sample notification
                      </p>
                    </div>
                  </div>
                </div>

                <Link
                  to="/client/notifications"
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

              <span className="hidden text-xs text-gray-200 sm:block">
                Client
              </span>

              <ChevronDown size={12} className="text-blue-300" />
            </button>

            {activeDropdown === "profile" && (
              <div className={dropdownClass}>
                <p className="px-3 py-2 text-[9px] font-semibold uppercase tracking-[2px] text-blue-400">
                  My Account
                </p>

                {menuItem("My Profile", "/client/profile", CircleUserRound)}
                {menuItem("Edit Profile", "/client/edit-profile", UserRound)}
                {menuItem("Account Settings", "/client/settings", Settings)}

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
                to="/client/dashboard"
                onClick={closeMenus}
                className={linkClass}
              >
                <span className="flex items-center gap-3">
                  <LayoutDashboard size={16} className="text-blue-400" />
                  Dashboard
                </span>
              </Link>

              <p className="px-3 pt-3 text-[9px] font-semibold uppercase tracking-[2px] text-blue-400">
                My Projects
              </p>

              {menuItem("Post a New Project", "/client/post-project", Plus)}
              {menuItem("All My Projects", "/client/projects", FolderKanban)}
              {menuItem("Active Projects", "/client/active-projects", Clock3)}
              {menuItem("Completed Projects", "/client/completed-projects", CheckCircle2)}

              <p className="px-3 pt-3 text-[9px] font-semibold uppercase tracking-[2px] text-blue-400">
                Find Talent
              </p>

              {menuItem("Browse Freelancers", "/client/freelancers", Search)}
              {menuItem("Saved Freelancers", "/client/saved-freelancers", Bookmark)}
              {menuItem("Proposals", "/client/proposals", FileText)}

              <p className="px-3 pt-3 text-[9px] font-semibold uppercase tracking-[2px] text-blue-400">
                My Work
              </p>

              {menuItem("My Contracts", "/client/contracts", FileText)}
                {menuItem("Payments & Escrow", "/client/payment-escrow", Wallet)}
              {menuItem("Payment History", "/client/payment-history", CreditCard)}

              <p className="px-3 pt-3 text-[9px] font-semibold uppercase tracking-[2px] text-blue-400">
                Communication
              </p>

              {menuItem("Messages", "/client/messages", MessageCircle)}
              {menuItem("Notifications", "/client/notifications", Bell)}

              <p className="px-3 pt-3 text-[9px] font-semibold uppercase tracking-[2px] text-blue-400">
                Account
              </p>

              {menuItem("My Profile", "/client/profile", CircleUserRound)}
              {menuItem("Edit Profile", "/client/edit-profile", UserRound)}
              {menuItem("Settings", "/client/settings", Settings)}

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

export default ClientNavbar;
