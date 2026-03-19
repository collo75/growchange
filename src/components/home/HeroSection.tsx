import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative min-h-[600px] flex items-center">
      {/* Background Image */}
      <Image
        src="/images/hero.jpg"
        alt="Hero background"
        fill
        className="object-cover"
        priority
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl">
          <blockquote className="text-white text-2xl md:text-3xl font-light leading-relaxed mb-8">
            &ldquo;Between stimulus and response there is{" "}
            <strong className="font-bold">a space</strong>. In that space is{" "}
            <strong className="font-bold">our power</strong> to choose our response.
            In our response lies our{" "}
            <strong className="font-bold">growth</strong> and our{" "}
            <strong className="font-bold">freedom</strong>.&rdquo;
          </blockquote>
          <p className="text-white/80 text-sm mb-8">— Viktor Frankl</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/#about" className="btn-outline-white">
              About Me
            </Link>
            <Link href="/contact" className="btn-primary">
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
