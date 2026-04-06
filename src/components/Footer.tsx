import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "Careers",
      links: [
        { label: "Open Positions", to: "/jobs" },
        { label: "Why Join Us", to: "/" },
        { label: "Life at Sagenex", to: "/life-at-sagenex" },
      ],
    },
    {
      title: "Our Platforms",
      links: [
        { label: "SG Trading", href: "https://sgxmeta.ai/", external: true },
        { label: "SGChain", href: "https://sgxmeta.ai/", external: true },
        { label: "SGGOLD", href: "https://sgxmeta.ai/", external: true },
        { label: "SGBN", href: "https://sgxmeta.ai/", external: true },
        { label: "SGSE", href: "https://sgxmeta.ai/", external: true },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", to: "/about-us" },
        { label: "Contact", href: "mailto:hr@sgxmeta.ai", external: true },
        { label: "Privacy Policy", to: "/privacy-policy" },
      ],
    },
  ];

  return (
    <footer className="border-t border-border bg-card mt-auto">
      <div className="container mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-3 md:grid-cols-4 gap-4 md:gap-8 mb-12">
          {/* Brand Section */}
          <div className="col-span-3 md:col-span-1 mb-4 md:mb-0">
            <div className="mb-3">
              <h3 className="font-bold text-foreground text-base md:text-lg mb-1">Sagenex</h3>
              <p className="text-[10px] md:text-xs text-muted-foreground">Careers Portal</p>
            </div>
            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mb-3 md:mb-4">
              Building the future of digital finance through innovation, trust, and excellence.
            </p>
            <a
              href="https://sgxmeta.ai/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 md:gap-1.5 text-xs md:text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              Visit sgxmeta.ai
              <svg className="w-3 h-3 md:w-3.5 md:h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold text-foreground text-xs md:text-sm mb-2 md:mb-4">
                {section.title}
              </h4>
              <ul className="space-y-1.5 md:space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] md:text-sm text-muted-foreground hover:text-foreground transition-colors inline-block"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        to={link.to!}
                        className="text-[11px] md:text-sm text-muted-foreground hover:text-foreground transition-colors inline-block"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {currentYear} Sagenex. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                to="/terms-of-service"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                to="/privacy-policy"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
