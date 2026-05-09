import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/service' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Contact', href: '/contact' }
]

const Header = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 sm:px-10 lg:px-16">
        <Link href="#" className="text-xl font-semibold tracking-tight text-slate-900">
          Next App
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/signin">
            <Button variant="ghost" className="hidden text-slate-700 md:inline-flex">
              Sign in
            </Button>
          </Link>
          <Link href="/getstarted">
            <Button className="bg-slate-900 text-white hover:bg-slate-700">Get Started</Button>
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Header