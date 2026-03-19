import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Mail, Phone, Clock } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact | GrowChangeStriveThrive",
  description: "Get in touch with Loraine Dryden, Counselling Psychologist, based in Malvern. Book a session or ask a question.",
};

export default function ContactPage() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-brand-accent py-3 border-b border-gray-200">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-text-light">
            <Link href="/" className="hover:text-teal transition-colors">Home</Link>
            <span className="mx-2">›</span>
            <span className="text-text-primary">Contact</span>
          </nav>
        </div>
      </div>

      {/* Page heading */}
      <div className="py-10 bg-white text-center">
        <h1 className="text-4xl font-light text-text-primary">Contacts</h1>
      </div>

      {/* Map - full width */}
      <div className="w-full h-80">
        <iframe
          src="https://maps.google.com/maps?q=40+Court+Road,+Malvern,+WR14+3BP,+United+Kingdom&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="GrowChangeStriveThrive location"
        />
      </div>

      {/* Contact content */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Left: Contact details */}
            <div>
              <p className="text-teal text-sm uppercase tracking-wide font-semibold mb-2">GET IN TOUCH</p>
              <h2 className="text-3xl font-light text-text-primary mb-2">Where to find me</h2>
              <p className="text-text-body mb-8 leading-relaxed">
                Give me a call or send me a text <strong>today</strong> to make the first step towards the change you need.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-teal mt-0.5 flex-shrink-0" />
                  <address className="not-italic text-text-body leading-relaxed">
                    40 Court Road<br />
                    Malvern<br />
                    Worcestershire<br />
                    WR14 3BP<br />
                    United Kingdom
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
                  <a href="tel:+447498360066" className="text-teal hover:text-teal-dark transition-colors font-semibold text-lg">
                    Call: +44 749 836 0066
                  </a>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-teal mt-0.5 flex-shrink-0" />
                  <p className="text-text-body">Monday to Thursday, Afternoon &amp; Early Evening</p>
                </div>
              </div>
            </div>

            {/* Right: Contact form */}
            <div>
              <h2 className="text-2xl font-light text-text-primary mb-6">Send a Message</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
