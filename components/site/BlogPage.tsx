'use client';

import { useState } from 'react';
import Link from 'next/link';
import { siteConfig } from '@/lib/config';

type TabKey = 'install' | 'measure';

type AccordionItem = {
  title: string;
  content: React.ReactNode;
};

const tools = [
  'Metal Tape Measure',
  'Flat & Phillips Screwdrivers',
  '1/4″ Nutdriver',
  'Safety Glasses',
  'Drywall Anchors',
  'Pencil',
  'Drill with Bits',
  'Level',
  'Ladder if necessary',
];

const preparation = [
  'Identify inside mount vs. outside mount',
  'Gather everything you need before installation',
  'Double check packaging to make sure you have all necessary hardware',
];

const insideMountSteps = [
  'Mark the bracket locations',
  'Install the brackets',
  'Install the blind or shade',
  'Make sure the blind or shade fits within the window opening',
  'Best for windows with beautiful trim',
];

const outsideMountSteps = [
  'Mark the bracket locations',
  'Install the brackets',
  'Install the blind or shade',
  'Mount the blind or shade outside the window opening',
  'Ideal for increased light control and privacy',
];

const insideMeasureSteps = [
  {
    title: 'Step 1: Measure Width',
    text: 'Measure inside the window frame horizontally in 3 places to the nearest 1/8 inch: top, middle, and bottom. The shortest measurement is your width.',
  },
  {
    title: 'Step 2: Measure Height',
    text: 'Measure inside the window frame vertically in 3 places to the nearest 1/8 inch: left, middle, and right. The longest measurement is your height.',
  },
  {
    title: 'Step 3: Measure Depth',
    text: 'Measure the inside depth to the nearest 1/8 inch at the top of the window frame. Be sure to consider any window obstacles. The shortest measurement is your depth.',
  },
];

const outsideMeasureSteps = [
  {
    title: 'Step 1: Measure Width',
    text: 'Measure horizontally to the nearest 1/8 inch between the outer-most points where you want your window treatments placed. For optimal light control, overlap each side of the window frame by at least an additional 3/4 inch.',
  },
  {
    title: 'Step 2: Measure Height',
    text: 'Measure vertically to the nearest 1/8 inch from the top of where you want the window treatment to be installed to the top of the window sill, or measure to the desired length if there is no sill.',
  },
];

const measuringTips = [
  'Do not take deductions from your measurements.',
  'For inside mount, we will make adjustments to ensure a perfect fit.',
  'For outside mount installed outside of the window trim, you may need extension brackets or spacer blocks to account for trim thickness.',
  'Measure each window, even ones that appear identical.',
  'All measurements should be to the nearest 1/8 inch.',
  'Use a metal tape measure, as cloth ones may stretch.',
];

export default function BlogPage() {
  const [activeTab, setActiveTab] = useState<TabKey>('install');
  const [openItems, setOpenItems] = useState<string[]>(['install-preparation']);

  const toggleItem = (id: string) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const installItems: AccordionItem[] = [
    {
      title: 'General Installation Preparation',
      content: (
        <div className="grid gap-3">
          {preparation.map((item) => (
            <CheckRow key={item}>{item}</CheckRow>
          ))}
        </div>
      ),
    },
    {
      title: 'What You’ll Need to Install Blinds & Shades',
      content: (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {tools.map((tool) => (
            <div
              key={tool}
              className="rounded-2xl border border-[#E6E1D8] bg-white px-5 py-4 shadow-[0_12px_30px_rgba(4,27,56,0.05)]"
            >
              <p className="text-sm font-bold text-[#082A55]">{tool}</p>
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'Inside Mount vs. Outside Mount',
      content: (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <InfoCard
            title="Inside Mount"
            text="The blind or shade fits within the window opening. This is a great choice for windows with beautiful trim and a clean built-in look."
          />

          <InfoCard
            title="Outside Mount"
            text="The blind or shade mounts outside the window opening. This option can provide increased light control and privacy."
          />
        </div>
      ),
    },
    {
      title: 'How to Install Inside Mount Blinds or Shades',
      content: (
        <div>
          <p className="mb-5 text-sm leading-7 text-[#475569]">
            Before marking bracket locations, make sure that your bracket
            placement will not interfere with any components inside the headrail.
            Always check minimum depth requirements for your specific product.
          </p>

          <div className="grid gap-3">
            {insideMountSteps.map((step, index) => (
              <StepRow key={step} number={index + 1}>
                {step}
              </StepRow>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: 'How to Install Outside Mount Blinds or Shades',
      content: (
        <div>
          <div className="mb-5 rounded-[1.5rem] border border-[#C99A3E]/30 bg-[#C99A3E]/10 p-5">
            <p className="text-sm font-bold leading-7 text-[#082A55]">
              Important: The brackets must be flush against a flat mounting
              surface. Do not mount brackets on curved molding.
            </p>
          </div>

          <div className="grid gap-3">
            {outsideMountSteps.map((step, index) => (
              <StepRow key={step} number={index + 1} dark>
                {step}
              </StepRow>
            ))}
          </div>
        </div>
      ),
    },
  ];

  const measureItems: AccordionItem[] = [
    {
      title: 'Before Measuring: Choose Inside or Outside Mount',
      content: (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <InfoCard
            title="Inside Mount"
            text="Inside mount gives a clean, integrated look and is the most popular choice. The window frame must have enough required minimum depth for your selected window treatment. A common measuring mistake is not considering the depth needed before choosing inside mount."
          />

          <InfoCard
            title="Outside Mount"
            text="Outside mount makes windows appear larger and provides superior light control. It is commonly chosen when inside mount is not an option because the window frame does not have enough depth."
          />
        </div>
      ),
    },
    {
      title: 'How to Measure Inside Mount Blinds & Shades',
      content: (
        <div className="grid gap-3">
          {insideMeasureSteps.map((step, index) => (
            <StepContentCard
              key={step.title}
              number={index + 1}
              title={step.title}
              text={step.text}
            />
          ))}
        </div>
      ),
    },
    {
      title: 'How to Measure Outside Mount Blinds & Shades',
      content: (
        <div className="grid gap-3">
          {outsideMeasureSteps.map((step, index) => (
            <StepContentCard
              key={step.title}
              number={index + 1}
              title={step.title}
              text={step.text}
              dark
            />
          ))}
        </div>
      ),
    },
    {
      title: 'Measuring Tips',
      content: (
        <div className="grid gap-3">
          {measuringTips.map((tip) => (
            <CheckRow key={tip}>{tip}</CheckRow>
          ))}
        </div>
      ),
    },
  ];

  const currentItems = activeTab === 'install' ? installItems : measureItems;
  const tabPrefix = activeTab;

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
              Blog & Guides
            </p>

            <h1 className="font-serif text-4xl font-bold leading-[0.98] tracking-[-0.04em] text-white sm:text-5xl lg:text-7xl">
              Installation & Measuring Guides
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
              Learn how to prepare, measure, and understand the basic
              installation process for custom blinds and shades.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="/#appointment"
                className="inline-flex items-center justify-center rounded-full bg-[#C99A3E] px-7 py-4 text-sm font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_18px_45px_rgba(201,154,62,0.25)] transition hover:bg-white hover:text-[#082A55]"
              >
                Book Free Consultation
              </a>

              <a
                href={`tel:${siteConfig.phone.replace(/[^\d+]/g, '')}`}
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.08] px-7 py-4 text-sm font-extrabold uppercase tracking-[0.12em] text-white transition hover:bg-white hover:text-[#082A55]"
              >
                📞 {siteConfig.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="relative py-16 lg:py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-[#C99A3E]/10 blur-3xl" />
          <div className="absolute -right-32 bottom-10 h-[28rem] w-[28rem] rounded-full bg-[#082A55]/10 blur-3xl" />
        </div>

        <div className="container-max relative z-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.72fr_0.28fr] lg:gap-12">
            {/* Main Article */}
            <article className="overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-white shadow-[0_28px_80px_rgba(4,27,56,0.10)]">
              <div className="relative h-[280px] overflow-hidden bg-[#041B38] sm:h-[380px] lg:h-[440px]">
                <img
                  src="/images/hero-blinds-bg.png"
                  alt="Window blinds and shades guide"
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#041B38]/75 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 right-6">
                  <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                    Eblindstore Guide
                  </p>

                  <h2 className="font-serif text-3xl font-bold leading-tight text-white sm:text-4xl">
                    {activeTab === 'install'
                      ? 'How to Install Window Blinds & Shades'
                      : 'How to Measure Window Blinds & Shades'}
                  </h2>
                </div>
              </div>

              <div className="p-6 sm:p-8 lg:p-10">
                {/* Tabs */}
                <div className="mb-8 grid grid-cols-1 gap-3 rounded-[1.5rem] border border-[#E6E1D8] bg-[#F7F2EA] p-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('install');
                      setOpenItems(['install-0']);
                    }}
                    className={`rounded-[1.15rem] px-5 py-4 text-sm font-extrabold uppercase tracking-[0.12em] transition ${
                      activeTab === 'install'
                        ? 'bg-[#082A55] text-white shadow-[0_14px_35px_rgba(8,42,85,0.18)]'
                        : 'bg-white text-[#082A55] hover:bg-[#082A55] hover:text-white'
                    }`}
                  >
                    How to Install
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('measure');
                      setOpenItems(['measure-0']);
                    }}
                    className={`rounded-[1.15rem] px-5 py-4 text-sm font-extrabold uppercase tracking-[0.12em] transition ${
                      activeTab === 'measure'
                        ? 'bg-[#082A55] text-white shadow-[0_14px_35px_rgba(8,42,85,0.18)]'
                        : 'bg-white text-[#082A55] hover:bg-[#082A55] hover:text-white'
                    }`}
                  >
                    How to Measure
                  </button>
                </div>

                <p className="mb-8 text-base leading-8 text-[#475569]">
                  {activeTab === 'install'
                    ? 'Installing custom blinds, shades, and shutters may seem daunting, but it can be easy by using standard tools and following simple guidelines. For complete and detailed instructions, always refer to the specific product installation guide provided with your order.'
                    : 'Before measuring, decide whether your blinds or shades will be inside mount or outside mount. This choice affects measurement, light control, privacy, and the final appearance of your window treatment.'}
                </p>

                {/* Accordion */}
                <div className="space-y-4">
                  {currentItems.map((item, index) => {
                    const id = `${tabPrefix}-${index}`;
                    const isOpen = openItems.includes(id);

                    return (
                      <div
                        key={id}
                        className="overflow-hidden rounded-[1.5rem] border border-[#E6E1D8] bg-white shadow-[0_12px_35px_rgba(4,27,56,0.05)]"
                      >
                        <button
                          type="button"
                          onClick={() => toggleItem(id)}
                          className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition hover:bg-[#F7F2EA]"
                        >
                          <span className="font-serif text-xl font-bold leading-tight text-[#082A55] sm:text-2xl">
                            {item.title}
                          </span>

                          <span
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-2xl font-light transition ${
                              isOpen
                                ? 'rotate-45 bg-[#C99A3E] text-white'
                                : 'bg-[#082A55] text-white'
                            }`}
                          >
                            +
                          </span>
                        </button>

                        <div
                          className={`grid transition-all duration-300 ease-out ${
                            isOpen
                              ? 'grid-rows-[1fr] opacity-100'
                              : 'grid-rows-[0fr] opacity-0'
                          }`}
                        >
                          <div className="overflow-hidden">
                            <div className="border-t border-[#E6E1D8] bg-[#F7F2EA]/45 p-5 sm:p-6">
                              {item.content}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-[1.8rem] border border-[#E6E1D8] bg-white p-6 shadow-[0_18px_45px_rgba(4,27,56,0.08)]">
                <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                  Need Help?
                </p>

                <h3 className="font-serif text-2xl font-bold text-[#082A55]">
                  Let Our Team Handle It.
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#64748B]">
                  Not sure about measuring or installing? Book a free
                  consultation and our team can guide you through the best
                  solution for your home.
                </p>

                <a
                  href="/#appointment"
                  className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#C99A3E] px-6 py-4 text-sm font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_18px_45px_rgba(201,154,62,0.25)] transition hover:bg-[#082A55]"
                >
                  Book Free Consultation
                </a>
              </div>

              <div className="rounded-[1.8rem] border border-[#E6E1D8] bg-white p-6 shadow-[0_18px_45px_rgba(4,27,56,0.08)]">
                <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                  Explore Products
                </p>

                <div className="space-y-3">
                  {[
                    
                    { label: 'Blackout Solutions', href: '/products/blackout-solutions-mr3zty34' },
                    { label: 'Dual Shades', href: '/products/dual-shades-mr3z4ihr' },
                    { label: 'Solar & Screen Shades', href: 'products/solar-and-screen-shades-mr3yeb31' },
                    { label: 'Motorized Shades', href: '/products/motorized-shades-mr3vr9tp' },
                    { label: 'Roller Shades', href: '/products/roller-shades-mr40e682' },
                    { label: 'Custom Drapery', href: '/products/custom-drapery-mr3xstue' },

                  ].map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="flex items-center justify-between rounded-2xl border border-[#E6E1D8] bg-[#F7F2EA] px-4 py-3 text-sm font-bold text-[#082A55] transition hover:border-[#C99A3E]/60 hover:bg-white"
                    >
                      {item.label}
                      <span className="text-[#C99A3E]">→</span>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}

function CheckRow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-[#E6E1D8] bg-white px-5 py-4 shadow-[0_12px_30px_rgba(4,27,56,0.04)]">
      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#082A55] text-xs font-bold text-white">
        ✓
      </span>

      <p className="text-sm font-semibold leading-6 text-[#334155]">
        {children}
      </p>
    </div>
  );
}

function StepRow({
  number,
  children,
  dark = false,
}: {
  number: number;
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-[#E6E1D8] bg-white px-5 py-4 shadow-[0_12px_30px_rgba(4,27,56,0.05)]">
      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white ${
          dark ? 'bg-[#082A55]' : 'bg-[#C99A3E]'
        }`}
      >
        {String(number).padStart(2, '0')}
      </span>

      <p className="text-sm font-semibold leading-6 text-[#334155]">
        {children}
      </p>
    </div>
  );
}

function InfoCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-[1.5rem] border border-[#E6E1D8] bg-white p-6 shadow-[0_12px_30px_rgba(4,27,56,0.05)]">
      <h4 className="font-serif text-2xl font-bold text-[#082A55]">{title}</h4>

      <p className="mt-3 text-sm leading-7 text-[#64748B]">{text}</p>
    </div>
  );
}

function StepContentCard({
  number,
  title,
  text,
  dark = false,
}: {
  number: number;
  title: string;
  text: string;
  dark?: boolean;
}) {
  return (
    <div className="rounded-[1.5rem] border border-[#E6E1D8] bg-white p-5 shadow-[0_12px_30px_rgba(4,27,56,0.05)]">
      <div className="mb-3 flex items-center gap-3">
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white ${
            dark ? 'bg-[#082A55]' : 'bg-[#C99A3E]'
          }`}
        >
          {String(number).padStart(2, '0')}
        </span>

        <h4 className="text-base font-extrabold text-[#082A55]">{title}</h4>
      </div>

      <p className="text-sm leading-7 text-[#64748B]">{text}</p>
    </div>
  );
}