
function ProjectCard({
  category,
  posted,
  title,
  description,
  skills,
  budget,
  duration,
  proposals,
  onBid,
}) {
  return (
    <div className="group relative flex h-[350px] w-[280px] mt-1 shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:bg-blue-500/[0.06]">

      {/* Blue Glow */}
      <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-blue-600/20 blur-3xl" />

      <div className="relative">

        {/* Category and Posted Time */}
        <div className="flex items-center justify-between">
          <span className="rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-[10px] text-blue-300">
            {category}
          </span>
          <span className="text-[10px] text-gray-500">{posted}</span>
        </div>

        {/* Project Title */}
        <h3 className="mt-4 text-base font-semibold">
          {title}
        </h3>

        {/* Description */}
        <p className="mt-1 text-[11px] leading-5 text-gray-400">
          {description}
        </p>

        {/* Required Skills */}
        <div className="mt-3">
          <p className="mb-2 text-[9px] font-medium uppercase tracking-wider text-gray-500">
            Required Skills
          </p>

          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-blue-400/20 bg-blue-500/10 px-2 py-1 text-[9px] text-blue-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* Budget, Duration and Proposals */}
      <div className="relative">

        <div className="flex items-center justify-between border-t border-white/10 pt-3">

          <div>
            <p className="text-[9px] text-gray-500">Budget</p>
            <p className="text-lg font-bold text-white">{budget}</p>
          </div>

          <div>
            <p className="text-[9px] text-gray-500">Duration</p>
            <p className="text-sm font-semibold text-white">{duration}</p>
          </div>

          <div>
            <p className="text-[9px] text-gray-500">Proposals</p>
            <p className="text-sm font-semibold text-white">{proposals}</p>
          </div>

        </div>

        {/* Bid Button */}
        <button
          onClick={onBid}
          className="mt-4 w-full rounded-lg bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-700 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-900/30 transition duration-300 hover:-translate-y-0.5 hover:shadow-blue-500/30"
        >
          Place a Bid →
        </button>

      </div>

    </div>
  );
}

export default ProjectCard;
