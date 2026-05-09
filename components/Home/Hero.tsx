import React from 'react'
import { Button } from '@/components/ui/button'

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-slate-50 via-white to-white">
      <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-cyan-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-24 h-72 w-72 rounded-full bg-amber-200/35 blur-3xl" />

      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-16 sm:px-10 md:py-24 lg:grid-cols-2 lg:items-center lg:px-16">
        <div>
          <p className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-700">
            Product Studio
          </p>

          <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-5xl">
            Build sharper digital products without the usual noise.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            We design and ship web experiences that feel fast, clear, and intentional from first click to checkout.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button className="bg-slate-900 text-white hover:bg-slate-700">Start Your Project</Button>
            <Button variant="outline" className="border-slate-300 text-slate-800 hover:bg-slate-100">
              View Our Work
            </Button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Launch Speed</p>
            <p className="mt-4 text-3xl font-semibold text-slate-900">3x faster</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">From concept to production with focused iteration cycles.</p>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">Client Satisfaction</p>
            <p className="mt-4 text-3xl font-semibold">98%</p>
            <p className="mt-2 text-sm leading-6 text-slate-200">Measured across delivery quality, support, and collaboration.</p>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">What You Get</p>
            <ul className="mt-4 grid gap-3 text-sm text-slate-700 sm:grid-cols-3">
              <li className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">Clear UX direction</li>
              <li className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">Scalable frontend code</li>
              <li className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">Reliable launch support</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Hero