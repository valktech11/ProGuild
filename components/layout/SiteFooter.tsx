// components/layout/SiteFooter.tsx
// Shared public footer. Mounted on public/SEO pages that otherwise dead-end,
// so every page feeds internal links to the money pages (verify-license,
// roof-size-calculator) and the content hub. Server-safe: no hooks.
import Link from 'next/link'

const COLS: { heading: string; links: [string, string][] }[] = [
  {
    heading: 'Platform',
    links: [
      ['/search', 'Find a Pro'],
      ['/post-job', 'Request a Pro'],
      ['/jobs', 'Find Work'],
      ['/contractors', 'For Contractors'],
      ['/community', 'Community'],
    ],
  },
  {
    heading: 'Free Tools',
    links: [
      ['/verify-license', 'Contractor License Lookup'],
      ['/roof-size-calculator', 'Roof Size Calculator'],
      ['/roof-visualizer', 'Roof Visualizer'],
      ['/guides', 'Homeowner Guides'],
    ],
  },
  {
    heading: 'Top Trades',
    links: [
      ['/fl/electrician', 'Electrician'],
      ['/fl/plumber', 'Plumber'],
      ['/fl/hvac-technician', 'HVAC'],
      ['/fl/roofing', 'Roofer'],
    ],
  },
  {
    heading: 'Company',
    links: [
      ['/about', 'About'],
      ['/contact', 'Contact'],
      ['/privacy', 'Privacy'],
      ['/terms', 'Terms'],
    ],
  },
]

export default function SiteFooter() {
  return (
    <footer className="border-t" style={{ background: '#FAF9F6', borderColor: '#E8E2D9' }}>
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-wrap gap-y-8 gap-x-16">
          <div className="min-w-[200px]">
            <div className="font-bold text-lg" style={{ color: '#0A1628', fontFamily: "'DM Serif Display', serif" }}>
              ProGuild<span style={{ color: '#0F766E' }}>.ai</span>
            </div>
            <p className="text-sm mt-2 max-w-xs" style={{ color: '#4B5563' }}>
              Verified licensed contractors in Florida. Zero lead fees. Your Craft. Your Guild.
            </p>
          </div>
          {COLS.map(col => (
            <div key={col.heading}>
              <div className="font-bold mb-4 text-xs uppercase tracking-widest" style={{ color: '#6E6456' }}>{col.heading}</div>
              <div className="space-y-3">
                {col.links.map(([href, label]) => (
                  <Link key={href} href={href} className="block text-sm hover:text-teal-700 transition-colors" style={{ color: '#4B5563' }}>
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="border-t mt-10 pt-6 flex flex-wrap items-center justify-between gap-3" style={{ borderColor: '#E8E2D9' }}>
          <div className="text-xs" style={{ color: '#6B7280' }}>© {new Date().getFullYear()} ProGuild.ai</div>
          <div className="text-xs" style={{ color: '#6B7280' }}>License verified against official state licensing boards</div>
        </div>
      </div>
    </footer>
  )
}
