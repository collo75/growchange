import Image from "next/image";
import Link from "next/link";

export default function OnlineTherapySection() {
  return (
    <section className="py-16 bg-teal">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Text */}
          <div>
            <h2 className="text-3xl md:text-4xl font-light text-white mb-6">
              Therapy Wherever You Are
            </h2>
            <div className="space-y-4 text-white/90 leading-relaxed">
              <p>
                Online therapy provides the same level of professional support as face-to-face sessions, with the added convenience of being accessible from your own home or any private space.
              </p>
              <p>
                Whether you prefer the flexibility of online sessions or live outside the Malvern area, I offer secure video therapy to clients across the UK.
              </p>
              <p>
                All you need is a reliable internet connection and a private, comfortable space.
              </p>
            </div>
            <div className="mt-8">
              <Link href="/contact" className="btn-outline-white">
                Book a Session
              </Link>
            </div>
          </div>

          {/* Image */}
          <div className="flex justify-center md:justify-end">
            <div className="relative w-full max-w-md aspect-[4/3]">
              <Image
                src="/images/online-therapy.png"
                alt="Online Therapy - Therapy Wherever You Are"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
