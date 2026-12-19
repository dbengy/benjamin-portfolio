import { useState } from 'react'
import { ArrowRight, Download, MapPin } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { profile } from '../data/profile.js'

/**
 * Optional lists. To change them, add the same fields to src/data/profile.js:
 *   education: [{ title: 'MPhil, Transport Systems', place: 'KNUST', note: 'In progress' }, ...]
 *   currentResearch: { title: '...', text: '...' }
 * Only add qualifications you actually hold.
 */
const education = profile.education ?? [
  {
    title: 'MPhil, Transport Systems',
    place: 'The Transport Research and Education Centre, Kumasi (TRECK), Kwame Nkrumah University of Science and Technology (KNUST)',
    note: 'In progress',
  },
  {
    title: 'BSc. Civil Engineering',
    place: 'Kwame Nkrumah University of Science and Technology (KNUST)',
    note: '2020-2024',
  },
]
const currentResearch = profile.currentResearch ?? {
  title: 'MPhil thesis',
  text: 'Characterisation of heavy metals in Ghanaian bivalve shell ash and their leachability in cold mix asphalt mixtures.',
}

/**
 * Large portrait. If public/images/profile.jpg is missing, a monogram
 * placeholder is shown instead of a broken image.
 * Best results: a portrait-orientation photo (4:5), at least 900 px wide.
 */
function Portrait() {
  const [failed, setFailed] = useState(false)
  return (
    <figure className="relative mx-auto w-full max-w-md lg:max-w-none">
      {/* The orange block is sized to the photo only (not the caption below) */}
      <div className="relative">
      <div className="absolute -bottom-3 -right-3 h-full w-full rounded-lg bg-accent" aria-hidden="true" />
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-line bg-soft shadow-lift">
        {failed ? (
          <div
            className="flex h-full w-full flex-col items-center justify-center gap-3 text-slate"
            role="img"
            aria-label="Profile photo placeholder"
          >
            <span className="text-7xl font-extrabold text-navy">{profile.initials}</span>
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">Photo placeholder</span>
          </div>
        ) : (
          <img
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            width="900"
            height="1125"
            className="h-full w-full object-cover object-top"
            onError={() => setFailed(true)}
            fetchPriority="high"
          />
        )}
      </div>
      </div>
      <figcaption className="relative mt-9">
        <p className="text-2xl font-bold text-navy">{profile.name}</p>
        <span className="mt-2 block h-[3px] w-16 bg-accent" aria-hidden="true" />
        <p className="mt-3 text-sm text-muted">{profile.role}</p>
      </figcaption>
    </figure>
  )
}

function Label({ children }) {
  return <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-accent-strong">{children}</h3>
}

export default function About() {
  return (
    <section id="about" className="relative overflow-x-clip bg-bg py-20 sm:py-28" aria-labelledby="about-title">
      {/* faint slanted shapes, a quiet nod to engineering drawings */}
      <div
        className="pointer-events-none absolute -left-28 top-16 hidden h-[34rem] w-44 -skew-x-[22deg] bg-navy/[0.045] lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-4 top-40 hidden h-[26rem] w-24 -skew-x-[22deg] bg-navy/[0.035] lg:block"
        aria-hidden="true"
      />

      <div className="container-page grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal x={-36} y={0} className="lg:sticky lg:top-28 lg:col-span-5">
          <Portrait />
        </Reveal>

        <Reveal x={36} y={0} delay={0.1} className="lg:col-span-7">
          <p className="eyebrow">About Me</p>
          <h2
            id="about-title"
            className="mt-3 text-3xl font-extrabold leading-tight text-navy sm:text-4xl"
          >
            {profile.headline}
          </h2>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-ink/90">
            {profile.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 grid gap-10 sm:grid-cols-2">
            <div>
              <Label>Education</Label>
              <ul className="mt-4 space-y-4">
                {education.map((e) => (
                  <li key={e.title} className="border-l-2 border-accent pl-4">
                    <p className="font-semibold text-navy">{e.title}</p>
                    <p className="mt-1 text-sm leading-snug text-muted">{e.place}</p>
                    {e.note && <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-accent-strong">{e.note}</p>}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <Label>Research interests</Label>
              <ul className="mt-4 space-y-2.5">
                {profile.interests.map((interest) => (
                  <li key={interest} className="flex items-center gap-3 text-sm text-ink">
                    <span className="h-2 w-2 shrink-0 bg-accent" aria-hidden="true" />
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 rounded-lg border border-line bg-soft p-6">
            <Label>Current research</Label>
            <p className="mt-3 font-semibold text-navy">{currentResearch.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{currentResearch.text}</p>
            <a
              href="#projects"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent-strong transition-all hover:gap-3"
            >
              See projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href={profile.cv} download className="btn-primary">
              <Download className="h-4 w-4" aria-hidden="true" />
              Download CV
            </a>
            <a href="#contact" className="btn-secondary">
              Get in touch
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-8 flex items-center gap-2 text-sm text-muted">
            <MapPin className="h-4 w-4 text-accent-strong" aria-hidden="true" />
            {profile.institution} · {profile.location}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
