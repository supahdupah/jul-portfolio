'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { name: 'Overview', href: '/' },
  { name: 'Digitals', href: '/digitals' },
  { name: 'Photos', href: '/photos' },
  { name: 'Videos', href: '/videos' },
  { name: 'Commercial-TBD', href: '/commercial' },
  { name: 'Motion-TBD', href: '/motion' },
  { name: 'Collabs-TBD', href: '/collabs' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="app-sidebar">
      <div className="sidebar-inner">
        <div>
          <h1 className="sidebar-logo">M JULIA B V</h1>
          <a
            className="sidebar-subtitle sidebar-instagram"
            href="https://www.instagram.com/jijijii.png/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="sidebar-instagram-icon"
            >
              <path d="M7.75 2h8.5A5.76 5.76 0 0 1 22 7.75v8.5A5.76 5.76 0 0 1 16.25 22h-8.5A5.76 5.76 0 0 1 2 16.25v-8.5A5.76 5.76 0 0 1 7.75 2Zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-2.2a1.05 1.05 0 1 1 0 2.1 1.05 1.05 0 0 1 0-2.1Z" />
            </svg>
            @jijijii.png
          </a>
        </div>

        <nav className="sidebar-nav">
          {links.map((link) => {
            const active = pathname === link.href

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`sidebar-link ${active ? 'active' : ''}`}
              >
                {link.name}
              </Link>
            )
          })}
        </nav>

        <div className="sidebar-footer">C @ZZ</div>
      </div>
    </aside>
  )
}
