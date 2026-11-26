import type { Metadata } from 'next';
import React from 'react';
import { Icon } from '@/components/Icon';
import { LoginCard } from '@/components/site/LoginCard';
import { SessionRedirect, HeaderAuthButton } from '@/components/site/SessionRedirect';
import { MobileMenu } from '@/components/site/MobileMenu';
import { PhotoGallery } from '@/components/site/PhotoGallery';
import { GALLERY } from '@/lib/galleryPhotos';
import {
  SITE, NAV, HIGHLIGHTS, WHY, ABOUT, ACADEMICS, FACILITIES, ACTIVITIES,
  ADMISSION_STEPS, ADMISSION_DOCS, AGE_ELIGIBILITY, PHOTOS, whatsappLink,
} from '@/lib/siteContent';

// Public school website + the staff/parent sign-in (the card in the hero, #login).
// "/" stays the sign-in route for next-auth, sign-out redirects and the installed
// app (PWA) — which shows only the sign-in card (see .site-only in globals.css).

export const metadata: Metadata = {
  title: `${SITE.name}, ${SITE.place} — English-medium school, Pre-KG to 10th`,
  description: `${SITE.name}, ${SITE.place} (Kolar District, Karnataka): an English-medium school from Pre-KG to 10th Standard. ${SITE.tagline}.`,
};

type IconName = React.ComponentProps<typeof Icon>['name'];

function SectionHead({ eyebrow, title, sub, light }: { eyebrow: string; title: string; sub?: string; light?: boolean }) {
  return (
    <div className="max-w-2xl">
      <div className={`text-xs font-bold uppercase tracking-[0.18em] ${light ? 'text-marigold-300' : 'text-marigold-600'}`}>{eyebrow}</div>
      <h2 className={`mt-2 text-3xl sm:text-4xl font-bold tracking-tight ${light ? 'text-white' : 'text-purple-900'}`}>{title}</h2>
      {sub && <p className={`mt-3 text-base ${light ? 'text-purple-100/80' : 'text-slate-600'}`}>{sub}</p>}
    </div>
  );
}

function IconBadge({ name, tone = 'green' }: { name: IconName; tone?: 'green' | 'gold' }) {
  return (
    <span className={`inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl ${tone === 'gold' ? 'bg-marigold-100 text-marigold-700' : 'bg-purple-50 text-purple-700'}`}>
      <Icon name={name} size={22} />
    </span>
  );
}

export default function HomePage() {
  const year = new Date().getFullYear();
  return (
    <div className="min-h-[100dvh] bg-[#faf7ff] text-slate-800">
      <SessionRedirect />

      {/* ---------- Header ---------- */}
      <header className="site-only sticky top-0 z-40 border-b border-purple-900/10 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
          <a href="#top" className="flex min-w-0 items-center gap-2.5">
            <img src={SITE.logoSmall} alt="" className="h-10 w-10 flex-shrink-0" />
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[15px] font-bold text-purple-900">
                <span className="sm:hidden">Jnana Deepika</span><span className="hidden sm:inline">{SITE.name}</span>
              </span>
              <span className="hidden truncate text-xs text-slate-500 sm:block">{SITE.place} · {SITE.levels}</span>
            </span>
          </a>
          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-purple-50 hover:text-purple-800">{n.label}</a>
            ))}
          </nav>
          <div className="flex flex-shrink-0 items-center gap-2">
            <HeaderAuthButton />
            <MobileMenu items={NAV} />
          </div>
        </div>
      </header>

      {/* ---------- Hero + sign-in ---------- */}
      <section id="top" className="relative overflow-hidden bg-purple-900 text-white">
        {/* Slideshow: front view of the new building, then a high (drone-style) view of the
            campus — each drifting slowly. A purple wash on the text side keeps it readable. */}
        <img src={PHOTOS.hero.src} alt={PHOTOS.hero.alt} width={1184} height={760} fetchPriority="high"
          className="hero-drone pointer-events-none absolute inset-0 h-full w-full object-cover object-[60%_35%]" />
        <img src={PHOTOS.heroTop.src} alt={PHOTOS.heroTop.alt} width={1765} height={719} fetchPriority="low"
          className="hero-slide-2 pointer-events-none absolute inset-0 h-full w-full object-cover object-[62%_50%]" />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-r from-purple-900/90 via-purple-900/55 to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-purple-900/70 to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(242,165,22,0.22),transparent_40%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
          <div className="site-only">
            <img src={SITE.logo} alt={`${SITE.name} logo`} className="h-24 w-24 drop-shadow-[0_8px_24px_rgba(242,165,22,0.35)] sm:h-28 sm:w-28" />
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/20">
                <Icon name="Award" size={14} className="text-marigold-300" /> Since {SITE.founded} · {new Date().getFullYear() - SITE.founded} years
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-marigold-500/15 px-3 py-1 text-xs font-semibold text-marigold-100 ring-1 ring-marigold-300/30">
                <Icon name="Sparkles" size={14} /> Admissions open — enquire today
              </span>
            </div>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Achieving <span className="text-marigold-300">Excellence</span> Together
            </h1>
            <p className="mt-4 max-w-xl text-lg text-purple-50/85">
              {SITE.meaning} in {SITE.place} — an English-medium school from {SITE.levels}, with strong academics, good values and room to play, perform and grow.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-marigold-500 px-5 py-3 text-sm font-bold text-purple-900 shadow-lg shadow-marigold-500/20 hover:bg-marigold-300">
                <Icon name="MessageCircle" size={18} /> Enquire on WhatsApp
              </a>
              <a href={`tel:+91${SITE.phone}`} className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/30 hover:bg-white/10">
                <Icon name="Phone" size={18} /> Call {SITE.phoneDisplay}
              </a>
            </div>
          </div>

          <div id="login" className="mx-auto w-full max-w-sm scroll-mt-24">
            {/* Installed app (PWA): just the logo + sign-in, no website. */}
            <div className="app-only mb-6 text-center">
              <img src={SITE.logo} alt="" className="mx-auto h-24 w-24" />
              <div className="mt-3 text-xl font-bold">{SITE.name}</div>
              <div className="text-sm text-purple-100/70">Staff &amp; parents</div>
            </div>
            <LoginCard />
            <p className="site-only mt-3 text-center text-xs text-purple-100/60">For school staff and parents of enrolled students.</p>
          </div>
        </div>
      </section>

      <main className="site-only">
        {/* ---------- Highlights ---------- */}
        <section className="relative z-10 mx-auto -mt-8 max-w-6xl px-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {HIGHLIGHTS.map((h) => (
              <div key={h.title} className="flex gap-3 rounded-2xl border border-purple-900/5 bg-white p-4 shadow-lg shadow-purple-900/5">
                <IconBadge name={h.icon as IconName} tone="gold" />
                <div>
                  <div className="font-semibold text-purple-900">{h.title}</div>
                  <p className="mt-0.5 text-sm text-slate-600">{h.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- About ---------- */}
        <section id="about" className="mx-auto grid max-w-6xl scroll-mt-20 items-center gap-10 px-4 py-20 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <SectionHead eyebrow="About us" title="The lamp of knowledge" />
            <p className="mt-5 text-[17px] leading-relaxed text-slate-700">{ABOUT.story}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-purple-900/10 bg-white p-5">
                <div className="flex items-center gap-2 font-semibold text-purple-900"><Icon name="Target" size={18} /> Our mission</div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{ABOUT.mission}</p>
              </div>
              <div className="rounded-2xl border border-purple-900/10 bg-white p-5">
                <div className="flex items-center gap-2 font-semibold text-purple-900"><Icon name="Eye" size={18} /> Our vision</div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{ABOUT.vision}</p>
              </div>
            </div>
          </div>
          <figure className="relative mx-auto w-full max-w-md">
            <div aria-hidden className="absolute -inset-3 rounded-[2rem] bg-marigold-300/30 blur-2xl" />
            <img src={PHOTOS.about.src} alt={PHOTOS.about.alt} width={1200} height={800} loading="lazy"
              className="relative aspect-[3/2] w-full rounded-3xl object-cover shadow-xl ring-4 ring-white" />
            <img src={SITE.logoSmall} alt="" className="absolute -bottom-6 -left-4 h-20 w-20 drop-shadow-lg" />
            <figcaption className="mt-3 pl-20 text-sm font-medium text-slate-500">{PHOTOS.about.caption}</figcaption>
          </figure>
        </section>

        {/* ---------- Why choose us ---------- */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHead eyebrow="Why choose us" title="A school families trust" sub="Everything a child needs to learn well, feel safe and grow with confidence." />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {WHY.map((w) => (
                <div key={w.title} className="rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-0.5 hover:border-purple-200 hover:shadow-lg hover:shadow-purple-900/5">
                  <IconBadge name={w.icon as IconName} />
                  <h3 className="mt-4 text-lg font-semibold text-purple-900">{w.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{w.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Academics ---------- */}
        <section id="academics" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20">
          <SectionHead eyebrow="Academics" title={`${SITE.levels}, ${SITE.medium}`} sub="A steady path from playful first steps to confident Class 10 graduates." />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {ACADEMICS.map((a) => (
              <div key={a.stage} className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-purple-900/10">
                <img src={a.photo.src} alt={a.photo.alt} width={800} height={520} loading="lazy" className="aspect-[20/13] w-full object-cover" />
                <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3">
                  <IconBadge name={a.icon as IconName} tone="gold" />
                  <div>
                    <h3 className="text-xl font-bold text-purple-900">{a.stage}</h3>
                    <div className="text-sm font-medium text-marigold-700">{a.classes}</div>
                  </div>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {a.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm text-slate-700">
                      <Icon name="CheckCircle2" size={17} className="mt-0.5 flex-shrink-0 text-purple-600" /> {p}
                    </li>
                  ))}
                </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- Facilities ---------- */}
        <section id="facilities" className="scroll-mt-20 bg-purple-900 py-20 text-white">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHead light eyebrow="Facilities" title="Built for learning, safety and fun" />
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {PHOTOS.facilities.map((p) => (
                <figure key={p.src} className="relative overflow-hidden rounded-3xl ring-1 ring-white/10">
                  <img src={p.src} alt={p.alt} width={1000} height={640} loading="lazy" className="aspect-[25/16] w-full object-cover" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-5 pb-4 pt-10 font-semibold">{p.caption}</figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {FACILITIES.map((f) => (
                <div key={f.title} className="rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10">
                  <Icon name={f.icon as IconName} size={26} className="text-marigold-300" />
                  <h3 className="mt-3 font-semibold">{f.title}</h3>
                  <p className="mt-1 text-sm text-purple-100/75">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Activities ---------- */}
        <section id="activities" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20">
          <SectionHead eyebrow="Student activities" title="Beyond the classroom" sub="Every child gets a stage, a team and a chance to shine." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ACTIVITIES.map((a) => (
              <div key={a.title} className="rounded-3xl bg-gradient-to-br from-marigold-50 to-white p-6 ring-1 ring-marigold-100/60">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-marigold-500 to-marigold-500 text-purple-900 shadow-md shadow-marigold-500/30">
                  <Icon name={a.icon as IconName} size={24} />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-purple-900">{a.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{a.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- Gallery ---------- */}
        <section id="gallery" className="scroll-mt-20 bg-white py-20">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHead eyebrow="Gallery" title="Life at Jnana Deepika" sub="Celebrations, performances and proud moments from our school. Tap any photo to view it full size." />
            <PhotoGallery photos={GALLERY} />
          </div>
        </section>

        {/* ---------- Admissions ---------- */}
        <section id="admissions" className="scroll-mt-20 bg-white py-20">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHead eyebrow="Admissions" title="Join the Jnana Deepika family" sub="Seats are limited — reach out early. Here's how admission works." />
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              <div className="rounded-3xl bg-[#faf7ff] p-6 ring-1 ring-purple-900/10">
                <h3 className="flex items-center gap-2 font-semibold text-purple-900"><Icon name="ListOrdered" size={18} /> Admission steps</h3>
                <ol className="mt-4 space-y-3">
                  {ADMISSION_STEPS.map((s, i) => (
                    <li key={s} className="flex items-start gap-3 text-sm text-slate-700">
                      <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-purple-700 text-xs font-bold text-white">{i + 1}</span>
                      <span className="pt-0.5">{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="rounded-3xl bg-[#faf7ff] p-6 ring-1 ring-purple-900/10">
                <h3 className="flex items-center gap-2 font-semibold text-purple-900"><Icon name="FileText" size={18} /> Documents required</h3>
                <ul className="mt-4 space-y-2.5">
                  {ADMISSION_DOCS.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-sm text-slate-700">
                      <Icon name="CheckCircle2" size={17} className="mt-0.5 flex-shrink-0 text-purple-600" /> {d}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl bg-[#faf7ff] p-6 ring-1 ring-purple-900/10">
                <h3 className="flex items-center gap-2 font-semibold text-purple-900"><Icon name="CalendarDays" size={18} /> Age eligibility</h3>
                <table className="mt-4 w-full text-sm">
                  <tbody className="divide-y divide-purple-900/10">
                    {AGE_ELIGIBILITY.map((r) => (
                      <tr key={r.cls}>
                        <td className="py-2.5 font-medium text-slate-800">{r.cls}</td>
                        <td className="py-2.5 text-right text-slate-600">{r.age}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-3xl bg-gradient-to-r from-purple-800 to-purple-900 p-7 text-white sm:flex-row sm:items-center">
              <div>
                <div className="text-xl font-bold">Talk to us about admission</div>
                <p className="mt-1 text-sm text-purple-100/80">Message us on WhatsApp, call, or visit the school office during working hours.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-marigold-500 px-5 py-3 text-sm font-bold text-purple-900 hover:bg-marigold-300">
                  <Icon name="MessageCircle" size={18} /> WhatsApp
                </a>
                <a href={`tel:+91${SITE.phone}`} className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold ring-1 ring-white/30 hover:bg-white/10">
                  <Icon name="Phone" size={18} /> {SITE.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20">
          <SectionHead eyebrow="Contact us" title="Visit or reach out" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="group rounded-2xl bg-white p-5 ring-1 ring-purple-900/10 hover:ring-purple-300">
              <IconBadge name="MapPin" />
              <div className="mt-3 font-semibold text-purple-900">Address</div>
              <p className="mt-1 text-sm text-slate-600">{SITE.name}<br />{SITE.address.join(', ')}</p>
              <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-purple-700 group-hover:underline">Open in Maps <Icon name="ArrowUpRight" size={14} /></span>
            </a>
            <div className="rounded-2xl bg-white p-5 ring-1 ring-purple-900/10">
              <IconBadge name="Phone" />
              <div className="mt-3 font-semibold text-purple-900">Phone &amp; WhatsApp</div>
              <p className="mt-1 text-sm text-slate-600">
                Call <a href={`tel:+91${SITE.phone}`} className="font-medium text-purple-700 hover:underline">{SITE.phoneDisplay}</a><br />
                WhatsApp <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-medium text-purple-700 hover:underline">{SITE.whatsappDisplay}</a>
              </p>
            </div>
            <div className="rounded-2xl bg-white p-5 ring-1 ring-purple-900/10">
              <IconBadge name="Mail" />
              <div className="mt-3 font-semibold text-purple-900">Email</div>
              <a href={`mailto:${SITE.email}`} className="mt-1 block break-all text-sm font-medium text-purple-700 hover:underline">{SITE.email}</a>
            </div>
            <div className="rounded-2xl bg-white p-5 ring-1 ring-purple-900/10">
              <IconBadge name="Clock" />
              <div className="mt-3 font-semibold text-purple-900">Office hours</div>
              <ul className="mt-1 space-y-1 text-sm text-slate-600">
                {SITE.hours.map((h) => <li key={h.days}><span className="font-medium text-slate-700">{h.days}</span><br />{h.time}</li>)}
              </ul>
            </div>
          </div>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="site-only bg-purple-900 text-purple-100/80">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <img src={SITE.logoSmall} alt="" className="h-12 w-12" />
              <div>
                <div className="font-bold text-white">{SITE.name}</div>
                <div className="text-sm">{SITE.place}, Kolar District · Est. {SITE.founded}</div>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm">{SITE.tagline}. {SITE.meaning} — {SITE.levels}, {SITE.medium}.</p>
          </div>
          <div>
            <div className="text-sm font-semibold uppercase tracking-wider text-marigold-300">Quick links</div>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {NAV.map((n) => <li key={n.href}><a href={n.href} className="hover:text-white">{n.label}</a></li>)}
              <li><a href="#login" className="hover:text-white">Staff &amp; parent login</a></li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold uppercase tracking-wider text-marigold-300">Get in touch</div>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="flex items-center gap-2"><Icon name="Phone" size={15} /> <a href={`tel:+91${SITE.phone}`} className="hover:text-white">{SITE.phoneDisplay}</a></li>
              <li className="flex items-center gap-2"><Icon name="MessageCircle" size={15} /> <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-white">{SITE.whatsappDisplay}</a></li>
              <li className="flex items-center gap-2"><Icon name="Mail" size={15} /> <a href={`mailto:${SITE.email}`} className="break-all hover:text-white">{SITE.email}</a></li>
              <li className="flex items-start gap-2"><Icon name="MapPin" size={15} className="mt-0.5" /> {SITE.address.join(', ')}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs sm:flex-row">
            <span>© {year} {SITE.name}. All rights reserved.</span>
            <a href="/privacy" className="hover:text-white">Privacy policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
