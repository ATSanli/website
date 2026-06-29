import Link from 'next/link';

type ProjectCard = {
  id: string;
  title: string;
  businessName: string | null;
  homeownerName: string | null;
  projectType: string | null;
  location: string | null;
  shortDescription: string | null;
  story: string | null;
  productUsed: string | null;
  imageUrl: string;
  sortOrder: number;
  isFeatured: boolean;
  createdAt: Date;
};

export default function ProjectsPage({ projects }: { projects: ProjectCard[] }) {
  const featuredCount = projects.filter((project) => project.isFeatured).length;
  const uniqueTypes = new Set(
    projects
      .map((project) => project.projectType)
      .filter((projectType): projectType is string => Boolean(projectType))
  ).size;

  return (
    <main className="min-h-screen bg-[#F7F2EA]">
      <section className="relative overflow-hidden bg-[#041B38] py-16 text-white lg:py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#C99A3E]/20 blur-3xl" />
          <div className="absolute -right-32 bottom-0 h-[30rem] w-[30rem] rounded-full bg-[#0b4ea2]/20 blur-3xl" />
        </div>

        <div className="container-max relative z-10">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.25em] text-[#C99A3E]">
                Our Projects
              </p>

              <h1 className="font-serif text-5xl font-bold leading-[0.95] tracking-[-0.04em] text-[#FFF9E5] sm:text-6xl lg:text-7xl">
                Our Projects
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
                Real homes, restaurants, offices, and spaces transformed with
                custom window treatments in the Chicago area.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/#appointment"
                  className="rounded-full bg-[#C99A3E] px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_16px_35px_rgba(201,154,62,0.25)] transition hover:bg-white hover:text-[#082A55]"
                >
                  Request Free Quote
                </Link>

                <Link
                  href="/"
                  className="rounded-full border border-white/20 bg-white/10 px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-white hover:text-[#082A55]"
                >
                  Back to Home
                </Link>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/10 p-5 shadow-[0_28px_80px_rgba(0,0,0,0.25)] backdrop-blur">
              <div className="grid grid-cols-3 gap-3">
                <StatBox label="Projects" value={projects.length} />
                <StatBox label="Featured" value={featuredCount} />
                <StatBox label="Styles" value={uniqueTypes || 1} />
              </div>

              <div className="mt-5 rounded-[1.5rem] border border-white/10 bg-white/10 p-5">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#C99A3E]">
                  What customers see
                </p>

                <div className="mt-4 space-y-2 text-sm leading-6 text-white/75">
                  <p>Business: Chicago Turkish Restaurant</p>
                  <p>Homeowner: Sarah M.</p>
                  <p>This looks like my restaurant.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-16 lg:py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-[#C99A3E]/10 blur-3xl" />
          <div className="absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[#082A55]/10 blur-3xl" />
        </div>

        <div className="container-max relative z-10">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#C99A3E]">
                Completed Projects
              </p>

              <h2 className="font-serif text-4xl font-bold leading-tight tracking-[-0.03em] text-[#082A55] sm:text-5xl">
                Browse Real Transformations
              </h2>
            </div>

            <Link
              href="/#appointment"
              className="rounded-full bg-[#082A55] px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#041B38]"
            >
              Book Consultation
            </Link>
          </div>

          {projects.length === 0 ? (
            <div className="rounded-[2rem] border border-[#E6E1D8] bg-white p-10 text-center shadow-[0_18px_50px_rgba(4,27,56,0.08)]">
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#F7F2EA] text-3xl">
                🖼️
              </div>

              <h3 className="text-2xl font-bold text-[#082A55]">No projects added yet.</h3>

              <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#64748B]">
                Admin panelden proje ekleyince burada görünecek.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {projects.map((project, index) => (
                <article
                  key={project.id}
                  className={`group relative overflow-hidden rounded-[1.6rem] border border-[#E6E1D8] bg-white shadow-[0_18px_45px_rgba(4,27,56,0.08)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_28px_70px_rgba(4,27,56,0.16)] ${
                    index === 0 ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div className={`relative bg-[#F7F2EA] ${index === 0 ? 'h-[460px]' : 'h-80'}`}>
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#041B38]/85 via-[#041B38]/15 to-transparent opacity-90" />

                    <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                      <span className="rounded-full bg-white/90 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#082A55] shadow-sm backdrop-blur">
                        {project.projectType || 'Completed Project'}
                      </span>

                      {project.isFeatured && (
                        <span className="rounded-full bg-[#C99A3E] px-4 py-2 text-xs font-extrabold uppercase tracking-[0.14em] text-white shadow-sm">
                          Featured
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-5 left-5 right-5">
                      <h3 className="font-serif text-2xl font-bold leading-tight text-white sm:text-3xl">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm font-medium text-white/75">
                        Project #{String(index + 1).padStart(2, '0')}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 p-6">
                    <div className="space-y-1 text-sm text-[#082A55]">
                      {project.businessName && (
                        <p>
                          <span className="font-bold">Business:</span> {project.businessName}
                        </p>
                      )}

                      {project.homeownerName && (
                        <p>
                          <span className="font-bold">Homeowner:</span> {project.homeownerName}
                        </p>
                      )}

                      {project.location && (
                        <p>
                          <span className="font-bold">Location:</span> {project.location}
                        </p>
                      )}

                      {project.productUsed && (
                        <p>
                          <span className="font-bold">Product Used:</span> {project.productUsed}
                        </p>
                      )}
                    </div>

                    {project.shortDescription && (
                      <p className="text-sm leading-6 text-[#64748B]">{project.shortDescription}</p>
                    )}

                    {project.story && (
                      <details className="rounded-2xl border border-[#E6E1D8] bg-[#F7F2EA] p-4">
                        <summary className="cursor-pointer list-none text-sm font-bold text-[#082A55]">
                          Read Project Story
                        </summary>
                        <p className="mt-3 text-sm leading-7 text-[#475569]">{project.story}</p>
                      </details>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mx-auto mt-14 max-w-4xl overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-white shadow-[0_24px_70px_rgba(4,27,56,0.10)]">
            <div className="grid grid-cols-1 items-center gap-6 p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                  Like what you see?
                </p>

                <h3 className="font-serif text-3xl font-bold leading-tight text-[#082A55] sm:text-4xl">
                  Let’s Design Your Window Treatments.
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#64748B] sm:text-base">
                  Book a free consultation and get expert guidance for your
                  blinds, shades, curtains, or motorized window treatments.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <Link
                  href="/#appointment"
                  className="rounded-full bg-[#082A55] px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_16px_35px_rgba(8,42,85,0.25)] transition hover:bg-[#041B38]"
                >
                  Request Free Quote
                </Link>

                <Link
                  href="/"
                  className="rounded-full border border-[#082A55]/20 bg-[#F7F2EA] px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] text-[#082A55] transition hover:border-[#082A55] hover:bg-[#082A55] hover:text-white"
                >
                  Return Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function StatBox({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-[1.25rem] border border-white/10 bg-white/10 px-4 py-5 text-center">
      <p className="text-3xl font-bold text-white">{value}</p>
      <p className="mt-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/60">
        {label}
      </p>
    </div>
  );
}
