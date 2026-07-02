'use client';

import { testimonials } from '@/data/testimonials';

export default function PowerfullComments() {
	return (
		<section className="relative overflow-hidden bg-[#F7F2EA] py-16 lg:py-12">
			<div className="pointer-events-none absolute inset-0">
				<div className="absolute -left-28 top-10 h-80 w-80 rounded-full bg-[#C99A3E]/10 blur-3xl" />
				<div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#082A55]/10 blur-3xl" />
			</div>

			<div className="container-max relative z-10">
				<div className="mx-auto mb-12 max-w-3xl text-center">
					<p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#C99A3E]">
						Powerful Comments
					</p>

				</div>

				<div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
					{testimonials.map((testimonial, index) => (
						<article
							key={testimonial.id}
							className="group relative overflow-hidden rounded-[1.6rem] border border-[#E6E1D8] bg-white p-6 shadow-[0_18px_45px_rgba(4,27,56,0.08)] transition duration-300 hover:-translate-y-2 hover:border-[#C99A3E]/50 hover:shadow-[0_28px_70px_rgba(4,27,56,0.16)]"
						>
							<div className="absolute left-0 top-0 h-[3px] w-0 bg-[#C99A3E] transition-all duration-300 group-hover:w-full" />

							<div className="absolute right-5 top-5 font-serif text-7xl leading-none text-[#082A55]/5">
								”
							</div>

							<div className="mb-5 flex items-center gap-1">
								{[...Array(testimonial.rating)].map((_, i) => (
									<span key={i} className="text-lg text-[#C99A3E]">
										★
									</span>
								))}
							</div>

							<p className="relative z-10 min-h-[150px] text-base italic leading-8 text-[#475569]">
								“{testimonial.text}”
							</p>

							<div className="mt-7 border-t border-[#E6E1D8] pt-5">
								<div className="flex items-center gap-4">
									<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#082A55] to-[#041B38] font-serif text-lg font-bold text-white shadow-[0_12px_25px_rgba(8,42,85,0.25)]">
										{testimonial.name
											.split(' ')
											.map((part) => part[0])
											.join('')
											.slice(0, 2)}
									</div>

									<div className="min-w-0">
										<p className="font-bold leading-tight text-[#082A55]">
											{testimonial.name}
										</p>

										<p className="mt-1 text-sm text-[#64748B]">
											{testimonial.location}
										</p>
									</div>
								</div>

								{testimonial.product && (
									<div className="mt-4 inline-flex rounded-full border border-[#E6E1D8] bg-[#F7F2EA] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#082A55]">
										{testimonial.product}
									</div>
								)}
							</div>

							<div className="absolute bottom-5 right-5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#C99A3E]/70">
								{String(index + 1).padStart(2, '0')}
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
