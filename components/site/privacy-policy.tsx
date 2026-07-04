export default function PrivacyPolicy() {
  const lastUpdated = 'July 4, 2026';

  return (
    <main className="min-h-screen bg-[#F7F2EA] pt-28">
      <section className="container-max pb-16">
        <div className="overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-white shadow-[0_24px_70px_rgba(4,27,56,0.10)]">
          <div className="bg-gradient-to-br from-[#082A55] via-[#062347] to-[#041B38] px-7 py-10 text-white md:px-10">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
              Privacy Policy
            </p>

            <h1 className="font-serif text-4xl font-bold tracking-[-0.04em] text-white md:text-5xl">
              Privacy Policy
            </h1>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/75">
              This Privacy Policy explains how EBlind Store collects, uses, and
              protects information submitted through our website.
            </p>

            <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-white/55">
              Last Updated: {lastUpdated}
            </p>
          </div>

          <div className="space-y-8 px-7 py-10 text-[#24364F] md:px-10">
            <section>
              <h2 className="mb-3 font-serif text-2xl font-bold text-[#082A55]">
                1. Information We Collect
              </h2>

              <p className="leading-7">
                When you use our website or submit a consultation request, we
                may collect information such as your name, phone number, email
                address, ZIP code, preferred appointment date, product interest,
                and any notes you choose to provide.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-serif text-2xl font-bold text-[#082A55]">
                2. How We Use Your Information
              </h2>

              <p className="leading-7">
                We use the information you provide to respond to inquiries,
                schedule consultations, provide estimates, communicate about
                window treatment services, improve our website, and deliver a
                better customer experience.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-serif text-2xl font-bold text-[#082A55]">
                3. Appointment Requests
              </h2>

              <p className="leading-7">
                Information submitted through our appointment or quote forms is
                used only to contact you regarding your request and to provide
                services related to blinds, shades, curtains, drapery, and
                motorized window treatments.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-serif text-2xl font-bold text-[#082A55]">
                4. Cookies and Tracking
              </h2>

              <p className="leading-7">
                Our website may use cookies, analytics tools, and advertising
                tracking technologies to understand website traffic, improve user
                experience, and measure marketing performance. These tools may
                collect information such as pages visited, device type, browser
                type, and general location.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-serif text-2xl font-bold text-[#082A55]">
                5. Sharing Your Information
              </h2>

              <p className="leading-7">
                We do not sell your personal information. We may share limited
                information with trusted service providers only when necessary to
                operate our website, manage appointments, process inquiries, or
                provide our services.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-serif text-2xl font-bold text-[#082A55]">
                6. Data Security
              </h2>

              <p className="leading-7">
                We take reasonable steps to protect personal information from
                unauthorized access, misuse, loss, or disclosure. However, no
                online system can be guaranteed to be completely secure.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-serif text-2xl font-bold text-[#082A55]">
                7. Third-Party Links
              </h2>

              <p className="leading-7">
                Our website may include links to third-party websites such as
                Google, social media platforms, or review pages. We are not
                responsible for the privacy practices or content of those
                third-party websites.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-serif text-2xl font-bold text-[#082A55]">
                8. Your Choices
              </h2>

              <p className="leading-7">
                You may contact us to request access, correction, or deletion of
                personal information you have submitted, subject to applicable
                legal and business record requirements.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-serif text-2xl font-bold text-[#082A55]">
                9. Children’s Privacy
              </h2>

              <p className="leading-7">
                Our website and services are not intended for children under the
                age of 13. We do not knowingly collect personal information from
                children.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-serif text-2xl font-bold text-[#082A55]">
                10. Changes to This Policy
              </h2>

              <p className="leading-7">
                We may update this Privacy Policy from time to time. Updates
                will be posted on this page with a revised “Last Updated” date.
              </p>
            </section>

            <section className="rounded-[1.5rem] border border-[#E6E1D8] bg-[#F7F2EA] p-6">
              <h2 className="mb-3 font-serif text-2xl font-bold text-[#082A55]">
                Contact Us
              </h2>

              <p className="leading-7">
                If you have questions about this Privacy Policy or how your
                information is handled, please contact us:
              </p>

              <div className="mt-4 space-y-2 text-sm font-semibold text-[#082A55]">
                <p>EBlind Store</p>
                <p>Phone: +1 312 998 9594</p>
                <p>Email: info@eblindstore.com</p>
                <p>Website: eblindstore.com</p>
              </div>
            </section>
          </div>
        </div> 
      </section>
    </main>
  );
}