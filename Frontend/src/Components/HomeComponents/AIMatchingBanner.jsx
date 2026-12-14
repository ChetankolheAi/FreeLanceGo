function AIMatchingBanner() {
  return (
    <div className="relative z-10 mx-auto my-10 flex w-full max-w-[1100px]  items-center justify-between gap-4 overflow-hidden rounded-xl border border-blue-400/20 bg-[#101a35]/80 px-6 py-5 shadow-[0_0_30px_rgba(37,99,235,0.10)] backdrop-blur-xl">

      <div className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full bg-blue-600/20 blur-[70px]" />

      <div className="relative flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="text-sm font-bold text-blue-400">✦ AI MATCHING</span>

        <span className="hidden text-gray-600 sm:inline">|</span>

        <p className="text-xs text-gray-300">
          AI Resume Understanding
        </p>

        <span className="text-blue-500/50">•</span>

        <p className="text-xs text-gray-300">
          Smart Project Filtering
        </p>

        <span className="text-blue-500/50">•</span>

        <p className="text-xs text-gray-300">
          Skill-Based Freelancer Matching
        </p>

        <span className="text-blue-500/50">•</span>

        <p className="text-xs text-gray-300">
          Personalized Recommendations
        </p>
      </div>

      <span className="relative hidden shrink-0 rounded-lg border border-blue-400/20 bg-blue-500/10 px-3 py-2 text-[10px] font-semibold text-blue-300 md:block">
        CLIENT & FREELANCER
      </span>

    </div>
  );
}

export default AIMatchingBanner;