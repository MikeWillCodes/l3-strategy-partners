import Link from "next/link";

const footerLinks = {
  "Services": [
    { name: "IT Strategy & Advisory", href: "/services#strategy" },
    { name: "Systems Architecture", href: "/services#architecture" },
    { name: "Cloud & Infrastructure", href: "/services#cloud" },
    { name: "Implementation & Integration", href: "/services#implementation" },
    { name: "Managed Services", href: "/services#managed" },
  ],
  "Company": [
    { name: "About", href: "/about" },
    { name: "Our Approach", href: "/how-it-works" },
    { name: "Contact", href: "/contact" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-bg/80 backdrop-blur-xl">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and tagline */}
          <div className="md:col-span-1">
            <Link href="/" className="text-2xl font-bold text-gradient mb-4 block">
              L3
            </Link>
            <p className="text-muted text-sm">
              Technology consulting, strategy, design, and implementation.
            </p>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-white mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-white/85 hover:text-white transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/80 text-sm">
            &copy; {new Date().getFullYear()} L3 Strategy Partners. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="text-white/85 hover:text-white transition-colors text-sm">
              Privacy Policy
            </Link>
            <Link href="#" className="text-white/85 hover:text-white transition-colors text-sm">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
