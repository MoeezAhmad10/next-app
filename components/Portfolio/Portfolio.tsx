import { Button } from '@/components/ui/button'

type Project = {
  title: string
  category: string
  description: string
  metrics: string[]
  tags: string[]
}

const projects: Project[] = [
  {
    title: 'Nova Commerce',
    category: 'E-commerce Redesign',
    description:
      'A focused storefront redesign that simplified discovery, improved product storytelling, and increased checkout completion.',
    metrics: ['+32% conversions', '42% faster checkout', 'Mobile-first flow'],
    tags: ['Next.js', 'UI Design', 'Conversion'],
  },
  {
    title: 'Atlas Dashboard',
    category: 'Analytics Platform',
    description:
      'A data-heavy product interface with clearer hierarchy, faster access to insights, and a cleaner information architecture.',
    metrics: ['2x faster workflows', 'Reduced support tickets', 'Better readability'],
    tags: ['React', 'Data Viz', 'Systems'],
  },
  {
    title: 'Bloom Branding',
    category: 'Brand Identity',
    description:
      'A complete brand system for a wellness startup — logo, color language, type scale, and component library for their web presence.',
    metrics: ['Full design system', 'Launch in 3 weeks', 'Raised Series A'],
    tags: ['Branding', 'Figma', 'Strategy'],
  },
]

const highlights = [
  { label: 'Projects shipped', value: '12+' },
  { label: 'Avg. performance lift', value: '30%' },
  { label: 'Client satisfaction', value: '4.9/5' },
]

const processSteps = ['Discovery', 'Design system', 'Build & launch']

export default function Portfolio() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-16">

        {/* Header */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              Portfolio
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Design and development work that is sharp, modern, and measurable.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              A curated collection of product, brand, and frontend work built to improve clarity,
              conversion, and user trust.
            </p>
          </div>

          <Button className="w-full shrink-0 bg-slate-900 text-white hover:bg-slate-700 md:w-auto">
            View All Work
          </Button>
        </div>

        {/* Stat strip */}
        <div className="mt-10 grid grid-cols-3 divide-x divide-slate-200 rounded-2xl border border-slate-200 bg-slate-50">
          {highlights.map((item) => (
            <div key={item.label} className="px-6 py-5 text-center">
              <p className="text-2xl font-semibold text-slate-900">{item.value}</p>
              <p className="mt-1 text-xs text-slate-500">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Featured + Process row */}
        <div className="mt-8 grid gap-5 lg:grid-cols-3">

          {/* Featured project */}
          <article className="rounded-2xl border border-slate-200 bg-slate-900 p-7 text-white lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
              Featured Project
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight">Nova Commerce</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              A complete e-commerce redesign focused on stronger product storytelling, better mobile
              flow, and higher checkout completion.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {['+32% conversions', '42% faster checkout', 'Mobile-first journey'].map((metric) => (
                <div
                  key={metric}
                  className="rounded-lg border border-white/10 bg-white/10 px-4 py-3 text-sm text-slate-100"
                >
                  {metric}
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {['UI Design', 'Next.js', 'Conversion'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            <Button className="mt-7 bg-white text-slate-900 hover:bg-slate-100">
              Read Case Study
            </Button>
          </article>

          {/* Process card */}
          <article className="rounded-2xl border border-slate-200 bg-slate-50 p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              Process
            </p>
            <h3 className="mt-3 text-xl font-semibold tracking-tight text-slate-900">
              Clear, repeatable delivery
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Every project is structured around research, design, execution, and launch support so
              the final result is usable and maintainable.
            </p>

            <div className="mt-6 space-y-3">
              {processSteps.map((step, index) => (
                <div
                  key={step}
                  className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
                    0{index + 1}
                  </div>
                  <p className="text-sm text-slate-700">{step}</p>
                </div>
              ))}
            </div>

            <Button
              variant="outline"
              className="mt-6 w-full border-slate-300 text-slate-800 hover:bg-slate-100"
            >
              View Workflow
            </Button>
          </article>
        </div>

        {/* Project cards */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-transform hover:-translate-y-1"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                    0{index + 1}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-900">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">{project.category}</p>
                </div>
                <span className="shrink-0 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-500">
                  Case Study
                </span>
              </div>

              <p className="mt-4 text-sm leading-6 text-slate-600">{project.description}</p>

              <ul className="mt-5 space-y-2 text-sm text-slate-700">
                {project.metrics.map((metric) => (
                  <li
                    key={metric}
                    className="rounded-md border border-slate-200 bg-white px-3 py-2"
                  >
                    {metric}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Button
                variant="outline"
                className="mt-6 w-full border-slate-300 text-slate-800 hover:bg-slate-100"
              >
                Read Case Study
              </Button>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}