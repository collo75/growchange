import Image from "next/image";

export default function AboutSection() {
  return (
    <section id="about" className="py-16 bg-brand-accent">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Image */}
          <div className="flex justify-center md:justify-start">
            <div className="relative w-72 h-80 md:w-80 md:h-96">
              <Image
                src="/images/loraine.png"
                alt="Loraine Dryden, Counselling Psychologist"
                fill
                className="object-cover rounded-sm shadow-md"
              />
            </div>
          </div>

          {/* Text */}
          <div>
            <h2 className="text-3xl md:text-4xl font-light text-text-primary mb-6">About Me</h2>
            <div className="space-y-4 text-text-body leading-relaxed">
              <p>
                I am a Registered Counselling Psychologist with extensive experience working with adults experiencing a wide range of mental health difficulties.
              </p>
              <p>
                My approach is warm, compassionate, and evidence-based. I believe in working collaboratively with clients, tailoring therapy to individual needs and goals. I draw on a range of therapeutic approaches including Cognitive Behavioural Therapy (CBT), Acceptance and Commitment Therapy (ACT), and trauma-informed approaches.
              </p>
              <p>
                I offer sessions both in person at my practice in Malvern, Worcestershire, and online, making therapy accessible wherever you are in the UK.
              </p>
              <p>
                Taking the first step towards seeking help takes courage. I am here to provide a safe, non-judgemental space where you can explore your experiences and work towards positive change.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
