
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  DollarSign,
  FileText,
  Lightbulb,
  Plus,
  X,
  Sparkles,
  UploadCloud,
  CalendarDays,
  IndianRupee,
  ShieldCheck,
  Eye,
  Code2,

  Layers3,
  Send,
} from "lucide-react";

const categories = [
  "Web Development",
  "Mobile App Development",
  "UI/UX Design",
  "Graphic Design",
  "Backend Development",
  "Frontend Development",
  "Full Stack Development",
  "Digital Marketing",
  "Content Writing",
  "Data Science",
  "Other",
];

const suggestedSkills = [
  "React",
  "Java",
  "Spring Boot",
  "JavaScript",
  "Python",
  "MySQL",
  "Node.js",
  "Figma",
  "Tailwind CSS",
  "MongoDB",
  "HTML",
  "CSS",
];

function FormLabel({ children, required }) {
  return (
    <label className="mb-2 block text-xs font-medium text-slate-300">
      {children}
      {required && <span className="ml-1 text-blue-400">*</span>}
    </label>
  );
}

function PostProject() {
//   const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    budgetType: "FIXED",
    minBudget: "",
    maxBudget: "",
    duration: "",
    experience: "Intermediate",
    deadline: "",
    deliveryType: "SINGLE_DELIVERY",
    additionalDetails: "",
  });

  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");
  const [attachmentName, setAttachmentName] = useState("");
  const [errors, setErrors] = useState({});
  const [showPreview, setShowPreview] = useState(false);

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  const addSkill = (value) => {
    const newSkill = value.trim();

    if (
      newSkill &&
      !skills.some((skill) => skill.toLowerCase() === newSkill.toLowerCase()) &&
      skills.length < 10
    ) {
      setSkills((prev) => [...prev, newSkill]);
    }

    setSkillInput("");
  };

  const removeSkill = (skillToRemove) => {
    setSkills((prev) =>
      prev.filter((skill) => skill !== skillToRemove)
    );
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Please enter a project title.";
    }

    if (!formData.category) {
      newErrors.category = "Please select a category.";
    }

    if (formData.description.trim().length < 30) {
      newErrors.description =
        "Description must contain at least 30 characters.";
    }

    if (skills.length === 0) {
      newErrors.skills = "Add at least one required skill.";
    }

    if (!formData.minBudget || Number(formData.minBudget) <= 0) {
      newErrors.minBudget = "Enter a valid minimum budget.";
    }

    if (!formData.maxBudget || Number(formData.maxBudget) <= 0) {
      newErrors.maxBudget = "Enter a valid maximum budget.";
    }

    if (
      formData.minBudget &&
      formData.maxBudget &&
      Number(formData.maxBudget) < Number(formData.minBudget)
    ) {
      newErrors.maxBudget = "Maximum budget must be greater than minimum.";
    }

    if (!formData.duration) {
      newErrors.duration = "Please select project duration.";
    }

    if (!formData.deadline) {
      newErrors.deadline = "Please select a project deadline.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const projectPayload = {
      ...formData,
      skills,
      attachmentName,
    };

    console.log("Project Payload:", projectPayload);

    // TODO: Connect this payload to your Spring Boot POST API.
    alert("Project details validated! Connect your backend API to publish it.");
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#050509] pt-24 text-white">

      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-blue-600/[0.10] blur-[150px]" />
      <div className="pointer-events-none absolute -right-40 top-[550px] h-[500px] w-[500px] rounded-full bg-indigo-600/[0.08] blur-[150px]" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(96,165,250,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.5) 1px, transparent 1px)",
          backgroundSize: "55px 55px",
        }}
      />

      <main className="relative mx-auto w-full max-w-[1100px] px-4 pb-20 pt-7 sm:px-6">

        {/* Back navigation */}
        <Link
          to="/client/dashboard"
          className="mb-7 inline-flex items-center gap-2 text-xs text-slate-400 transition hover:text-blue-400"
        >
          <ArrowLeft size={15} />
          Back to Dashboard
        </Link>

        {/* Heading */}
        <div className="mb-8">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-3 py-1.5 text-[10px] font-medium text-blue-300">
            <Sparkles size={13} />
            FIND THE RIGHT TALENT
          </div>

          <h1 className="font-outfit text-3xl font-bold tracking-tight sm:text-4xl">
            Post a New{" "}
            <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
              Project.
            </span>
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
            Tell us what you want to build. Skilled freelancers will review
            your requirements and submit proposals.
          </p>
        </div>

        {/* Progress indicator */}
        <div className="mb-8 flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#0c1225]/70 p-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
            <FileText size={18} />
          </div>

          <div className="flex-1">
            <p className="text-xs font-semibold text-white">
              Project Details
            </p>
            <p className="mt-1 text-[10px] text-slate-500">
              Complete the details below to publish your project.
            </p>
          </div>

          <span className="rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1.5 text-[10px] text-blue-300">
            New Project
          </span>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-6 lg:grid-cols-[1fr_300px]">

            {/* Main form */}
            <div className="space-y-6">

              {/* Basic details */}
              <section className="rounded-2xl border border-white/[0.08] bg-[#0c1225]/85 p-5 sm:p-7">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                    <BriefcaseBusiness size={19} />
                  </div>
                  <div>
                    <h2 className="font-outfit text-lg font-semibold">
                      Basic Information
                    </h2>
                    <p className="text-[11px] text-slate-500">
                      Start with the essentials of your project.
                    </p>
                  </div>
                </div>

                <div className="space-y-5">

                  <div>
                    <FormLabel required>Project Title</FormLabel>
                    <input
                      value={formData.title}
                      onChange={(e) => updateField("title", e.target.value)}
                      maxLength={100}
                      placeholder="e.g. Build a Full Stack E-commerce Website"
                      className="w-full rounded-xl border border-white/10 bg-[#080d1b] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400/50"
                    />
                    <div className="mt-1 flex justify-between">
                      {errors.title ? (
                        <p className="text-[10px] text-rose-400">{errors.title}</p>
                      ) : (
                        <p className="text-[10px] text-slate-600">
                          Make your title clear and specific.
                        </p>
                      )}
                      <span className="text-[10px] text-slate-600">
                        {formData.title.length}/100
                      </span>
                    </div>
                  </div>

                  <div>
                    <FormLabel required>Project Category</FormLabel>
                    <select
                      value={formData.category}
                      onChange={(e) => updateField("category", e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-[#080d1b] px-4 py-3.5 text-sm text-white outline-none focus:border-blue-400/50"
                    >
                      <option value="">Select a category</option>
                      {categories.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                    {errors.category && (
                      <p className="mt-1 text-[10px] text-rose-400">
                        {errors.category}
                      </p>
                    )}
                  </div>

                  <div>
                    <FormLabel required>Project Description</FormLabel>
                    <textarea
                      value={formData.description}
                      onChange={(e) =>
                        updateField("description", e.target.value)
                      }
                      rows={7}
                      maxLength={5000}
                      placeholder="Describe what you want to build, the main features, expected functionality, technical requirements and final outcome..."
                      className="w-full resize-y rounded-xl border border-white/10 bg-[#080d1b] px-4 py-3.5 text-sm leading-6 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400/50"
                    />
                    <div className="mt-1 flex justify-between">
                      {errors.description ? (
                        <p className="text-[10px] text-rose-400">
                          {errors.description}
                        </p>
                      ) : (
                        <p className="text-[10px] text-slate-600">
                          Minimum 30 characters.
                        </p>
                      )}
                      <span className="text-[10px] text-slate-600">
                        {formData.description.length}/5000
                      </span>
                    </div>
                  </div>
                </div>
              </section>

              {/* Skills */}
              <section className="rounded-2xl border border-white/[0.08] bg-[#0c1225]/85 p-5 sm:p-7">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
                    <Code2 size={19} />
                  </div>
                  <div>
                    <h2 className="font-outfit text-lg font-semibold">
                      Required Skills
                    </h2>
                    <p className="text-[11px] text-slate-500">
                      Add technologies and skills freelancers should know.
                    </p>
                  </div>
                </div>

                <FormLabel required>Project Skills (Maximum 10)</FormLabel>

                <div className="flex gap-2">
                  <input
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addSkill(skillInput);
                      }
                    }}
                    placeholder="Type a skill and press Enter..."
                    className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#080d1b] px-4 py-3 text-sm text-white outline-none focus:border-blue-400/50"
                  />

                  <button
                    type="button"
                    onClick={() => addSkill(skillInput)}
                    className="flex items-center gap-2 rounded-xl bg-blue-500/15 px-4 text-xs font-medium text-blue-300 transition hover:bg-blue-500/25"
                  >
                    <Plus size={16} />
                    Add
                  </button>
                </div>

                {errors.skills && (
                  <p className="mt-2 text-[10px] text-rose-400">
                    {errors.skills}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-lg border border-blue-400/20 bg-blue-500/10 px-3 py-2 text-xs text-blue-300"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeSkill(skill)}
                        className="text-blue-300/70 hover:text-white"
                      >
                        <X size={13} />
                      </button>
                    </span>
                  ))}
                  {skills.length === 0 && (
                    <p className="text-xs text-slate-600">
                      No skills added yet.
                    </p>
                  )}
                </div>

                <div className="mt-5">
                  <p className="mb-3 text-[10px] text-slate-500">
                    Suggested Skills
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {suggestedSkills
                      .filter((skill) => !skills.includes(skill))
                      .map((skill) => (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => addSkill(skill)}
                          disabled={skills.length >= 10}
                          className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-[10px] text-slate-400 transition hover:border-blue-400/30 hover:text-blue-300 disabled:opacity-40"
                        >
                          + {skill}
                        </button>
                      ))}
                  </div>
                </div>
              </section>

              {/* Budget */}
              <section className="rounded-2xl border border-white/[0.08] bg-[#0c1225]/85 p-5 sm:p-7">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                    <IndianRupee size={19} />
                  </div>
                  <div>
                    <h2 className="font-outfit text-lg font-semibold">
                      Budget & Payment
                    </h2>
                    <p className="text-[11px] text-slate-500">
                      Set a reasonable budget for your project.
                    </p>
                  </div>
                </div>

                <FormLabel required>Payment Type</FormLabel>

                <div className="mb-5 grid grid-cols-2 gap-3">
                  {[
                    {
                      value: "FIXED",
                      title: "Fixed Price",
                      desc: "Pay for the complete project.",
                      icon: DollarSign,
                    },
                    {
                      value: "HOURLY",
                      title: "Hourly Rate",
                      desc: "Pay based on working hours.",
                      icon: Clock3,
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    const selected = formData.budgetType === item.value;

                    return (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() =>
                          updateField("budgetType", item.value)
                        }
                        className={`rounded-xl border p-4 text-left transition ${
                          selected
                            ? "border-blue-400/40 bg-blue-500/10"
                            : "border-white/[0.08] bg-[#080d1b] hover:border-white/20"
                        }`}
                      >
                        <Icon
                          size={19}
                          className={selected ? "text-blue-400" : "text-slate-500"}
                        />
                        <p className="mt-3 text-xs font-semibold text-white">
                          {item.title}
                        </p>
                        <p className="mt-1 text-[10px] leading-5 text-slate-500">
                          {item.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <FormLabel required>Minimum Budget (₹)</FormLabel>
                    <input
                      type="number"
                      min="1"
                      value={formData.minBudget}
                      onChange={(e) =>
                        updateField("minBudget", e.target.value)
                      }
                      placeholder="e.g. 10000"
                      className="w-full rounded-xl border border-white/10 bg-[#080d1b] px-4 py-3.5 text-sm text-white outline-none focus:border-blue-400/50"
                    />
                    {errors.minBudget && (
                      <p className="mt-1 text-[10px] text-rose-400">
                        {errors.minBudget}
                      </p>
                    )}
                  </div>

                  <div>
                    <FormLabel required>Maximum Budget (₹)</FormLabel>
                    <input
                      type="number"
                      min="1"
                      value={formData.maxBudget}
                      onChange={(e) =>
                        updateField("maxBudget", e.target.value)
                      }
                      placeholder="e.g. 25000"
                      className="w-full rounded-xl border border-white/10 bg-[#080d1b] px-4 py-3.5 text-sm text-white outline-none focus:border-blue-400/50"
                    />
                    {errors.maxBudget && (
                      <p className="mt-1 text-[10px] text-rose-400">
                        {errors.maxBudget}
                      </p>
                    )}
                  </div>
                </div>

                <p className="mt-3 text-[10px] text-slate-500">
                  {formData.budgetType === "FIXED"
                    ? "Enter the total project budget range."
                    : "Enter the expected hourly rate range."}
                </p>
              </section>

              {/* Project requirements */}
              <section className="rounded-2xl border border-white/[0.08] bg-[#0c1225]/85 p-5 sm:p-7">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400">
                    <Layers3 size={19} />
                  </div>
                  <div>
                    <h2 className="font-outfit text-lg font-semibold">
                      Project Requirements
                    </h2>
                    <p className="text-[11px] text-slate-500">
                      Define your timeline and expected experience.
                    </p>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <FormLabel required>Project Duration</FormLabel>
                    <select
                      value={formData.duration}
                      onChange={(e) =>
                        updateField("duration", e.target.value)
                      }
                      className="w-full rounded-xl border border-white/10 bg-[#080d1b] px-4 py-3.5 text-sm text-white outline-none focus:border-blue-400/50"
                    >
                      <option value="">Select duration</option>
                      <option>Less than 1 week</option>
                      <option>1-2 weeks</option>
                      <option>2-4 weeks</option>
                      <option>1-2 months</option>
                      <option>2-3 months</option>
                      <option>3+ months</option>
                    </select>
                    {errors.duration && (
                      <p className="mt-1 text-[10px] text-rose-400">
                        {errors.duration}
                      </p>
                    )}
                  </div>

                  <div>
                    <FormLabel>Experience Level</FormLabel>
                    <select
                      value={formData.experience}
                      onChange={(e) =>
                        updateField("experience", e.target.value)
                      }
                      className="w-full rounded-xl border border-white/10 bg-[#080d1b] px-4 py-3.5 text-sm text-white outline-none focus:border-blue-400/50"
                    >
                      <option>Entry Level</option>
                      <option>Intermediate</option>
                      <option>Expert</option>
                    </select>
                  </div>

                  <div>
                    <FormLabel required>Project Deadline</FormLabel>
                    <div className="relative">
                      <CalendarDays
                        size={16}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                      />
                      <input
                        type="date"
                        min={new Date().toLocaleDateString("en-CA")}
                        value={formData.deadline}
                        onChange={(e) =>
                          updateField("deadline", e.target.value)
                        }
                        className="w-full rounded-xl border border-white/10 bg-[#080d1b] py-3.5 pl-11 pr-3 text-sm text-white outline-none focus:border-blue-400/50 [color-scheme:dark]"
                      />
                    </div>
                    {errors.deadline && (
                      <p className="mt-1 text-[10px] text-rose-400">
                        {errors.deadline}
                      </p>
                    )}
                  </div>

                  <div>
                    <FormLabel>Delivery Structure</FormLabel>
                    <select
                      value={formData.deliveryType}
                      onChange={(e) =>
                        updateField("deliveryType", e.target.value)
                      }
                      className="w-full rounded-xl border border-white/10 bg-[#080d1b] px-4 py-3.5 text-sm text-white outline-none focus:border-blue-400/50"
                    >
                      <option value="SINGLE_DELIVERY">
                        Single Delivery
                      </option>
                      <option value="MILESTONE_BASED">
                        Milestone Based
                      </option>
                    </select>
                  </div>
                </div>

                {formData.deliveryType === "MILESTONE_BASED" && (
                  <div className="mt-4 rounded-xl border border-blue-400/15 bg-blue-500/[0.06] p-4">
                    <div className="flex items-start gap-3">
                      <ShieldCheck
                        size={18}
                        className="mt-0.5 text-blue-400"
                      />
                      <div>
                        <p className="text-xs font-semibold text-blue-300">
                          Milestone-based payments
                        </p>
                        <p className="mt-1 text-[11px] leading-5 text-slate-400">
                          You can divide the project into smaller milestones
                          after selecting a freelancer. Each milestone can
                          have its own deliverable and payment amount.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-5">
                  <FormLabel>Additional Instructions (Optional)</FormLabel>
                  <textarea
                    value={formData.additionalDetails}
                    onChange={(e) =>
                      updateField("additionalDetails", e.target.value)
                    }
                    rows={3}
                    placeholder="Mention any additional expectations, preferred communication method or special requirements..."
                    className="w-full resize-y rounded-xl border border-white/10 bg-[#080d1b] px-4 py-3.5 text-sm leading-6 text-white outline-none placeholder:text-slate-600 focus:border-blue-400/50"
                  />
                </div>
              </section>

              {/* Attachment */}
              <section className="rounded-2xl border border-white/[0.08] bg-[#0c1225]/85 p-5 sm:p-7">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400">
                    <UploadCloud size={19} />
                  </div>
                  <div>
                    <h2 className="font-outfit text-lg font-semibold">
                      Reference Files
                    </h2>
                    <p className="text-[11px] text-slate-500">
                      Add designs, documents or project references.
                    </p>
                  </div>
                </div>

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-blue-400/25 bg-[#080d1b] px-5 py-8 text-center transition hover:border-blue-400/50 hover:bg-blue-500/[0.04]">
                  <UploadCloud size={28} className="text-blue-400" />
                  <p className="mt-3 text-xs font-medium text-white">
                    Click to select a reference file
                  </p>
                  <p className="mt-1 text-[10px] text-slate-500">
                    Choose a file from your device
                  </p>
                  <input
                    type="file"
                    className="hidden"
                    accept=".pdf,.png,.jpg,.jpeg,.zip,.doc,.docx"
                    onChange={(e) =>
                      setAttachmentName(e.target.files?.[0]?.name || "")
                    }
                  />
                </label>

                {attachmentName && (
                  <div className="mt-3 flex items-center justify-between rounded-xl border border-blue-400/15 bg-blue-500/[0.06] p-3">
                    <span className="truncate text-xs text-blue-300">
                      {attachmentName}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAttachmentName("")}
                      className="ml-3 text-slate-400 hover:text-white"
                    >
                      <X size={15} />
                    </button>
                  </div>
                )}

                <p className="mt-3 text-[10px] text-slate-600">
                  Demo only: connect file storage and upload handling before
                  publishing attachments.
                </p>
              </section>

              {/* Submit buttons */}
              <div className="flex flex-col-reverse justify-between gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setShowPreview(!showPreview)}
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#0c1225] px-5 py-3.5 text-xs font-medium text-slate-300 transition hover:border-blue-400/30 hover:text-white"
                >
                  <Eye size={16} />
                  {showPreview ? "Hide Preview" : "Preview Project"}
                </button>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-7 py-3.5 text-xs font-semibold text-white shadow-lg shadow-blue-900/20 transition hover:scale-[1.02] hover:from-blue-400 hover:to-indigo-500"
                >
                  <Send size={15} />
                  Publish Project
                  <ArrowRight size={15} />
                </button>
              </div>

              {/* Preview */}
              {showPreview && (
                <section className="rounded-2xl border border-blue-400/20 bg-[#0c1225] p-5 sm:p-7">
                  <div className="mb-5 flex items-center gap-2 text-blue-300">
                    <Eye size={17} />
                    <h3 className="text-sm font-semibold">Project Preview</h3>
                  </div>

                  <h2 className="text-xl font-bold text-white">
                    {formData.title || "Your Project Title"}
                  </h2>

                  <p className="mt-2 text-xs text-blue-300">
                    {formData.category || "Project Category"}
                  </p>

                  <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-400">
                    {formData.description || "Your project description will appear here."}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg bg-blue-500/10 px-3 py-1.5 text-[10px] text-blue-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
                    <div>
                      <p className="text-[10px] text-slate-500">Budget</p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        ₹{formData.minBudget || "—"} – ₹{formData.maxBudget || "—"}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500">Duration</p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        {formData.duration || "Not selected"}
                      </p>
                    </div>
                  </div>
                </section>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-5">

              {/* Tips */}
              <div className="rounded-2xl border border-blue-400/15 bg-gradient-to-br from-blue-950/70 to-[#0c1225] p-5">
                <div className="flex items-center gap-2 text-blue-300">
                  <Lightbulb size={18} />
                  <h3 className="text-sm font-semibold">
                    Tips for a Great Project
                  </h3>
                </div>

                <div className="mt-5 space-y-4">
                  {[
                    {
                      title: "Write a clear title",
                      desc: "Explain exactly what you want to build.",
                    },
                    {
                      title: "Describe requirements",
                      desc: "Mention important features and expected results.",
                    },
                    {
                      title: "Choose relevant skills",
                      desc: "Help the right freelancers discover your project.",
                    },
                    {
                      title: "Set a realistic budget",
                      desc: "A fair budget can attract better proposals.",
                    },
                  ].map((tip, index) => (
                    <div key={tip.title} className="flex gap-3">
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 text-[10px] font-semibold text-blue-300">
                        {index + 1}
                      </div>
                      <div>
                        <p className="text-xs font-medium text-white">
                          {tip.title}
                        </p>
                        <p className="mt-1 text-[10px] leading-5 text-slate-400">
                          {tip.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trust card */}
              <div className="rounded-2xl border border-white/[0.08] bg-[#0c1225]/85 p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                  <ShieldCheck size={20} />
                </div>

                <h3 className="mt-4 text-sm font-semibold text-white">
                  Work with Confidence
                </h3>

                <p className="mt-2 text-[11px] leading-6 text-slate-400">
                  FreelanceGo is designed to support transparent proposals,
                  milestone tracking and payment records.
                </p>

                <div className="mt-4 space-y-3">
                  {[
                    "Compare freelancer proposals",
                    "Track project milestones",
                    "Review submitted deliverables",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-blue-400" />
                      <span className="text-[10px] text-slate-400">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Help card */}
              <div className="rounded-2xl border border-white/[0.08] bg-[#0c1225]/85 p-5">
                <div className="flex items-center gap-2">
                  <Sparkles size={16} className="text-blue-400" />
                  <h3 className="text-sm font-semibold text-white">
                    Need Help?
                  </h3>
                </div>

                <p className="mt-3 text-[11px] leading-6 text-slate-400">
                  Have questions about posting a project? Our support team can
                  help you get started.
                </p>

                <Link
                  to="/contact"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-blue-400 transition hover:text-blue-300"
                >
                  Contact Support
                  <ArrowRight size={14} />
                </Link>
              </div>

            </aside>
          </div>
        </form>
      </main>
    </div>
  );
}

export default PostProject;
