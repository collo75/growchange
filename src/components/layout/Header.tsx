import Image from "next/image";
import Link from "next/link";
import MobileMenu from "./MobileMenu";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm relative">
      {/* Row 2: Logo + Tel + CTA */}
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/images/logo.png"
              alt="GrowChangeStriveThrive"
              width={200}
              height={56}
              style={{ width: "auto", height: "56px" }}
              priority
            />
          </Link>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+447498360066"
              className="text-text-primary font-medium text-sm"
            >
              +44 749 836 0066
            </a>
            <Link href="/contact" className="btn-primary text-sm">
              Book an Appointment
            </Link>
          </div>

          {/* Mobile Menu */}
          <MobileMenu />
        </div>
      </div>

      {/* Row 3: Nav links — desktop only */}
      <div className="hidden md:block border-t border-gray-200">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-8 h-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-text-body hover:text-teal transition-colors font-medium text-sm"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
