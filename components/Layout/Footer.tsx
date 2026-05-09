import React from 'react'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="relative mt-24 border-t border-slate-200 bg-linear-to-b from-white to-slate-50">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-14 sm:px-10 lg:grid-cols-3 lg:px-16">
        <div>
          <h3 className="text-xl font-semibold tracking-tight text-slate-900">Next App</h3>
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-600">
            Building clean digital experiences with speed, clarity, and purpose.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-900">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            <li><a href="#" className="transition-colors hover:text-slate-900">Home</a></li>
            <li><a href="#" className="transition-colors hover:text-slate-900">Services</a></li>
            <li><a href="#" className="transition-colors hover:text-slate-900">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-900">Stay Updated</h4>
          <p className="mt-3 text-sm text-slate-600">Get product updates and curated insights.</p>
          <form className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="Email address"
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-slate-900"
            />
            <button
              type="button"
              className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-slate-200 px-6 py-5 text-center text-xs text-slate-500 sm:px-10 lg:px-16">
        Copyright {year} Next App. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer