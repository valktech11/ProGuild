import type { Metadata } from 'next'
import { cache } from 'react'
import { notFound, redirect } from 'next/navigation'
import { getSupabaseAdmin } from '@/lib/supabase'
import { proDisplayName, tradeDisplayName } from '@/lib/utils'
import ProfileClient from './ProfileClient'

// Per-profile metadata is cached and regenerated at most once a day (profiles
// change rarely); avoids a DB hit per crawl across the 100k+ profile pages.
export const revalidate = 86400

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

type ProMeta = {
  id: string
  slug: string | null
  full_name: string | null
  city: string | null
  state: string | null
  license_number: string | null
  license_expiry_date: string | null
  license_status: string | null
  bio: string | null
  is_claimed: boolean | null
  is_test: boolean | null
  is_verified: boolean | null
  phone: string | null
  plan_tier: string | null
  trial_ends_at: string | null
  years_experience: number | null
  avg_rating: number | null
  review_count: number | null
  profile_photo_url: string | null
  cover_image_url: string | null
  available_for_work: boolean | null
  insurance_status: string | null
  insurance_expiry_date: string | null
  osha_card_type: string | null
  osha_card_expiry: string | null
  trade_category: { slug: string | null; category_name: string | null } | null
}

// cache() dedupes this across generateMetadata + Page within one request —
// one DB hit per crawl/visit, not two.
const fetchPro = cache(async (idOrSlug: string): Promise<ProMeta | null> => {
  try {
    const col = UUID_RE.test(idOrSlug) ? 'id' : 'slug'
    const { data } = await getSupabaseAdmin()
      .from('pros')
      .select('id, slug, full_name, city, state, license_number, license_expiry_date, license_status, bio, is_claimed, is_test, is_verified, phone, plan_tier, trial_ends_at, years_experience, avg_rating, review_count, profile_photo_url, cover_image_url, available_for_work, insurance_status, insurance_expiry_date, osha_card_type, osha_card_expiry, trade_category:trade_categories(slug, category_name)')
      .eq(col, idOrSlug)
      .maybeSingle()
    return (data as ProMeta | null) ?? null
  } catch {
    return null
  }
})

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
  const { id } = await params
  const pro = await fetchPro(id)

  if (!pro) {
    // Unknown id/slug — don't let crawlers index a not-found shell.
    return {
      title: 'Contractor Profile | ProGuild',
      robots: { index: false, follow: true },
    }
  }

  const displayName = proDisplayName(pro.full_name || '') || 'Contractor'
  const rawTrade = tradeDisplayName(pro.trade_category?.slug || pro.trade_category?.category_name)
  const trade = rawTrade === '—' ? 'Contractor' : rawTrade
  const location = [pro.city, pro.state].filter(Boolean).join(', ') || 'Florida'
  const canonicalPath = `/pro/${pro.slug || pro.id}`
  const canonical = `https://proguild.ai${canonicalPath}`

  // License-claim gate: only assert "Licensed"/"DBPR-verified"/"Active" when the
  // row actually backs it — a real license number, status 'active', and a present
  // expiry still in the future. Imported rows with a null license number
  // (e.g. specialty/other-trades), no expiry on file, or a stale 'active' status past
  // expiry must NOT carry regulatory claims. See ProfileClient for the on-page equivalent.
  const _expMs = pro.license_expiry_date ? new Date(pro.license_expiry_date).getTime() : null
  const licenseActive = !!pro.license_number && pro.license_status === 'active' && _expMs !== null && _expMs >= Date.now()

  const title = licenseActive
    ? `${displayName} — Licensed ${trade} in ${location} | ProGuild`
    : `${displayName} — ${trade} in ${location} | ProGuild`
  const licenseLine = licenseActive
    ? ` License #${pro.license_number} — Active through ${
        pro.license_expiry_date
          ? new Date(pro.license_expiry_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
          : 'current'
      }.`
    : ''
  const description = licenseActive
    ? `Contact ${displayName}, a DBPR-verified ${trade.toLowerCase()} in ${location}.${licenseLine}`
    : `Contact ${displayName}, a ${trade.toLowerCase()} in ${location}.`

  // Thin-content floor. Many of the 100k+ imported DBPR profiles are sparse
  // (name + license only). Indexing near-empty pages dilutes the site and
  // wastes crawl budget, so a profile is only indexed when it carries real
  // substance: claimed (owner opted in + enriched) OR has both a trade and a
  // city. Non-indexable profiles stay crawlable (follow:true) and internally
  // linked, so they still pass authority and flip to indexable once claimed or
  // enriched — no URL change, just the robots directive.
  // Default floor; tune the threshold here if the product call changes.
  const hasCity  = !!(pro.city && pro.city.trim())
  const hasTrade = !!(pro.trade_category?.slug || pro.trade_category?.category_name)
  // Test/internal accounts are never indexable, even when claimed — keeps them
  // out of Google regardless of the thin-content floor below.
  const indexable = pro.is_test !== true && (pro.is_claimed === true || (hasCity && hasTrade))

  return {
    title,
    description,
    alternates: { canonical },
    ...(indexable ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      type: 'profile',
      title,
      description,
      url: canonical,
      siteName: 'ProGuild',
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
  }
}

export default async function Page(
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const pro = await fetchPro(id)

  // Unknown/deleted pro — real 404, not a 200 "not found" shell. Fixes GSC
  // soft-404 misclassification on dead UUID URLs.
  if (!pro) notFound()

  // UUID accessed but a slug exists — 301 to the canonical slug URL instead
  // of relying on the <link rel="canonical"> hint alone. Collapses the
  // UUID/slug duplicate-content pair GSC was reporting.
  if (UUID_RE.test(id) && pro.slug && pro.slug !== id) {
    redirect(`/pro/${pro.slug}`)
  }

  // Seed the client component with server-fetched data so the full profile is
  // present in the initial HTML (SSR), not a client-only shell. Fixes GSC
  // Soft 404 on the 20k+ imported profiles — Google's raw-HTML crawl now sees
  // a substantive, license-verified page. The client still hydrates reviews,
  // portfolio, follow state and view tracking on top.
  return <ProfileClient initialPro={pro} />
}
