
import { useState } from "react";
import { Link } from "react-router-dom";

function Register() {
  const [role, setRole] = useState("FREELANCER");
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    skills: "",
    experience: "",
    hourlyRate: "",
    bio: "",
    companyName: "",
    industry: "",
    companyWebsite: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const commonData = {
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      role,
    };

    const registrationData =
      role === "FREELANCER"
        ? {
            ...commonData,
            skills: formData.skills,
            experience: formData.experience,
            hourlyRate: formData.hourlyRate,
            bio: formData.bio,
          }
        : {
            ...commonData,
            companyName: formData.companyName,
            industry: formData.industry,
            companyWebsite: formData.companyWebsite,
          };

    console.log("Registration Data:", registrationData);
  };

  const inputClass =
    "w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2.5 text-[14px] text-white outline-none transition placeholder:text-gray-600 focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/10";

  const labelClass =
    "mb-1.5 block text-[13px] font-medium text-gray-300";

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-x-hidden bg-[#050509] px-4 py-24 text-white">

      {/* Background */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-40 top-0 h-[450px] w-[450px] rounded-full bg-blue-700/20 blur-[150px]" />
        <div className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-indigo-700/20 blur-[150px]" />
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

      {/* Registration Card */}
      <div className="relative z-10 my-auto w-full max-w-[1050px]">

        <div className="rounded-2xl border border-blue-400/20 bg-[#0c1225]/90 p-5 shadow-[0_0_60px_rgba(37,99,235,0.12)] backdrop-blur-2xl sm:p-7">

          {/* Heading */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[3px] text-blue-400">
                Join Our Community
              </p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight">
                Create Account
              </h1>
              <p className="mt-1 text-[10px] text-gray-500">
                Get started with FreelanceGo today.
              </p>
            </div>

           {/* Role Selection */}
            <div className="w-full sm:w-[230px] font-outfit">
                <label className={labelClass}>
                Register as
                </label>
            <div className="grid grid-cols-2 gap-2">
                <button
                type="button"
                onClick={() => setRole("FREELANCER")}
                className={`rounded-lg px-3 py-2.5 text-xs font-semibold transition-all duration-300 font-outfit ${
                    role === "FREELANCER"
                    ? " bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-[0_0_15px_rgba(59,130,246,0.12)]"
                    : " bg-gray-100/10 text-white/80  hover:border-blue-400/30 hover:text-white"
                }`}
                >
                Freelancer
                </button>

                <button
                type="button"
                onClick={() => setRole("CLIENT")}
                className={`rounded-lg px-3 py-2.5 text-xs font-semibold transition-all duration-300 font-poppins ${
                    role === "CLIENT"
                    ? " bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-[0_0_15px_rgba(59,130,246,0.12)]"
                    : " bg-gray-100/10 text-white/80  hover:border-blue-400/30 hover:text-white"
                }`}
                >
                Client
                </button>
            </div>
            </div>
          </div>

          <form onSubmit={handleRegister} className="space-y-4 font-outfit ">

            {/* Common Fields */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

              <div>
                <label className={labelClass}>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  required
                  className={inputClass}
                />
              </div>

            </div>

            {/* Freelancer Fields */}
            {role === "FREELANCER" && (
              <>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

                  <div>
                    <label className={labelClass}>Skills</label>
                    <input
                      type="text"
                      name="skills"
                      value={formData.skills}
                      onChange={handleChange}
                      placeholder="React, Java, Spring Boot"
                      required
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Experience</label>
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      required
                      className={inputClass}
                    >
                      <option value="" className="bg-[#0c1225]">
                        Select experience
                      </option>
                      <option value="Fresher" className="bg-[#0c1225]">Fresher</option>
                      <option value="1-2 Years" className="bg-[#0c1225]">1-2 Years</option>
                      <option value="3-5 Years" className="bg-[#0c1225]">3-5 Years</option>
                      <option value="5+ Years" className="bg-[#0c1225]">5+ Years</option>
                    </select>
                  </div>

                 {/* Resume Upload */}
<div>
  <label className={labelClass}>Upload Resume</label>

  <input
    type="file"
    name="resume"
    accept=".pdf,.doc,.docx"
    onChange={(e) =>
      setFormData({
        ...formData,
        resume: e.target.files[0],
      })
    }
    required
    className={`${inputClass} file:mr-3 file:rounded-md file:border-0 file:bg-blue-500/20 file:px-3 file:py-1.5 file:text-[10px] file:font-semibold file:text-blue-300`}
  />

  <p className="mt-1 text-[9px] text-gray-500">
    Accepted formats: PDF, DOC, DOCX
  </p>
</div>

                </div>

                <div>
                  <label className={labelClass}>Professional Bio</label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    placeholder="Tell clients about your skills and experience..."
                    rows="2"
                    required
                    className={`${inputClass} resize-none`}
                  />
                </div>
              </>
            )}

            {/* Client Fields */}
            {role === "CLIENT" && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

                <div>
                  <label className={labelClass}>Company Name</label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder="Company name"
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Industry</label>
                  <select
                    name="industry"
                    value={formData.industry}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  >
                    <option value="" className="bg-[#0c1225]">
                      Select industry
                    </option>
                    <option value="IT & Software" className="bg-[#0c1225]">IT & Software</option>
                    <option value="E-commerce" className="bg-[#0c1225]">E-commerce</option>
                    <option value="Education" className="bg-[#0c1225]">Education</option>
                    <option value="Healthcare" className="bg-[#0c1225]">Healthcare</option>
                    <option value="Finance" className="bg-[#0c1225]">Finance</option>
                    <option value="Other" className="bg-[#0c1225]">Other</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Company Website (Optional)</label>
                  <input
                    type="url"
                    name="companyWebsite"
                    value={formData.companyWebsite}
                    onChange={handleChange}
                    placeholder="https://example.com"
                    className={inputClass}
                  />
                </div>

              </div>
            )}

            {/* Password Fields */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

              <div>
                <label className={labelClass}>Password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Minimum 8 characters"
                  minLength="8"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Confirm Password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  minLength="8"
                  required
                  className={inputClass}
                />
              </div>

            </div>

            {/* Checkboxes */}
            <div className="flex flex-wrap items-center justify-between gap-3">

              <label className="flex cursor-pointer items-center gap-2 text-[10px] text-gray-400">
                <input
                  type="checkbox"
                  checked={showPassword}
                  onChange={(e) => setShowPassword(e.target.checked)}
                  className="accent-blue-500"
                />
                Show passwords
              </label>

              <label className="flex cursor-pointer items-center gap-2 text-[10px] text-gray-400">
                <input
                  type="checkbox"
                  required
                  className="accent-blue-500"
                />
                I agree to the Terms of Service and Privacy Policy.
              </label>

            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-[25%] rounded-lg bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-700 py-3 text-xs font-semibold text-white shadow-lg shadow-blue-900/30 transition duration-300 hover:-translate-y-0.5 hover:shadow-blue-500/30"
            >
              Create {role === "FREELANCER" ? "Freelancer" : "Client"} Account →
            </button>

          </form>

          {/* Login */}
          <div className="mt-5 border-t border-white/10 pt-4 text-center">
            <p className="text-[13px] text-gray-400">
              Already have an account?
              <Link
                to="/login"
                className="ml-1 font-semibold text-blue-400 transition hover:text-blue-300"
              >
                Login
              </Link>
            </p>
          </div>

        </div>

      

      </div>
      
    </main>
  );
}

export default Register;
