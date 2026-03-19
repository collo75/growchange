export default function FeatureBlock() {
  return (
    <section>
      <div className="grid grid-cols-1 md:grid-cols-3">
        {/* Left: Sand */}
        <div className="bg-sand p-8 px-12 md:p-10 md:px-16 text-white">
          <blockquote className="text-2xl font-bold leading-relaxed italic mb-4">
            &ldquo;Today you are you, that is truer than true. There is no one alive who is 
            you-er than you.&rdquo;
          </blockquote>
          <p className="text-white/80 text-lg">— Dr. Seuss</p>
          <p className="mt-4 text-lg text-white/90 leading-relaxed">
          Just as Dr Seuss says, you’re the only You, with a unique history and character 
          all of your own. A one-size-fits-all Psychological approach usually fits no one 
          very well, which is why I use an integrative approach drawing on several 
          evidence-based Psychological modalities to help you to uncover the very best 
          version of You.
          </p>
        </div>

        {/* Center: Site blue */}
        <div className="bg-teal p-8 px-12 md:p-10 md:px-16 text-white">
          <h2 className="font-bold text-2xl mb-3">Mental Health Difficulties</h2>
          <p className="text-lg leading-relaxed mb-4">
          Whether you’re looking for help with serious emotional or mental health issues such 
          as trauma, PTSD, panic attacks, grief, depression, anxiety, low self-esteem, or you’re 
          feeling stuck in your relationship, career, or life in general, Psychological Therapy 
          can help you to move forward, armed with the tools to cope with everyday life more 
          confidently and creatively.
          </p>
        </div>

        {/* Right: Bright blue */}
        <div className="bg-bright-blue p-8 px-12 md:p-10 md:px-16 text-white">
          <h2 className="font-bold text-2xl mb-3">Developing Strengths</h2>
          <p className="text-lg leading-relaxed mb-4">
          It may be that you’re just looking for some guidance to focus on personal growth and development:
          </p>
          <ul className="text-lg space-y-1">
            <li>• Wanting to be more assertive</li>
            <li>• Feeling stuck or lacking motivation</li>
            <li>• Highly self-critical and needing to develop self-compassion</li>
            <li>• Defining and living in line with your core values</li>
            <li>• Thriving with neurodiversity in a neurotypical world</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
