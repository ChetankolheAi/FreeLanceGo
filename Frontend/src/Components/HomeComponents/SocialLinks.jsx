
import {
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

function SocialLinks() {
  const socials = [
    { name: "Instagram", icon: <FaInstagram />, link: "#" },
    { name: "Twitter", icon: <FaXTwitter />, link: "#" },
    { name: "YouTube", icon: <FaYoutube />, link: "#" },
    { name: "LinkedIn", icon: <FaLinkedinIn />, link: "#" },
    { name: "GitHub", icon: <FaGithub />, link: "#" },
  ];

  return (
    <div className="relative z-10 mx-auto mt-4 flex w-full max-w-[950px] ">
      <div className="flex flex-wrap gap-3 rounded-2xl pt-3 shadow-2xl shadow-black/20 backdrop-blur-2xl">

        {socials.map((social) => (
          <a
            key={social.name}
            href={social.link}
            aria-label={social.name}
            title={social.name}
className="group flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/40 bg-blue-500/15 text-lg text-blue-300 transition-all duration-300 hover:-translate-y-1 hover:border-white/10 hover:bg-white/[0.04] hover:text-gray-400 hover:shadow-lg hover:shadow-blue-500/10"lclassName="group flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/50 bg-blue-600/25 text-lg text-blue-300 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-500/15 hover:text-blue-200 hover:shadow-lg hover:shadow-blue-500/20"          >
            {social.icon}
          </a>
        ))}

      </div>
    </div>
  );
}

export default SocialLinks;
