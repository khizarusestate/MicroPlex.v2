import { Link } from "react-router-dom";
import { Mail, MapPin } from "lucide-react";
import { GithubIcon, WhatsappIcon } from "./BrandIcons";

const links = {
  Company: [
    { label: "About", to: "/about" },
    { label: "Services", to: "/services" },
    { label: "Products", to: "/products" },
    { label: "Contact", to: "/contact" },
    { label: "Careers", to: "/contact" },
  ],
  Explore: [
    { label: "Home", to: "/" },
    { label: "Coming Soon", to: "/products" },
  ],
};

// Only real, working destinations — no placeholder "#" links.
const socials = [
  { icon: GithubIcon, href: "https://github.com/khizarusestate" },
  { icon: WhatsappIcon, href: "https://wa.me/923012220345" },
  { icon: Mail, href: "mailto:abdulhadi6252671@gmail.com" },
];

export default function Footer() {
  return (
    <footer className="relative w-full bg-black overflow-hidden">
      {/* thin gradient line instead of a hard border */}
      <div className="h-px w-full bg-gradient-to-r gradient-animate from-transparent via-[#5A8EF6]/50 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
        {/* brand */}
        <div className="flex flex-col gap-4">
          <Link to="/" className="w-fit">
            <img
              src="/Images/Logo.png"
              alt="MicroPlex logo"
              className="h-11 hover:scale-105 transition-all duration-300"
            />
          </Link>
          <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
            Building innovative digital solutions for a smarter tomorrow.
          </p>
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <MapPin className="h-4 w-4 text-[#5A8EF6]" />
            Gujranwala, Pakistan
          </div>
          <div className="flex items-center gap-4 mt-2">
            {socials.map(({ icon: Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                className="h-9 w-9 rounded-full flex items-center justify-center border border-white/10 text-gray-400 hover:text-[#5A8EF6] hover:border-[#5A8EF6]/50 hover:shadow-[0_0_20px_rgba(90,142,246,0.3)] transition-all duration-300"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* link columns */}
        {Object.entries(links).map(([heading, items]) => (
          <div key={heading} className="flex flex-col gap-4">
            <p className="orbitron text-xs tracking-[0.25em] uppercase text-gray-500">
              {heading}
            </p>
            <ul className="flex flex-col gap-3">
              {items.map((item) => (
                <li key={item.label}>
                  {item.to ? (
                    <Link
                      to={item.to}
                      className="text-gray-400 text-sm hover:text-[#49D9E8] transition-colors duration-300"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-gray-600 text-sm cursor-default">
                      {item.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col-reverse md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs">
            © {new Date().getFullYear()} MicroPlex. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="text-gray-600 text-xs hover:text-gray-300 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="text-gray-600 text-xs hover:text-gray-300 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
