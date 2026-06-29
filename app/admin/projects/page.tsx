import ProjectsAdmin from '@/components/admin/ProjectsAdmin';

export const dynamic = 'force-dynamic';

export default function AdminProjectsPage() {
  return (
    <div className="min-h-screen bg-[#F7F2EA]">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-[#C99A3E]/10 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[#082A55]/10 blur-3xl" />
      </div>

      <main className="relative z-10 mx-auto max-w-7xl px-4 py-8 md:px-6 lg:px-8 lg:py-10">
        <div className="mb-8 overflow-hidden rounded-[2rem] border border-[#E6E1D8] bg-white shadow-[0_24px_70px_rgba(4,27,56,0.10)]">
          <div className="grid grid-cols-1 gap-6 p-6 md:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C99A3E]">
                Admin Panel
              </p>

              <h1 className="text-3xl font-bold tracking-[-0.03em] text-[#082A55] md:text-4xl">
                Our Projects Management
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#64748B]">
                Add real completed jobs here. These cards power the public
                Our Projects page and stay separate from the gallery system.
              </p>
            </div>

            <div className="rounded-[1.5rem] border border-[#E6E1D8] bg-[#F7F2EA] p-5">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#C99A3E]">
                Public Section
              </p>

              <p className="mt-2 text-lg font-bold text-[#082A55]">/gallery</p>

              <p className="mt-2 text-sm leading-6 text-[#64748B]">
                Active projects appear on the public projects page immediately
                after saving.
              </p>
            </div>
          </div>
        </div>

        <ProjectsAdmin />
      </main>
    </div>
  );
}
