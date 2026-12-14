
function Footer() {
  return (
    <footer className="relative z-10 mt-auto w-full border-t border-blue-500/10 bg-[#03040a]">
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-40 w-[500px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[100px]" />
            <div className="relative mx-auto max-w-[950px] ">
                <div className="flex flex-wrap gap-5 rounded-2xl border px-6 py-5 shadow-lg shadow-blue-950/20 backdrop-blur-2xl">
                    <p className="text-[11px] text-gray-400">
                        © 2026 FreelanceGo. All rights reserved.
                    </p>
                </div>
            </div>
        <div className="h-px w-full bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
    </footer>
  );
}

export default Footer;
