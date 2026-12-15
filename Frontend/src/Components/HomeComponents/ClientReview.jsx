
const reviews = [
  {
    name: "Aarav Sharma",
    role: "Startup Founder",
    initials: "AS",
    project: "E-commerce Website",
    rating: 4,
    review:
      "Great experience! The developer understood my requirements and delivered quality work on time.",
  },
  {
    name: "Priya Mehta",
    role: "Business Owner",
    initials: "PM",
    project: "UI/UX Design",
    rating: 5,
    review:
      "Smooth communication and excellent design. The entire project was easy to manage.",
  },
  {
    name: "Rahul Verma",
    role: "Product Manager",
    initials: "RV",
    project: "React Application",
    rating: 5,
    review:
      "Transparent bidding and talented freelancers. Really happy with the overall experience.",
  },
  {
    name: "Sneha Patil",
    role: "Marketing Manager",
    initials: "SP",
    project: "Brand Identity",
    rating: 5,
    review:
      "Found the perfect creative professional for my project. Highly recommended!",
  },
  {
    name: "Aditya Rao",
    role: "Entrepreneur",
    initials: "AR",
    project: "Business Website",
    rating: 5,
    review:
      "An easy-to-use platform with great freelancers and a smooth project workflow.",
  },
];

function ClientReviews() {
  return (
    <section className="relative z-10 mx-auto w-full max-w-[1100px] px-4 py-5 ">

      {/* Heading */}
      <div className="mb-4">
        <p className="text-[10px] font-semibold uppercase tracking-[3px] text-blue-400">
          Testimonials
        </p>

        <h2 className="mt-2 text-2xl font-bold text-white">
          Client <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">Reviews</span>
        </h2>

        <p className="mt-2 text-xs text-gray-400">
          What people say about working with FreelanceGo.
        </p>
      </div>

      {/* Horizontal Scroll */}
      <div className="flex gap-4 overflow-x-auto pb-4 pt-2 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

        {reviews.map((review) => (
          <div
            key={review.initials}
            className="group relative flex h-full w-[340px] min-w-[280px] shrink-0 snap-start flex-col justify-between overflow-hidden border rounded-2xl border-white/[0.12] bg-gradient-to-br from-blue-900/40 via-black/95 to-blue-900/60 p-5 shadow-[0_8px_30px_rgba(0,0,0,0.5)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25 hover:shadow-[0_15px_40px_rgba(255,255,255,0.08)] font-outfit"
          >

            {/* Subtle Glow */}
            <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-blue-500/10 blur-3xl transition group-hover:bg-blue-500/20" />

            <div className="relative">

              {/* Gold Stars */}
              <div className="mb-1 flex gap-1 text-[20px] text-amber-400">
                {"★".repeat(review.rating)}
              </div>

              {/* Review */}
              <p className="text-[11px] leading-5 text-gray-300">
                "{review.review}"
              </p>

              {/* Project */}
              <p className="mt-2 text-[10px] text-blue-300">
                {review.project}
              </p>

            </div>

            {/* Client Details */}
            <div className="relative flex items-center gap-2 border-t border-white/10 pt-3">

              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-blue-400/20 bg-blue-500/15 text-[10px] font-semibold text-blue-300">
                {review.initials}
              </div>

              <div>
                <p className="text-[11px] font-semibold text-white font-outfit1">
                  {review.name}
                </p>

                <p className="text-[9px] text-gray-500">
                  {review.role}
                </p>
              </div>

            </div>

          </div>
        ))}

      </div>

      {/* Scroll Hint */}
      <p className="mt-2 text-center text-[10px] text-gray-500">
        Scroll horizontally to explore more reviews →
      </p>

    </section>
  );
}

export default ClientReviews;
