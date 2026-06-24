import { siteConfig } from '@/lib/config';

type ReviewSource = 'Google' | 'Thumbtack';

type ReviewItem = {
  name: string;
  source: ReviewSource;
  rating: string;
  date?: string;
  badge?: string;
  title?: string;
  text: string;
  reply?: {
    date?: string;
    text: string;
  };
};

const googleReviewsUrl = 'https://share.google/MW7IOZzkAYFRDyzJ8';

const reviews: ReviewItem[] = [
  // Google Reviews
  {
    name: 'Ahmet Tunahan SANLI',
    source: 'Google',
    rating: '5/5',
    text: 'Excellent Person, Reliably, Good character. Best Effort, Perfect job!!',
  },
  {
    name: 'Gunay Maher',
    source: 'Google',
    rating: '5/5',
    date: '3 weeks ago',
    badge: 'New',
    text: '⭐⭐⭐⭐⭐',
  },
  {
    name: 'Roberto Carlos Lopez',
    source: 'Google',
    rating: '5/5',
    date: '2 weeks ago',
    badge: 'New',
    text: 'Mesut is an excellent person. Initially, I was hesitant because his prices were significantly lower than those of other vendors. However, I can assure you that the service and quality were excellent.',
  },
  {
    name: 'Adkham Abdurakhmanov',
    source: 'Google',
    rating: '5/5',
    date: 'a month ago',
    text: 'They understood our concept perfectly and delivered window treatments that match the style and ambiance of our space. Professional, efficient, and great quality work. We’re very satisfied with the final result.',
  },
  {
    name: 'Sylwia Potoczny',
    source: 'Google',
    rating: '5/5',
    date: '3 weeks ago',
    badge: 'New',
    text: 'Mesut was very responsive and professional — he installed my blinds beautifully! Very happy with my window treatments!',
  },
  {
    name: 'Rachel Zuniga',
    source: 'Google',
    rating: '5/5',
    date: '2 months ago',
    text: 'I had a great experience. Mesut was extremely helpful and knowledgeable. The installation was quick and professional! Will be using them more in the future.',
  },
  {
    name: 'Kashyap Amin',
    source: 'Google',
    rating: '5/5',
    date: 'a month ago',
    text: 'Great job',
  },
  {
    name: 'Nancy Ward',
    source: 'Google',
    rating: '5/5',
    date: 'a month ago',
    text: 'Excellent customer service! Installation of blinds were flawless. Highly recommend this company.',
  },

  // Thumbtack Reviews
  {
    name: 'Gunay M.',
    source: 'Thumbtack',
    rating: '5/5',
    date: 'May 28, 2026',
    text: 'I had an excellent experience from start to finish. My condo has a very unique layout with three different-sized windows in the living room, plus custom curtain needs for my master bedroom and my child’s bedroom. Every room required different measurements, styles, and colors, and the team handled it all flawlessly. They came out to take measurements the same day I called, were professional, punctual, and highly communicative throughout the entire process. The quality of the curtains is outstanding, and the final result completely transformed my home. Everything fits perfectly and gives each room a fresh, polished look. It’s rare to find a company that combines great craftsmanship with such exceptional customer service. I highly recommend them to anyone looking for custom window treatments. They truly exceeded my expectations.',
  },
  {
    name: 'Sylwia P.',
    source: 'Thumbtack',
    rating: '5/5',
    date: 'May 27, 2026',
    text: 'Mesut was very responsive and professional — he installed my blinds beautifully and will definitely reach out to him for future window treatment projects!',
    reply: {
      date: 'May 30, 2026',
      text: 'Thank you so much for your kind words! It was a pleasure working with you. We’re thrilled that you’re happy with your new blinds and truly appreciate your trust in us. We look forward to helping with any future window treatment projects. Thanks again for your support!',
    },
  },
  {
    name: 'Nancy W.',
    source: 'Thumbtack',
    rating: '5/5',
    date: 'May 10, 2026',
    text: 'Mesut at Eblindstore was excellent to work with. He provided blind installation services for a sun porch, office, living room and kitchen. His measurements and installation were flawless. I’m so happy with the blinds I chose as Mesut knew exactly what I was looking for. I highly recommend him and his company for windows treatment services!',
    reply: {
      date: 'May 10, 2026',
      text: 'Thank you so much for your kind words! It was a pleasure working with you, and I’m really glad you’re happy with the results. Enjoy your new blinds!',
    },
  },
  {
    name: 'Lauren S.',
    source: 'Thumbtack',
    rating: '5/5',
    date: 'Oct 7, 2025',
    text: 'Mesut came out right away to measure my windows for blackout blinds. My apartment has very sheer shades in the bedroom and he came up with an excellent solution. He came to install them and all is perfect.',
    reply: {
      date: 'Dec 30, 2025',
      text: 'Thank you very much for your kind review! I’m glad I could find the right blackout solution for your bedroom and that everything turned out perfectly. It was a pleasure helping you from measurement to installation. Please don’t hesitate to reach out if you need anything in the future!',
    },
  },
  {
    name: 'Ryan B.',
    source: 'Thumbtack',
    rating: '5/5',
    date: 'Sep 11, 2025',
    text: 'Mesut did a fantastic job installing new motorized blinds in three different locations. Very responsive throughout the entire process. Came by to show samples and walk me through everything as I am a novice. Highly recommend and will use again for other rooms in the future.',
    reply: {
      date: 'Dec 30, 2025',
      text: 'Thank you so much for your kind words! It was a pleasure working with you and helping you choose the right motorized blinds for your spaces. I’m glad the samples and walkthrough made the process easy and comfortable. Your satisfaction means a lot to me, and I truly appreciate the recommendation. I look forward to working with you again on your future rooms!',
    },
  },
  {
    name: 'Kira F.',
    source: 'Thumbtack',
    rating: '5/5',
    date: 'Apr 20, 2025',
    text: 'Very pleased with our shades and drapes from Eblindstore. Mesut was very responsive from the initial contact for consultation. Very patient, thorough and answered all questions and assisted with directing us to the best look based on what I shared I was looking for. Even came out a second time to show us more samples to assist with our decision. Would highly recommend working with him. We appreciated that he was honest and truly guided us based on our needs and wishes and wasn’t trying to upsell and add in any unnecessary extras. Appreciated his service and would use him again.',
    reply: {
      date: 'Apr 26, 2025',
      text: 'Thank you so much for your kind words! It was a pleasure helping you create the perfect look. I’m always here if you need anything in the future!',
    },
  },
  {
    name: 'Kadir K.',
    source: 'Thumbtack',
    rating: '5/5',
    date: 'Apr 4, 2025',
    text: 'Mesut has done phenomenal job at our restaurant. We got some automated curtains for sun coming in during the day. They have been working really good. No issues at all. Recommended.',
    reply: {
      date: 'Apr 26, 2025',
      text: 'Thank you so much for your kind words! It was a pleasure working with you, and I’m glad you’re happy with the results!',
    },
  },
  {
    name: 'Hari K.',
    source: 'Thumbtack',
    rating: '5/5',
    date: 'Apr 3, 2025',
    text: 'Great experience working with Mesut! Good value and quality of work.',
    reply: {
      date: 'Apr 26, 2025',
      text: 'Thank you so much for your kind words! It was a pleasure working with you, and I’m glad you’re happy with the results!',
    },
  },
  {
    name: 'Cj j.',
    source: 'Thumbtack',
    rating: '5/5',
    date: 'Jan 21, 2025',
    text: 'He responded to my inquiry within minutes. Very professional with beautiful work. I will be using him in the near future.',
    reply: {
      date: 'Jan 24, 2025',
      text: 'Thank you for your kind words! I look forward to working with you again soon.',
    },
  },
  {
    name: 'Funmilola O.',
    source: 'Thumbtack',
    rating: '5/5',
    date: 'Jan 17, 2025',
    text: 'Great job done for an excellent price point! I will DEFINITELY use Mesut again.',
    reply: {
      date: 'Jan 24, 2025',
      text: 'Thank you so much! I’m thrilled you’re happy with the work and look forward to helping you again!',
    },
  },
  {
    name: 'Nizam T.',
    source: 'Thumbtack',
    rating: '5/5',
    date: 'Dec 30, 2024',
    text: 'Excellent service provided by Mesut. Quality curtains from Turkey and installed as per my expectations. Will refer to other clients.',
    reply: {
      date: 'Dec 30, 2024',
      text: 'Thank you, Nizam! We’re thrilled to hear you’re happy with our service and quality curtains. Your support and referral mean so much to us!',
    },
  },
  {
    name: 'Shan L.',
    source: 'Thumbtack',
    rating: '5/5',
    date: 'Dec 6, 2024',
    text: 'It was a pleasure working with Mesut and his team. They helped order and installed the roller shades and drapes for our basement and first floor. He is very professional and knowledgeable about his products. The price is reasonable and the quality of their products is great. We will definitely recommend the company to anyone who wants quality custom window treatments and top service in the Chicagoland area.',
    reply: {
      date: 'Dec 30, 2024',
      text: 'Thank you so much for your kind words and detailed feedback! It was an absolute pleasure working with you and assisting with your window treatments. We’re delighted to hear that you’re happy with the roller shades and drapes for your home. Your recommendation means the world to us, and we look forward to helping you or anyone you refer in the future. Thank you for trusting us with your project!',
    },
  },
  {
    name: 'Nija s.',
    source: 'Thumbtack',
    rating: '5/5',
    date: 'Oct 13, 2024',
    badge: 'Verified',
    text: 'I recently had window treatments installed, and I’m extremely pleased with the result. The quality of the materials is excellent, and they add a stylish touch to the room. The installation was quick and professional, and the functionality is perfect — whether it’s for privacy or light control. Overall, a great blend of form and function. Highly recommend!',
    reply: {
      date: 'Oct 14, 2024',
      text: 'Thank you so much for your kind words! We’re thrilled to hear that you’re happy with both the quality and functionality of your window treatments. It was our pleasure to provide a quick and professional installation, and we’re glad it adds the perfect touch to your room. If you need anything in the future, feel free to reach out!',
    },
  },
  {
    name: 'James D.',
    source: 'Thumbtack',
    rating: '5/5',
    date: 'Aug 23, 2024',
    badge: 'Verified',
    text: 'The slider tube was removed properly and leave the bracket there as I required. The guy is professional and completed the work with care.',
    reply: {
      date: 'Aug 26, 2024',
      text: 'Thank you for your kind words! We’re glad to hear that the job was completed to your satisfaction and that our team provided professional and careful service. We appreciate your feedback!',
    },
  },
  {
    name: 'Ezgi B.',
    source: 'Thumbtack',
    rating: '5/5',
    date: 'Aug 21, 2024',
    title: 'A Blend of Quality and Style!',
    text: 'Mesut Interiors left a lasting impression on me with their stunning window treatments. The variety they offer is truly impressive, catering to different tastes and styles. The quality of the products is top-notch, adding a touch of elegance to my home. The customer service was exceptional, they were attentive and helped me choose the perfect treatments for my windows. Prices is justified by the quality and the aesthetic appeal of their treatments. I would definitely recommend Mesut Interiors to anyone looking to add a stylish touch to their windows.',
    reply: {
      date: 'Aug 26, 2024',
      text: 'Thank you so much for your wonderful feedback! We’re thrilled to hear that you’re happy with the window treatments and our service. Your recommendation means a lot to us!',
    },
  },
  {
    name: 'Nathan J.',
    source: 'Thumbtack',
    rating: '5/5',
    date: 'Aug 16, 2024',
    text: 'Their products are stylish and well-made. Highly recommend!',
    reply: {
      date: 'Aug 17, 2024',
      text: 'Thank you for the recommendation! We are glad you love our products.',
    },
  },
];

const stats = [
  {
    value: '5.0',
    label: 'Average Rating',
  },
  {
    value: '27+',
    label: 'Customer Reviews',
  },
  {
    value: 'Chicago',
    label: 'Local Service',
  },
];

const sourceStyles: Record<
  ReviewSource,
  {
    label: string;
    short: string;
    color: string;
    bg: string;
  }
> = {
  Google: {
    label: 'Review from Google',
    short: 'G',
    color: '#4285F4',
    bg: 'bg-[#4285F4]',
  },
  Thumbtack: {
    label: 'Review from Thumbtack',
    short: 'T',
    color: '#14B8A6',
    bg: 'bg-[#14B8A6]',
  },
};

export default function ReviewsPage() {
  return (
    <main className="overflow-hidden bg-[#F7F2EA]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#041B38] px-4 py-16 text-white lg:py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#C99A3E]/20 blur-3xl" />
          <div className="absolute -right-32 bottom-0 h-[32rem] w-[32rem] rounded-full bg-[#0b4ea2]/25 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.10),transparent_32%)]" />
        </div>

        <div className="container-max relative z-10">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.28em] text-[#C99A3E]">
              Customer Reviews
            </p>

            <h1 className="font-serif text-4xl font-bold leading-[0.98] tracking-[-0.04em] text-white sm:text-5xl lg:text-7xl">
              Trusted by Homeowners Across Chicago.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
              Real feedback from customers who chose EBlind Store for custom
              blinds, shades, curtains, drapery, and motorized window treatments.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">


              <a
                href={googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white/15 bg-white px-7 py-4 text-sm font-extrabold uppercase tracking-[0.12em] text-[#082A55] transition hover:bg-[#C99A3E] hover:text-white"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#4285F4] text-xs font-black text-white">
                  G
                </span>
                View on Google
              </a>


            </div>
          </div>

          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-[1.4rem] border border-white/10 bg-white/[0.07] px-5 py-6 text-center backdrop-blur-md"
              >
                <p className="font-serif text-4xl font-bold text-[#C99A3E]">
                  {item.value}
                </p>

                <p className="mt-2 text-xs font-extrabold uppercase tracking-[0.16em] text-white/70">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="relative bg-[#F7F2EA] py-16 lg:py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-[#C99A3E]/10 blur-3xl" />
          <div className="absolute -right-32 bottom-10 h-[28rem] w-[28rem] rounded-full bg-[#082A55]/10 blur-3xl" />
        </div>

        <div className="container-max relative z-10">
          <div className="mb-12 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#C99A3E]">
                Real Customer Feedback
              </p>

              <h2 className="max-w-3xl font-serif text-4xl font-bold leading-tight tracking-[-0.03em] text-[#082A55] sm:text-5xl">
                What Our Customers Say.
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-7 text-[#64748B]">
                Reviews from Google and Thumbtack customers.
              </p>
            </div>

            <a
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-[#E6E1D8] bg-white px-5 py-3 shadow-[0_14px_35px_rgba(4,27,56,0.06)] transition hover:-translate-y-0.5 hover:border-[#C99A3E]/60 hover:shadow-[0_20px_45px_rgba(4,27,56,0.12)]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#4285F4] text-sm font-black text-white">
                G
              </span>

              <span className="text-sm font-extrabold text-[#082A55]">
                ⭐⭐⭐⭐⭐ Google Rating
              </span>

              <span className="text-[#C99A3E]">↗</span>
            </a>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {reviews.map((review) => {
              const source = sourceStyles[review.source];

              return (
                <article
                  key={`${review.name}-${review.date || review.text}`}
                  className="group flex min-h-[300px] flex-col rounded-[1.6rem] border border-[#E6E1D8] bg-white p-6 shadow-[0_18px_45px_rgba(4,27,56,0.07)] transition duration-300 hover:-translate-y-1 hover:border-[#C99A3E]/45 hover:shadow-[0_28px_70px_rgba(4,27,56,0.13)]"
                >
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-extrabold leading-tight text-[#082A55]">
                        {review.name}
                      </h3>

                      <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-[#C99A3E]">
                        {source.label}
                      </p>
                    </div>

                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${source.bg} text-lg font-black text-white`}
                    >
                      {source.short}
                    </div>
                  </div>

                  <div className="mb-4 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#082A55] px-3 py-1.5 text-xs font-extrabold text-white">
                      {review.rating}
                    </span>

                    <span className="text-sm text-[#C99A3E]">★★★★★</span>

                    {review.date && (
                      <span className="text-xs font-semibold text-[#64748B]">
                        · {review.date}
                      </span>
                    )}

                    {review.badge && (
                      <span className="rounded-full bg-[#C99A3E]/12 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#C99A3E]">
                        {review.badge}
                      </span>
                    )}
                  </div>

                  {review.title && (
                    <h4 className="mb-3 font-serif text-xl font-bold leading-tight text-[#082A55]">
                      {review.title}
                    </h4>
                  )}

                  <p className="text-sm leading-7 text-[#475569]">
                    “{review.text}”
                  </p>

                  {review.reply && (
                    <div className="mt-6 rounded-2xl border border-[#E6E1D8] bg-[#F7F2EA] p-4">
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#082A55]">
                          Owner Reply
                        </p>

                        {review.reply.date && (
                          <p className="text-xs font-semibold text-[#64748B]">
                            {review.reply.date}
                          </p>
                        )}
                      </div>

                      <p className="text-sm leading-6 text-[#475569]">
                        “{review.reply.text}”
                      </p>
                    </div>
                  )}

                  <div className="mt-auto pt-6">
                    <div className="h-px w-full bg-[#E6E1D8]" />

                    <p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-[#64748B]">
                      Verified customer feedback
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#041B38] px-4 py-14 text-white lg:py-16">
        <div className="container-max">
          <div className="flex flex-col items-center justify-between gap-6 rounded-[2rem] border border-white/10 bg-white/[0.06] px-6 py-8 text-center shadow-[0_28px_85px_rgba(0,0,0,0.25)] backdrop-blur sm:px-8 lg:flex-row lg:text-left">
            <div>
              <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                Ready for Your Own 5-Star Experience?
              </p>

              <h2 className="font-serif text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                Let’s Upgrade Your Windows.
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70">
                Book a free consultation and our team will help you choose,
                measure, and install the perfect window treatments for your home.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <a
                href="/#appointment"
                className="inline-flex items-center justify-center rounded-full bg-[#C99A3E] px-7 py-4 text-sm font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_18px_45px_rgba(201,154,62,0.25)] transition hover:bg-white hover:text-[#082A55]"
              >
                Book Free Consultation →
              </a>


            </div>
          </div>
        </div>
      </section>
    </main>
  );
}