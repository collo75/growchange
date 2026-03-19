import Image from "next/image";
import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-footer border-t border-gray-200">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Logo + Tagline */}
          <div className="flex flex-col items-start gap-3">
            <Image
              src="/images/logo-circle.png"
              alt="GrowChangeStriveThrive"
              width={80}
              height={80}
              className="rounded-full"
            />
            <p className="text-text-light text-sm">Counselling Psychologist</p>
          </div>

          {/* Column 2: Where to Find Me */}
          <div>
            <h3 className="text-text-primary font-semibold uppercase tracking-wide text-sm mb-4">
              Where to Find Me
            </h3>
            <div className="flex items-start gap-2 text-text-body text-sm">
              <MapPin className="w-4 h-4 text-teal mt-0.5 flex-shrink-0" />
              <address className="not-italic leading-relaxed">
                40 Court Road<br />
                Malvern<br />
                Worcestershire<br />
                WR14 3BP<br />
                United Kingdom
              </address>
            </div>
          </div>

          {/* Column 3: How to Contact Me */}
          <div>
            <h3 className="text-text-primary font-semibold uppercase tracking-wide text-sm mb-4">
              How to Contact Me
            </h3>
            <div className="space-y-2 text-sm">
              <a
                href="mailto:loraine.dryden@gmail.com"
                className="flex items-center gap-2 text-teal hover:text-teal-dark transition-colors"
              >
                <Mail className="w-4 h-4" />
                loraine.dryden@gmail.com
              </a>
              <a
                href="tel:+447498360066"
                className="flex items-center gap-2 text-teal hover:text-teal-dark transition-colors"
              >
                <Phone className="w-4 h-4" />
                +44 749 836 0066
              </a>
              <p className="text-text-light text-xs mt-2">
                Please leave a message and I&apos;ll return your call.
              </p>
            </div>
          </div>

          {/* Column 4: Quick Links */}
          <div>
            <h3 className="text-text-primary font-semibold uppercase tracking-wide text-sm mb-4">
              Quick Links
            </h3>
            <nav className="flex flex-col gap-2">
              <Link href="/" className="text-text-body text-sm hover:text-teal transition-colors">Home</Link>
              <Link href="/contact" className="text-text-body text-sm hover:text-teal transition-colors">Contact</Link>
              <Link href="/blog" className="text-text-body text-sm hover:text-teal transition-colors">Blog</Link>
            </nav>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-text-light">
          <p>© 2023 GrowChangeStriveThrive. All Rights Reserved.</p>
          <p>Maintained by Practice Better Notice</p>
        </div>
      </div>
    </footer>
  );
}
