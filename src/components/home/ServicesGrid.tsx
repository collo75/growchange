import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Emotion Dysregulation",
    description: "Finding it difficult to manage and regulate your emotions? Therapy can help you develop healthier coping strategies.",
    image: "/images/service-emotion.png",
    alt: "Emotion Dysregulation therapy",
    href: "/emotion-regulation-difficulties",
  },
  {
    title: "Anxiety Disorders",
    description: "Whether generalised anxiety, social anxiety, phobias or panic disorder, evidence-based therapy can bring relief.",
    image: "/images/service-anxiety.jpg",
    alt: "Anxiety Disorders therapy",
    href: "/anxiety-disorders",
  },
  {
    title: "Healing and Growth",
    description: "Moving beyond past difficulties and trauma to discover your inner strengths and potential for meaningful change.",
    image: "/images/blog-placeholder.jpg",
    alt: "Healing and Growth",
    href: "/individual-counselling-with-a-psychologist-support-growth",
  },
  {
    title: "Treating Depression",
    description: "Specialist support for those experiencing low mood and depression, helping to restore energy, hope, and connection.",
    image: "/images/service-trauma.jpg",
    alt: "Treating Depression therapy",
    href: "/treating-depression",
  },
];

export default function ServicesGrid() {
  return (
    <section id="services" className="py-16 bg-white">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <h2 className="section-heading mb-10">Therapies &amp; Treatments</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div key={service.title} className="group">
              <Link href={service.href}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm mb-4">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </Link>
              <h3 className="text-text-primary font-semibold mb-2">
                <Link href={service.href} className="hover:text-teal transition-colors">{service.title}</Link>
              </h3>
              <p className="text-text-body text-sm leading-relaxed mb-3">{service.description}</p>
              <Link
                href={service.href}
                className="text-teal text-sm font-medium hover:text-teal-dark transition-colors"
              >
                LEARN MORE &gt;
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
