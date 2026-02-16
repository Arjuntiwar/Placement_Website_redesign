import Link from "next/link";

const footerLinks = {
  explore: [
    { href: "#about", label: "About Us" },
    { href: "#how-it-works", label: "How It Works" },
    { href: "#network", label: "Our Network" },
    { href: "#get-involved", label: "Get Involved" },
  ],
  resources: [
    { href: "#", label: "CEC Handbook" },
    { href: "#", label: "Climate Emergency UK" },
    { href: "#", label: "Space Generators" },
    { href: "#", label: "News & Updates" },
  ],
  connect: [
    { href: "mailto:climateec@gmail.com", label: "Email Us" },
    { href: "#", label: "Twitter" },
    { href: "#", label: "Facebook" },
    { href: "#", label: "Instagram" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-background rounded-full flex items-center justify-center">
                <span className="text-foreground font-bold text-lg">C</span>
              </div>
              <span className="font-serif text-2xl tracking-tight">CEC</span>
            </Link>
            <p className="text-background/70 text-sm leading-relaxed max-w-xs">
              Transforming vacant properties into community hubs for climate
              action across the UK.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Explore</h4>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <ul className="space-y-3">
              {footerLinks.connect.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-background/20">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-background/60">
              Climate Emergency Centre - UK Registered Charity via Space
              Generators 1173314
            </p>
            <p className="text-sm text-background/60">
              Est. 1992 | Growing from the Rio Earth Summit
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
