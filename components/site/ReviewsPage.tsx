import { siteConfig } from '@/lib/config';
const googleReviewsUrl = 'https://share.google/MW7IOZzkAYFRDyzJ8';

type ReviewItem = {
  name: string;
  source: string;
  rating: string;
  date?: string;
  badge?: string;
  text: string;
};

const reviews: ReviewItem[] = [
  {
    name: 'Ahmet Tunahan SANLI',
    source: 'Review from Google',
    rating: '5/5',
    text: 'Excellent Person, Reliably, Good character. Best Effort, Perfect job!!',
  },
  {
    name: 'Gunay Maher',
    source: 'Review from Google',
    rating: '5/5',
    date: '3 weeks ago',
    badge: 'New',
    text: '⭐⭐⭐⭐⭐',
  },
  {
    name: 'Roberto Carlos Lopez',
    source: 'Review from Google',
    rating: '5/5',
    date: '2 weeks ago',
    badge: 'New',
    text: 'Mesut is an excellent person. Initially, I was hesitant because his prices were significantly lower than those of other vendors. However, I can assure you that the service and quality were excellent.',
  },
  {
    name: 'Adkham Abdurakhmanov',
    source: 'Review from Google',
    rating: '5/5',
    date: 'a month ago',
    text: 'They understood our concept perfectly and delivered window treatments that match the style and ambiance of our space. Professional, efficient, and great quality work. We’re very satisfied with the final result.',
  },
  {
    name: 'Sylwia Potoczny',
    source: 'Review from Google',
    rating: '5/5',
    date: '3 weeks ago',
    badge: 'New',
    text: 'Mesut was very responsive and professional — he installed my blinds beautifully! Very happy with my window treatments!',
  },
  {
    name: 'Rachel Zuniga',
    source: 'Review from Google',
    rating: '5/5',
    date: '2 months ago',
    text: 'I had a great experience. Mesut was extremely helpful and knowledgeable. The installation was quick and professional! Will be using them more in the future.',
  },
  {
    name: 'Kashyap Amin',
    source: 'Review from Google',
    rating: '5/5',
    date: 'a month ago',
    text: 'Great job',
  },
  {
    name: 'Nancy Ward',
    source: 'Review from Google',
    rating: '5/5',
    date: 'a month ago',
    text: 'Excellent customer service! Installation of blinds were flawless. Highly recommend this company.',
  },
];

const stats = [
  {
    value: '5.0',
    label: 'Average Rating',
  },
  {
    value: '100%',
    label: 'Customer Focused',
  },
  {
    value: 'Chicago',
    label: 'Local Service',
  },
];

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

              <a
                href={`tel:${siteConfig.phone.replace(/[^\d+]/g, '')}`}
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.08] px-7 py-4 text-sm font-extrabold uppercase tracking-[0.12em] text-white transition hover:bg-white hover:text-[#082A55]"
              >
                📞 {siteConfig.phone}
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
                Google Reviews
              </p>

              <h2 className="max-w-3xl font-serif text-4xl font-bold leading-tight tracking-[-0.03em] text-[#082A55] sm:text-5xl">
                What Our Customers Say.
              </h2>
            </div>

            <div className="rounded-full border border-[#E6E1D8] bg-white px-5 py-3 shadow-[0_14px_35px_rgba(4,27,56,0.06)]">
              <p className="text-sm font-extrabold text-[#082A55]">
                ⭐⭐⭐⭐⭐ Google Rating
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {reviews.map((review) => (
              <article
                key={`${review.name}-${review.date || review.text}`}
                className="group flex min-h-[280px] flex-col rounded-[1.6rem] border border-[#E6E1D8] bg-white p-6 shadow-[0_18px_45px_rgba(4,27,56,0.07)] transition duration-300 hover:-translate-y-1 hover:border-[#C99A3E]/45 hover:shadow-[0_28px_70px_rgba(4,27,56,0.13)]"
              >
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-extrabold leading-tight text-[#082A55]">
                      {review.name}
                    </h3>

                    <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-[#C99A3E]">
                      {review.source}
                    </p>
                  </div>

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F7F2EA] text-lg font-black text-[#082A55]">
                    G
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

                <p className="text-sm leading-7 text-[#475569]">
                  “{review.text}”
                </p>

                <div className="mt-auto pt-6">
                  <div className="h-px w-full bg-[#E6E1D8]" />

                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-[#64748B]">
                    Verified customer feedback
                  </p>
                </div>
              </article>
            ))}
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

            <a
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full border border-white/15 bg-white px-7 py-4 text-sm font-extrabold uppercase tracking-[0.12em] text-[#082A55] transition hover:bg-[#C99A3E] hover:text-white"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#4285F4] text-xs font-black text-white">
                G
              </span>
              View on Google
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}