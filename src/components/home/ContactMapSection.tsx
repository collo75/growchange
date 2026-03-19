import { MapPin, Mail, Phone, Clock } from "lucide-react";
import Link from "next/link";

export default function ContactMapSection() {
  return (
    <section className="py-16 bg-brand-accent">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Contact details */}
          <div>
            <h2 className="text-3xl font-light text-text-primary mb-6">Get in Touch</h2>
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-teal mt-0.5 flex-shrink-0" />
                <address className="not-italic text-text-body leading-relaxed">
                  40 Court Road<br />
                  Malvern<br />
                  Worcestershire<br />
                  WR14 3BP
                </address>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-teal flex-shrink-0" />
                <a href="mailto:loraine.dryden@gmail.com" className="text-teal hover:text-teal-dark transition-colors">
                  loraine.dryden@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-teal flex-shrink-0" />
                <a href="tel:+447498360066" className="text-teal hover:text-teal-dark transition-colors font-medium">
                  Call: +44 749 836 0066
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-teal mt-0.5 flex-shrink-0" />
                <p className="text-text-body">Monday to Thursday, Afternoon &amp; Early Evening</p>
              </div>
            </div>
            <Link href="/contact" className="btn-primary inline-block">
              Send a Message
            </Link>
          </div>

          {/* Map */}
          <div className="h-80 md:h-full min-h-64 rounded overflow-hidden shadow-md">
            <iframe
              src="https://maps.google.com/maps?q=40+Court+Road,+Malvern,+WR14+3BP,+United+Kingdom&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "320px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="GrowChangeStriveThrive location map"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
