export default function FeatureBlock() {
  return (
    <section>
      <div className="grid grid-cols-1 md:grid-cols-3">
        {/* Left: Teal — Philosophy */}
        <div className="bg-teal p-8 md:p-10 text-white">
          <blockquote className="text-lg font-light leading-relaxed italic mb-4">
            &ldquo;You have brains in your head. You have feet in your shoes. You can steer yourself any direction you choose.&rdquo;
          </blockquote>
          <p className="text-white/80 text-sm">— Dr. Seuss</p>
          <p className="mt-4 text-sm text-white/90 leading-relaxed">
            Life can feel overwhelming at times. Counselling psychology offers a compassionate space to explore your thoughts, feelings, and experiences.
          </p>
        </div>

        {/* Center: White — Mental Health Difficulties */}
        <div className="bg-white p-8 md:p-10">
          <h3 className="text-text-primary font-semibold text-lg mb-3">Mental Health Difficulties</h3>
          <p className="text-text-body text-sm leading-relaxed mb-4">
            Whether you are experiencing anxiety, depression, trauma, or other challenges, therapeutic support can help you navigate difficult periods and build resilience.
          </p>
          <ul className="text-text-body text-sm space-y-1">
            <li>• Anxiety &amp; Stress</li>
            <li>• Depression</li>
            <li>• Trauma &amp; PTSD</li>
            <li>• Relationship difficulties</li>
            <li>• Life transitions</li>
          </ul>
        </div>

        {/* Right: Light Teal — Developing Strengths */}
        <div className="bg-teal-light p-8 md:p-10">
          <h3 className="text-text-primary font-semibold text-lg mb-3">Developing Strengths</h3>
          <p className="text-text-body text-sm leading-relaxed mb-4">
            Beyond addressing difficulties, therapy can help you discover and develop your inner strengths, build confidence, and create the life you want to live.
          </p>
          <ul className="text-text-body text-sm space-y-1">
            <li>• Self-esteem &amp; confidence</li>
            <li>• Personal growth</li>
            <li>• Better relationships</li>
            <li>• Emotional regulation</li>
            <li>• Resilience building</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
