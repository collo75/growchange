export default function FeesSection() {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="section-heading mb-4">Fees</h2>
          <p className="text-text-body mb-10 leading-relaxed">
            I believe that high-quality psychological support should be accessible. I offer a range of session options to suit different needs.
          </p>

          <div className="space-y-6">
            <div className="border border-gray-200 rounded p-6 text-left">
              <h3 className="text-text-primary font-semibold text-lg mb-2">Individual Therapy Sessions</h3>
              <p className="text-teal text-2xl font-semibold mb-2">£100 per session</p>
              <p className="text-text-body text-sm leading-relaxed">
                Standard 50-minute individual therapy session. Sessions typically take place weekly or fortnightly depending on your needs and goals.
              </p>
            </div>

            <div className="border border-gray-200 rounded p-6 text-left">
              <h3 className="text-text-primary font-semibold text-lg mb-2">Initial Consultation</h3>
              <p className="text-teal text-2xl font-semibold mb-2">£60</p>
              <p className="text-text-body text-sm leading-relaxed">
                A 50-minute initial consultation to discuss your concerns, explore whether we are a good fit, and agree a therapy plan. This is an opportunity to ask any questions you may have.
              </p>
            </div>

            <div className="bg-brand-accent rounded p-6 text-left">
              <h3 className="text-text-primary font-semibold mb-2">Reduced Fee Places</h3>
              <p className="text-text-body text-sm leading-relaxed">
                I reserve a small number of reduced-fee places for individuals who would not otherwise be able to access therapy. Please enquire when booking if this applies to you.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
