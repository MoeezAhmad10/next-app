import React from 'react'
import { Button } from '@/components/ui/button'

type ServiceItem = {
	title: string
	description: string
	deliverables: string[]
}

const services: ServiceItem[] = [
	{
		title: 'UI/UX Design',
		description: 'Clear product flows and high-fidelity interfaces built for usability and conversion.',
		deliverables: ['Wireframes', 'Design systems', 'Interactive prototypes'],
	},
	{
		title: 'Frontend Development',
		description: 'Fast, scalable web apps with modern architecture and maintainable code quality.',
		deliverables: ['Next.js apps', 'Reusable components', 'Performance optimization'],
	},
	{
		title: 'Launch & Growth',
		description: 'Production rollout support with analytics, testing, and iterative product improvements.',
		deliverables: ['Deployment setup', 'A/B testing', 'Conversion tracking'],
	},
]

const Service = () => {
	return (
		<section className="bg-white py-16 sm:py-20">
			<div className="mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-16">
				<div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
					<div>
						<p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Our Services</p>
						<h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
							Strategy, design, and development in one focused team.
						</h2>
						<p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
							We work end-to-end to reduce handoff friction and help you ship outcomes, not just screens.
						</p>
					</div>

					<Button className="w-full bg-slate-900 text-white hover:bg-slate-700 md:w-auto">Book a Discovery Call</Button>
				</div>

				<div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
					{services.map((service) => (
						<article
							key={service.title}
							className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-transform hover:-translate-y-1"
						>
							<h3 className="text-xl font-semibold tracking-tight text-slate-900">{service.title}</h3>
							<p className="mt-3 text-sm leading-6 text-slate-600">{service.description}</p>

							<ul className="mt-5 space-y-2 text-sm text-slate-700">
								{service.deliverables.map((item) => (
									<li key={item} className="rounded-md border border-slate-200 bg-white px-3 py-2">
										{item}
									</li>
								))}
							</ul>
						</article>
					))}
				</div>
			</div>
		</section>
	)
}

export default Service
