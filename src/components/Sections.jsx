import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { animate, motion, useInView } from 'framer-motion'
import {
  Activity, ArrowUpRight, Award, BookOpen, Building2, Calendar, Check, CheckCircle2, ClipboardCheck, Clock, Copy, Cpu, Database, Download, ExternalLink, FileText, Flag, Flame, Landmark, Layers, GraduationCap, Github, Linkedin, Mail, MapPin,
  Send, Smartphone, Shield, Sparkles, Trophy, Users, Wrench, Code2, Monitor, Terminal, Phone, Zap,
} from 'lucide-react'
import {
  CERTIFICATIONS, CONTACT_EMAIL, CONTESTS, COURSES, CTFS, EDUCATION, EXECUTIVE_COMMITTEE, GROUP_COLOR, HERO, ICPC, MEDALS, ORGANIZATIONS, OVERVIEW, PROFILE, PROJECTS,
  RESEARCH, RESEARCH_ICCIT, SKILLS, SKILL_GROUPS, STATS, SURVEY, SURVEY_PAPERS,
} from '../data'

export const CodeforcesIcon = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <rect x="2" y="9.5" width="4.5" height="11.5" rx="1.5" fill="#FFC107" />
    <rect x="9.75" y="3.5" width="4.5" height="17.5" rx="1.5" fill="#2196F3" />
    <rect x="17.5" y="14" width="4.5" height="7" rx="1.5" fill="#F44336" />
  </svg>
)

/* ───────── helpers ───────── */
export const Reveal = ({ children, delay = 0, className = '' }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.55, delay }}>
    {children}
  </motion.div>
)

// Report-style section header: "§ 02 / ACHIEVEMENTS"
export const Wrap = ({ id, num, kicker, title, intro, children, className = '' }) => (
  <section id={id} className={`mx-auto max-w-6xl px-5 py-14 md:py-24 ${className}`}>
    <Reveal>
      <p className="kicker">§ {num} / {kicker}</p>
      <h2 className="h2 max-w-3xl">{title}</h2>
      {intro && <p className="mt-3 max-w-2xl text-stone-600">{intro}</p>}
    </Reveal>
    <div className="mt-8 md:mt-10">{children}</div>
  </section>
)

function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.6, ease: 'easeOut', onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [inView, to])
  return <span ref={ref}>{v}{suffix}</span>
}

/* ───────── Contest names flying out from behind the photo ───────── */
// Each name starts small and faint at the centre ("far away"), then grows and fades as it moves outward.
function ContestFlight() {
  const names = useMemo(() => {
    const clean = (n) => n.replace(/\s*\(.*\)/, '')
    return [...CONTESTS.international, ...CONTESTS.national, ...CONTESTS.programming].slice(0, 10).map((c) => clean(c[0]))
  }, [])
  const DURATION = 12
  const LANES = [-185, 95, -75, 175, -135, 35, -20, 140, -165, 60]
  return (
    <div className="flight pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden>
      {names.map((n, i) => {
        const side = i % 2 === 0 ? 1 : -1
        const tx = side * (240 + ((i * 53) % 160))
        return (
          <span key={n} className={`flight-item font-serif font-bold ${i % 3 === 0 ? 'text-accent-dark' : 'text-ink'}`}
            style={{ '--tx': `${tx}px`, '--ty': `${LANES[i % LANES.length]}px`, animationDuration: `${DURATION}s`, animationDelay: `${-(i * DURATION) / names.length}s` }}>
            {n}
          </span>
        )
      })}
    </div>
  )
}

/* ───────── Hero: giant name, photo overlapping the letters ───────── */
export function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 md:pt-28">
      <div className="bg-dots mask-fade pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-accent/20 blur-3xl" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-5">
        <div className="relative min-h-[37rem] md:min-h-[40rem]">
          <h1 className="giant pointer-events-none absolute inset-x-0 top-[3%] z-0 select-none text-center" aria-label={PROFILE.name}>
            {(([first, ...rest]) => <><span className="block md:inline" aria-hidden>{first}</span>{' '}<span className="block md:inline" aria-hidden>{rest.join(' ')}</span></>)(HERO.display_name.split(' '))}
          </h1>
          <ContestFlight />
          <img src={`${import.meta.env.BASE_URL}me.png`} alt={PROFILE.name}
            className="photo-fade absolute bottom-0 left-1/2 z-10 h-[26rem] w-auto max-w-none -translate-x-1/2 object-contain object-bottom md:h-[37rem]" />
        </div>

        {/* intro row under the photo */}
        <div className="relative z-20 -mt-6 grid items-end gap-6 pb-14 md:grid-cols-[1.2fr_1fr] md:pb-20">
          <div>
            <p className="label mb-2">Role</p>
            <p className="font-serif text-2xl leading-snug md:text-3xl">{PROFILE.subtitle.split(' | ').join(' · ')}</p>
            <p className="mt-2 text-stone-600">@{PROFILE.handle} — {HERO.tagline}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 md:justify-end">
            <a href="#research" className="btn bg-ink text-paper hover:bg-teal-800">Research &amp; work <ArrowUpRight size={16} /></a>
            <a href={`${import.meta.env.BASE_URL}Mohiul_Haque_Rabby_CV.pdf`} download="Mohiul_Haque_Rabby_CV.pdf" className="btn border border-stone-300 bg-surface hover:border-ink"><Download size={16} /> Download CV</a>
            <a href="#contact" className="btn border border-stone-300 bg-surface hover:border-ink">Get in touch</a>
            {[
              [Github, PROFILE.github, 'GitHub'],
              [Linkedin, PROFILE.linkedin, 'LinkedIn'],
              ...(PROFILE.codeforces ? [[CodeforcesIcon, PROFILE.codeforces, 'Codeforces']] : []),
              [Mail, `mailto:${PROFILE.email}`, 'Email'],
            ].map(([Icon, href, label]) => (
              <a key={label} href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer" aria-label={label} className="grid h-11 w-11 place-items-center rounded-full border border-stone-200 bg-surface text-stone-600 transition hover:border-accent hover:text-accent"><Icon size={18} /></a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────── Marquee of events (kept) ───────── */
export function Marquee() {
  const names = [...CONTESTS.international, ...CONTESTS.national, ...CONTESTS.programming].map((c) => c[0].replace(/\s*\(.*\)/, ''))
  const row = (k) => names.map((n, i) => (
    <span key={k + i} className="flex shrink-0 items-center gap-6 text-sm font-medium text-stone-500">{n}<span className="h-1.5 w-1.5 rounded-full bg-accent/60" /></span>
  ))
  return (
    <div className="marquee overflow-hidden border-y border-stone-200 bg-surface py-4" aria-label="Events competed in">
      <div className="flex w-max animate-marquee gap-6">{row('a')}{row('b')}</div>
    </div>
  )
}

/* ───────── § 01 Overview — bento dashboard ───────── */
const Tile = ({ label, className = '', children, id }) => (
  <div id={id} className={`tile scroll-mt-24 ${className}`}>
    <p className="label mb-3">{label}</p>
    {children}
  </div>
)

function Ring({ value, max, label }) {
  const r = 34, c = 2 * Math.PI * r
  return (
    <div className="relative grid h-24 w-24 place-items-center">
      <svg viewBox="0 0 80 80" className="absolute inset-0 -rotate-90">
        <circle cx="40" cy="40" r={r} fill="none" stroke="rgb(var(--s200))" strokeWidth="7" />
        <circle cx="40" cy="40" r={r} fill="none" stroke="rgb(var(--accent))" strokeWidth="7" strokeLinecap="round" strokeDasharray={`${(value / max) * c} ${c}`} />
      </svg>
      <div className="text-center"><div className="font-serif text-xl font-semibold leading-none">{value}</div><div className="mt-0.5 text-[10px] text-stone-500">{label}</div></div>
    </div>
  )
}

const SKILL_ICON = { sec: Shield, security_os: Shield, tool: Wrench, dev: Code2, os: Monitor, ai_embedded: Cpu }

export const About = () => (
  <Wrap id="about" num="01" kicker="Overview" title={OVERVIEW.title}>
    <div className="grid gap-4 md:grid-cols-12">
      <Reveal className="md:col-span-8">
        <Tile label="Abstract" className="h-full !p-7">
          <p className="text-lg leading-relaxed text-stone-700 md:text-xl md:leading-relaxed">{PROFILE.summary}</p>
        </Tile>
      </Reveal>
      <Reveal delay={0.05} className="md:col-span-4">
        <Tile label="Education" className="h-full">
          <div className="flex items-center gap-4">
            <Ring value={OVERVIEW.cgpa} max={OVERVIEW.cgpa_max} label="CGPA" />
            <div><p className="font-serif text-lg font-semibold leading-tight">{OVERVIEW.degree}</p><p className="mt-1 text-sm text-stone-600">{EDUCATION[0]?.school}</p><p className="mt-1 text-xs text-stone-400">{EDUCATION[0]?.period}</p></div>
          </div>
          <ul className="mt-5 space-y-2 border-t border-stone-200 pt-4 text-sm">
            {EDUCATION.slice(1).map((e) => (
              <li key={e.degree} className="flex items-baseline justify-between gap-3">
                <span className="text-stone-600">{e.degree.match(/\((.*)\)/)?.[1]} · {e.period}</span>
                <span className="font-mono text-xs font-semibold text-accent">{e.score}</span>
              </li>
            ))}
          </ul>
        </Tile>
      </Reveal>

      {STATS.map((s, i) => (
        <Reveal key={s.label} delay={0.04 * i} className="md:col-span-3">
          <Tile label={`KPI-0${i + 1}`} className="h-full">
            <div className="font-serif text-4xl font-semibold text-accent md:text-5xl"><Counter to={s.value} suffix={s.suffix} /></div>
            <p className="mt-1 text-sm text-stone-600">{s.label}</p>
          </Tile>
        </Reveal>
      ))}

      <Reveal className="md:col-span-8">
        <Tile id="skills" label="Skills & tooling" className="h-full">
          <div className="grid gap-5 sm:grid-cols-2">
            {SKILL_GROUPS.map((g) => {
              const Icon = SKILL_ICON[g.key] || Code2
              return (
                <div key={g.key}>
                  <h3 className="flex items-center gap-2 text-sm font-semibold"><Icon size={15} style={{ color: GROUP_COLOR[g.key] }} />{g.title}</h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">{SKILLS.filter((s) => s.group === g.key).map((s) => <span key={s.name} className="chip !px-3 !py-1 !text-xs">{s.name}</span>)}</div>
                </div>
              )
            })}
          </div>
        </Tile>
      </Reveal>
      <Reveal delay={0.05} className="md:col-span-4">
        <div className="tile h-full !border-0 bg-gradient-to-br from-teal-700 to-teal-900 text-white">
          <p className="label mb-3 !text-teal-200">Leadership</p>
          <Shield className="text-teal-200" />
          <p className="mt-3 font-serif text-3xl font-semibold">{OVERVIEW.leadership_role}</p>
          <p className="mt-1 text-sm text-teal-100">{OVERVIEW.leadership_text}</p>
          <p className="mt-4 text-xs text-teal-200">{ORGANIZATIONS.length} roles · {OVERVIEW.orgCount} organizations</p>
        </div>
      </Reveal>

      <Reveal className="md:col-span-6">
        <Tile label="Location" className="h-full">
          <MapPin className="text-accent" />
          <p className="mt-2 font-serif text-xl font-semibold">{PROFILE.location}</p>
          <p className="mt-2 text-sm text-stone-600">{PROFILE.university}</p>
        </Tile>
      </Reveal>
      <Reveal delay={0.05} className="md:col-span-6">
        <Tile label="Competitive programming" className="h-full">
          <Terminal className="text-accent" />
          <p className="mt-2 font-serif text-xl font-semibold">{OVERVIEW.cp_title}</p>
          <p className="mt-2 text-sm text-stone-600">{OVERVIEW.cp_text}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {PROFILE.codeforces && <a href={PROFILE.codeforces} target="_blank" rel="noreferrer" className="chip !px-2.5 !py-1 !text-xs hover:border-accent hover:text-accent font-medium">Codeforces ↗</a>}
            {PROFILE.leetcode && <a href={PROFILE.leetcode} target="_blank" rel="noreferrer" className="chip !px-2.5 !py-1 !text-xs hover:border-accent hover:text-accent font-medium">LeetCode ↗</a>}
            {PROFILE.codechef && <a href={PROFILE.codechef} target="_blank" rel="noreferrer" className="chip !px-2.5 !py-1 !text-xs hover:border-accent hover:text-accent font-medium">CodeChef ↗</a>}
            {PROFILE.tryhackme && <a href={PROFILE.tryhackme} target="_blank" rel="noreferrer" className="chip !px-2.5 !py-1 !text-xs hover:border-accent hover:text-accent font-medium">TryHackMe ↗</a>}
            {PROFILE.hackerrank && <a href={PROFILE.hackerrank} target="_blank" rel="noreferrer" className="chip !px-2.5 !py-1 !text-xs hover:border-accent hover:text-accent font-medium">HackerRank ↗</a>}
            {PROFILE.stopstalk && <a href={PROFILE.stopstalk} target="_blank" rel="noreferrer" className="chip !px-2.5 !py-1 !text-xs hover:border-accent hover:text-accent font-medium">StopStalk ↗</a>}
          </div>
        </Tile>
      </Reveal>
    </div>
  </Wrap>
)

/* ───────── § 02 Achievements — medal wall + findings report ───────── */
const TIERS = {
  gold: ['#fef3c7', '#f59e0b', '#92400e'],
  silver: ['#f5f5f4', '#a8a29e', '#44403c'],
  bronze: ['#fed7aa', '#ea580c', '#7c2d12'],
  teal: ['#99f6e4', '#14b8a6', '#115e59'],
  indigo: ['#c7d2fe', '#6366f1', '#312e81'],
}

function Medal({ tier, top, title, sub }) {
  const id = useId().replace(/:/g, '')
  const [l, m, d] = TIERS[tier]
  return (
    <div className="medal flex flex-col items-center text-center">
      <svg viewBox="0 0 100 126" className="h-32 w-auto drop-shadow-lg" role="img" aria-label={`${top} — ${title}`}>
        <defs>
          <radialGradient id={`g${id}`} cx="35%" cy="30%" r="80%"><stop offset="0" stopColor={l} /><stop offset=".55" stopColor={m} /><stop offset="1" stopColor={d} /></radialGradient>
          <linearGradient id={`r${id}`} x1="0" x2="1"><stop offset="0" stopColor={m} /><stop offset="1" stopColor={d} /></linearGradient>
        </defs>
        <path d="M30 0h16l10 38H36z" fill={`url(#r${id})`} /><path d="M70 0H54L44 38h20z" fill={`url(#r${id})`} opacity=".85" />
        <circle cx="50" cy="78" r="38" fill={`url(#g${id})`} />
        <circle cx="50" cy="78" r="31" fill="none" stroke={l} strokeOpacity=".7" strokeWidth="1.5" strokeDasharray="2 3" />
        <text x="50" y="86" textAnchor="middle" fontFamily="Fraunces, serif" fontWeight="800" fontSize={top.length > 5 ? 13 : top.length > 4 ? 15 : 22} fill={d}>{top}</text>
      </svg>
      <p className="mt-2 text-sm font-semibold leading-tight">{title}</p>
      <p className="mt-0.5 text-xs text-stone-500">{sub}</p>
    </div>
  )
}

const yearOf = (d) => (d.match(/20\d\d/g) || ['—']).slice(-1)[0]
const IMPACT = {
  CRITICAL: 'bg-red-500/15 text-red-700 dark:text-red-400',
  HIGH: 'bg-orange-500/15 text-orange-700 dark:text-orange-400',
  MEDIUM: 'bg-amber-500/15 text-amber-700 dark:text-amber-400',
  LOW: 'bg-sky-500/15 text-sky-700 dark:text-sky-400',
  INFO: 'bg-stone-500/15 text-stone-600',
}
const impactOf = (r) => {
  const n = parseInt(r, 10)
  if (/champion|runners|winner|1st/i.test(r)) return 'CRITICAL'
  if (/qualified|finalist|5-star|top|regionalist|ranked/i.test(r) || (!Number.isNaN(n) && n <= 12)) return 'HIGH'
  if (/active|contestant|competitor/i.test(r) || (!Number.isNaN(n) && n <= 30)) return 'MEDIUM'
  if (!Number.isNaN(n)) return 'LOW'
  return 'INFO'
}
const FILTERS = [['all', 'All'], ['national', 'National Contests'], ['international', 'Security & Global'], ['programming', 'Programming']]

function Findings() {
  const [f, setF] = useState('all')
  const rows = useMemo(() => {
    const all = Object.entries(CONTESTS).flatMap(([track, list]) => list.map(([name, result, date]) => ({ track, name, result, date, year: yearOf(date), impact: impactOf(result) })))
    return all.sort((a, b) => b.year - a.year).map((r, i) => ({ ...r, id: `F-${String(i + 1).padStart(2, '0')}` }))
  }, [])
  const groups = useMemo(() => {
    const by = rows.filter((r) => f === 'all' || r.track === f).reduce((m, r) => ((m[r.year] ||= []).push(r), m), {})
    return Object.entries(by).sort((a, b) => b[0] - a[0])
  }, [rows, f])
  const cols = 'md:grid-cols-[4rem_1fr_9rem_11rem_6.5rem]'

  return (
    <div className="mt-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label">Competition log</p>
          <h3 className="font-serif text-2xl font-semibold md:text-3xl">Contest history &amp; standings</h3>
        </div>
        <div role="tablist" className="flex flex-wrap gap-2">
          {FILTERS.map(([k, l]) => (
            <button key={k} role="tab" aria-selected={f === k} onClick={() => setF(k)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${f === k ? 'bg-ink text-paper' : 'border border-stone-200 bg-surface text-stone-600 hover:border-ink'}`}>{l}</button>
          ))}
        </div>
      </div>
      <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-500">
        Impact = placement tier:
        {Object.keys(IMPACT).map((k) => <span key={k} className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${IMPACT[k]}`}>{k}</span>)}
      </p>

      <div className="mt-6 overflow-hidden rounded-2xl border border-stone-200 bg-surface">
        <div className={`label hidden border-b border-stone-200 bg-stone-50 px-5 py-3 md:grid ${cols} gap-4`}>
          <span>ID</span><span>Event</span><span>Date</span><span>Result</span><span>Impact</span>
        </div>
        {groups.map(([year, items]) => (
          <div key={year}>
            <div className="flex items-center justify-between border-b border-stone-200 bg-stone-50 px-5 py-2">
              <span className="font-serif text-xl font-semibold text-stone-500">{year}</span>
              <span className="label">{items.length} {items.length === 1 ? 'entry' : 'entries'}</span>
            </div>
            <ul className="divide-y divide-stone-100">
              {items.map((r) => (
                <li key={r.id} className={`grid gap-x-4 gap-y-1 px-5 py-3 text-sm transition hover:bg-accent-soft/30 md:items-center ${cols}`}>
                  <span className="font-mono text-xs text-stone-400">{r.id}</span>
                  <span className="font-medium">{r.name}</span>
                  <span className="text-stone-500">{r.date}</span>
                  <span className="font-semibold text-accent-dark">{r.result}</span>
                  <span><span className={`inline-block rounded px-2 py-0.5 font-mono text-[10px] font-semibold ${IMPACT[r.impact]}`}>{r.impact}</span></span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

const parseLabeledLinks = (raw) =>
  (raw || '')
    .split(';')
    .map((item) => {
      const m = item.trim().match(/^(.+?)(?:\s*<([^>]+)>)?$/)
      return m ? { label: m[1].trim(), url: m[2]?.trim() || '' } : null
    })
    .filter((item) => item && item.label)

const parseCtfImages = (ctf) => {
  if (ctf.images) {
    return ctf.images
      .split(';')
      .map((entry) => {
        const [file, caption] = entry.split('|').map((s) => s.trim())
        return file ? { src: `${import.meta.env.BASE_URL}${file}`, alt: caption || `${ctf.event} — ${ctf.team}` } : null
      })
      .filter(Boolean)
  }
  if (ctf.scoreboard_image) {
    return [{ src: `${import.meta.env.BASE_URL}${ctf.scoreboard_image}`, alt: `${ctf.event} scoreboard for ${ctf.team}` }]
  }
  return []
}

function CtfCard({ ctf, delay = 0 }) {
  const teammates = parseLabeledLinks(ctf.teammates)
  const hashtags = parseLabeledLinks(ctf.hashtags)
  const scoreboardMembers = (ctf.scoreboard_members || '').split(';').map((s) => s.trim()).filter(Boolean)
  const images = parseCtfImages(ctf)
  const [activeImg, setActiveImg] = useState(0)
  const currentImg = images[activeImg] || images[0]

  const metrics = [
    ...(ctf.prelim_standing ? [{ label: 'Prelim', value: ctf.prelim_standing.replace(/\s*Prelim$/i, ''), sub: '' }] : []),
    ...(ctf.national_rank ? [{ label: 'National', value: ctf.national_rank.replace(/\s*Nat'l$/i, ''), sub: '' }] : []),
    {
      label: ctf.prelim_standing ? 'Final' : ctf.national_rank ? 'Global' : 'Standing',
      value: ctf.rank,
      sub: `/ ${ctf.total_teams}`,
      icon: Trophy,
    },
    {
      label: 'Score',
      value: ctf.points,
      sub: ctf.solves ? `pts · ${ctf.solves} solves` : 'pts',
      accent: true,
    },
  ]

  return (
    <Reveal delay={delay}>
      <article className="spotlight-card spotlight-shell relative overflow-hidden rounded-3xl border border-stone-200/90 bg-surface p-4 shadow-xl sm:p-6 md:p-8">
        <div className="spotlight-glow pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-500/15 blur-3xl" aria-hidden />
        <div className="spotlight-glow pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" aria-hidden />

        <div className={`spotlight-grid relative ${images.length ? 'has-media' : ''}`}>
          <header className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-300 sm:px-3 sm:text-xs">
                <Flag size={12} aria-hidden />
                CTF Competition
              </span>
              <span className="inline-flex max-w-full items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-700 dark:text-amber-300 sm:text-xs">
                <Zap size={12} className="shrink-0" aria-hidden />
                <span>{ctf.umbrella} · {ctf.round}</span>
              </span>
              <span className="chip !px-2.5 !py-0.5 !text-[11px] font-mono text-stone-500 sm:!text-xs">{ctf.date}</span>
            </div>

            <h4 className="ctf-title mt-3 font-serif font-bold tracking-tight text-ink sm:mt-4">
              {ctf.event}
            </h4>
            <p className="mt-2 flex flex-col gap-1 text-xs text-stone-600 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-1 sm:text-sm">
              <span className="inline-flex items-start gap-1.5 font-medium text-ink sm:items-center">
                <Shield size={14} className="mt-0.5 shrink-0 text-accent sm:mt-0" aria-hidden />
                <span>{ctf.organizers}</span>
              </span>
              <span className="hidden text-stone-400 sm:inline" aria-hidden>·</span>
              <span className="inline-flex items-start gap-1.5 sm:items-center">
                <MapPin size={14} className="mt-0.5 shrink-0 text-rose-500 sm:mt-0" aria-hidden />
                <span>{ctf.venue}</span>
              </span>
            </p>
          </header>

          <div className="min-w-0 space-y-4 sm:space-y-5">
            <div className="rounded-2xl border border-stone-200/80 bg-stone-50/70 p-3.5 sm:p-5">
              <div className={metrics.length > 2 ? 'space-y-3.5' : 'flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between'}>
                <div className="min-w-0">
                  <p className="label">Team</p>
                  <p className="mt-1 break-words font-mono text-lg font-bold tracking-tight text-ink sm:text-2xl">{ctf.team}</p>
                  <p className="mt-0.5 text-xs text-stone-500">{ctf.university}</p>
                </div>
                <div className={metrics.length > 2 ? 'grid grid-cols-2 gap-2.5 sm:grid-cols-3' : 'grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap'}>
                  {metrics.map((m, idx) => {
                    const Icon = m.icon
                    const spanLast = metrics.length === 3 && idx === 2 ? 'col-span-2 sm:col-span-1' : ''
                    return (
                      <div key={m.label} className={`rounded-xl border border-stone-200 bg-surface px-3 py-2 text-center sm:min-w-[7rem] ${spanLast}`}>
                        <p className="label flex items-center justify-center gap-1">
                          {Icon && <Icon size={11} className="text-amber-500" aria-hidden />}
                          {m.label}
                        </p>
                        <p className={`mt-0.5 whitespace-nowrap font-serif text-lg font-extrabold sm:text-xl ${m.accent ? 'text-accent' : 'text-ink'}`}>
                          {m.value}
                          {m.sub && <span className="ml-1 text-[11px] font-normal text-stone-500 sm:text-xs">{m.sub}</span>}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            <p className="ctf-summary text-sm leading-relaxed text-stone-700 md:text-base md:leading-relaxed">
              {ctf.summary}
            </p>

            <div className="rounded-2xl border border-stone-200/80 bg-stone-50/60 p-3.5 sm:p-4">
              <div className="flex items-center gap-2">
                <Users size={15} className="shrink-0 text-accent" aria-hidden />
                <span className="text-xs font-semibold uppercase tracking-wider text-stone-600">
                  {scoreboardMembers.length > 0 ? 'Teammates & Scoreboard Roster' : 'Team Members'}
                </span>
              </div>

              {teammates.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {teammates.map((m) => (
                    m.url ? (
                      <a
                        key={m.label}
                        href={m.url}
                        target="_blank"
                        rel="noreferrer"
                        className="ctf-touch-target chip inline-flex items-center gap-1.5 !px-3 !py-1.5 !text-xs font-medium hover:border-accent hover:text-accent"
                      >
                        <Linkedin size={12} className="shrink-0 text-sky-600 dark:text-sky-400" aria-hidden />
                        <span>{m.label}</span>
                        <ArrowUpRight size={11} className="shrink-0 opacity-70" aria-hidden />
                      </a>
                    ) : (
                      <span key={m.label} className="chip inline-flex items-center gap-1.5 !px-3 !py-1.5 !text-xs font-medium text-stone-700">
                        <span>{m.label}</span>
                      </span>
                    )
                  ))}
                </div>
              )}

              {scoreboardMembers.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2 border-t border-stone-200/70 pt-3">
                  {scoreboardMembers.map((entry) => (
                    <span key={entry} className="rounded-lg border border-stone-200 bg-surface px-2.5 py-1 font-mono text-[11px] text-stone-600">
                      {entry}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {currentImg && (
            <div className="ctf-media min-w-0 space-y-2.5">
              <img
                src={currentImg.src}
                alt={currentImg.alt}
                loading="lazy"
                decoding="async"
                className="spotlight-image max-h-[24rem] w-full rounded-2xl border border-stone-200/90 bg-stone-950 object-contain shadow-lg sm:max-h-[28rem]"
              />
              {images.length > 1 && (
                <>
                  <p className="text-[11px] leading-snug text-stone-500">{currentImg.alt}</p>
                  <div className="grid grid-cols-3 gap-2" role="group" aria-label={`${ctf.team} event photos`}>
                    {images.map((img, idx) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setActiveImg(idx)}
                        aria-pressed={activeImg === idx}
                        aria-label={img.alt}
                        className={`min-h-[44px] overflow-hidden rounded-xl border transition ${
                          activeImg === idx
                            ? 'border-accent ring-2 ring-accent/40'
                            : 'border-stone-200/80 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={img.src}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="aspect-[4/3] w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {hashtags.length > 0 && (
            <footer className="flex min-w-0 flex-wrap gap-2 border-t border-stone-200/80 pt-4">
              {hashtags.map((tag) => (
                tag.url ? (
                  <a
                    key={tag.label}
                    href={tag.url}
                    target="_blank"
                    rel="noreferrer"
                    className="ctf-touch-target rounded-full bg-stone-100 px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:bg-accent-soft/60 hover:text-accent-dark"
                  >
                    {tag.label}
                  </a>
                ) : (
                  <span
                    key={tag.label}
                    className="rounded-full bg-stone-100 px-3 py-1.5 text-xs font-medium text-stone-700"
                  >
                    {tag.label}
                  </span>
                )
              ))}
            </footer>
          )}
        </div>
      </article>
    </Reveal>
  )
}

function CtfSpotlight({ ctfs }) {
  if (!ctfs?.length) return null
  return (
    <div className="mt-14">
      <div>
        <p className="label">Cybersecurity &amp; Capture The Flag</p>
        <h3 className="font-serif text-2xl font-semibold md:text-3xl">CTF competitions &amp; team spotlights</h3>
      </div>
      <div className="mt-6 space-y-8">
        {ctfs.map((ctf, idx) => (
          <CtfCard key={`${ctf.team}-${ctf.event}`} ctf={ctf} delay={idx * 0.05} />
        ))}
      </div>
    </div>
  )
}

export const Achievements = () => (
  <Wrap id="achievements" num="02" kicker="Achievements" title="Contests, milestones & highlights." intro="Research, academic, and programming distinctions on the wall — with competition records logged below.">
    <Reveal>
      <div className="rounded-3xl border border-stone-200 bg-surface px-4 pb-6 pt-8 md:px-8">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {MEDALS.map((m) => <Medal key={m.title} {...m} />)}
        </div>
        <div className="mt-6 h-1.5 rounded-full bg-gradient-to-r from-transparent via-stone-300 to-transparent" aria-hidden />
      </div>
    </Reveal>
    <CtfSpotlight ctfs={CTFS} />
    <Findings />
  </Wrap>
)

/* ───────── IEEE Conference Emblem ───────── */
export const IeeeEmblem = ({ className = 'h-10 w-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} role="img" aria-label="IEEE Conference Emblem">
    <rect width="64" height="64" rx="14" fill="#00629B" />
    <path d="M32 10 L52 32 L32 54 L12 32 Z" stroke="#ffffff" strokeWidth="2.5" strokeLinejoin="round" fill="none" />
    <circle cx="32" cy="32" r="8" stroke="#ffffff" strokeWidth="2" fill="none" />
    <path d="M22 32 L42 32" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
    <path d="M32 22 L32 42" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
    <path d="M25 25 L39 39" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.8" />
  </svg>
)

/* ───────── Elicit Research Emblem ───────── */
export const ElicitLogo = ({ className = 'h-10 w-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} role="img" aria-label="Elicit Research Platform">
    <rect width="64" height="64" rx="14" fill="#6366F1" />
    <circle cx="32" cy="32" r="14" fill="#ffffff" fillOpacity="0.18" />
    <path d="M32 14 V50 M14 32 H50 M19 19 L45 45 M19 45 L45 19" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    <circle cx="32" cy="32" r="5" fill="#ffffff" />
  </svg>
)

const parsePaperAuthors = (paper) => {
  const selfNeedle = (paper.highlight_author || 'Mohiul Haque').toLowerCase()
  if (paper.authors) {
    return paper.authors.split(';').map((raw) => {
      const m = raw.trim().match(/^(.+?)(?:\s*<([^>]+)>)?$/)
      const name = m ? m[1].trim() : raw.trim()
      const email = m?.[2]?.trim() || ''
      return { name, email, isSelf: name.toLowerCase().includes(selfNeedle) }
    }).filter((a) => a.name)
  }
  return [paper.author_1, paper.author_2, paper.author_3]
    .filter(Boolean)
    .map((name) => ({ name, email: '', isSelf: name.toLowerCase().includes(selfNeedle) }))
}

const formatBibTeX = (paper, authors) => {
  const year = (paper.conference_dates || '').match(/20\d\d/)?.[0] || '2026'
  const key = (paper.paper_id || paper.id || 'paper').replace(/[^a-zA-Z0-9]+/g, '_')
  const authorLine = authors.map((a) => a.name.replace(/\s*\(Mohiul Haque Rabby\)/g, '')).join(' and ')
  return [
    `@inproceedings{${key},`,
    `  author    = {${authorLine}},`,
    `  title     = {${paper.title}},`,
    `  booktitle = {${paper.conference}},`,
    `  year      = {${year}},`,
    `  note      = {${paper.status || 'Accepted'}; Paper ID: ${paper.paper_id}}`,
    `}`,
  ].join('\n')
}

const IeeePaperCard = ({ paper, delay = 0 }) => {
  const [copied, setCopied] = useState(false)
  const tags = paper.tags ? paper.tags.split(',').map((t) => t.trim()).filter(Boolean) : []
  const authors = parsePaperAuthors(paper)
  const hasEmails = authors.some((a) => a.email)

  const copyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(formatBibTeX(paper, authors))
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* clipboard blocked */ }
  }

  return (
    <Reveal delay={delay}>
      <article className="relative overflow-hidden rounded-3xl border border-stone-200/90 bg-surface p-6 shadow-xl transition duration-300 hover:shadow-2xl sm:p-8 md:p-10">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#00629B]/15 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-accent/10 blur-3xl" aria-hidden />

        <div className="relative">
          {/* Top metadata row */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="grid h-14 w-14 place-items-center rounded-2xl border border-stone-200 bg-stone-50 shadow-sm">
                <IeeeEmblem className="h-10 w-10" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="label font-bold !text-[#00629B] dark:!text-sky-400">{paper.conference_short}</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                    {paper.status || 'Accepted'}
                  </span>
                  <span className="chip !py-0.5 !text-xs font-mono text-stone-600">
                    {paper.paper_type || 'Full Research Paper'}
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs text-stone-400">
                  Paper ID: <span className="font-semibold text-stone-700">{paper.paper_id}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={copyBibtex}
                className="btn !py-2.5 border border-stone-300 bg-surface text-stone-700 hover:border-ink"
              >
                {copied ? <Check size={15} className="text-emerald-500" /> : <Copy size={15} />}
                {copied ? 'BibTeX Copied' : 'Cite BibTeX'}
              </button>
              {paper.blog_slug && (
                <Link
                  to={`/blog/${paper.blog_slug}`}
                  className="btn !py-2.5 border border-stone-300 bg-surface text-stone-700 hover:border-ink"
                >
                  <FileText size={15} /> Read Summary
                </Link>
              )}
              <a
                href={paper.conference_url}
                target="_blank"
                rel="noreferrer"
                className="btn !py-2.5 bg-ink text-paper hover:bg-teal-800"
              >
                <BookOpen size={16} /> Official Conference Site <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Paper Title */}
          <div className="mt-6">
            <p className="label">{paper.kicker_line || 'Accepted Research Paper'}</p>
            <h3 className="font-serif text-2xl font-bold leading-snug tracking-tight text-ink sm:text-3xl md:text-4xl">
              {paper.title}
            </h3>
            <p className="mt-2 text-sm text-stone-600">
              {paper.conference}
            </p>
          </div>

          {/* Authors Box */}
          <div className="mt-6 rounded-2xl border border-stone-200/80 bg-stone-50/60 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Users size={16} className="text-[#00629B] dark:text-sky-400" />
                <span className="text-xs font-semibold uppercase tracking-wider text-stone-600">Authors &amp; Contributors</span>
              </div>
              {paper.department && <span className="text-xs text-stone-400">{paper.department}</span>}
            </div>

            {hasEmails ? (
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {authors.map((a, idx) => (
                  <div
                    key={a.name}
                    className={`rounded-xl border px-3.5 py-2.5 text-xs ${
                      a.isSelf
                        ? 'border-[#00629B]/40 bg-[#00629B]/10 text-[#00629B] dark:border-sky-400/40 dark:bg-sky-400/10 dark:text-sky-300'
                        : 'border-stone-200/80 bg-surface text-stone-700'
                    }`}
                  >
                    <p className={`truncate font-semibold ${a.isSelf ? 'text-[#00629B] dark:text-sky-300' : 'text-ink'}`}>
                      {a.isSelf ? `★ ${idx + 1}. ` : `${idx + 1}. `}{a.name}
                    </p>
                    {a.email && (
                      <a
                        href={`mailto:${a.email}`}
                        className="mt-0.5 block truncate font-mono text-[11px] text-stone-500 transition hover:text-accent hover:underline"
                      >
                        {a.email}
                      </a>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-3 flex flex-wrap gap-2.5">
                {authors.map((a, idx) => (
                  <span
                    key={a.name}
                    className={
                      a.isSelf
                        ? 'chip !border-[#00629B]/40 !bg-[#00629B]/10 font-semibold text-[#00629B] dark:!border-sky-400/40 dark:!bg-sky-400/10 dark:text-sky-300'
                        : 'chip text-stone-700'
                    }
                  >
                    {a.isSelf ? `★ ${idx + 1}. ` : `${idx + 1}. `}{a.name}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Abstract / Summary */}
          <div className="mt-6">
            <p className="label">Research Abstract &amp; Technical Overview</p>
            <p className="mt-2 text-sm leading-relaxed text-stone-700 md:text-base md:leading-relaxed">
              {paper.abstract}
            </p>
          </div>

          {/* Tags */}
          {tags.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {tags.map((t) => (
                <span key={t} className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700">
                  #{t}
                </span>
              ))}
            </div>
          )}

          {/* Conference Logistics Bar */}
          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-stone-200/80 pt-6 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <Calendar size={18} className="mt-0.5 shrink-0 text-accent" />
              <div>
                <p className="label">Conference Dates</p>
                <p className="mt-1 text-sm font-semibold text-ink">{paper.conference_dates}</p>
                {paper.submission_date && <p className="text-xs text-stone-400">{paper.submission_date}</p>}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-rose-500" />
              <div>
                <p className="label">Venue &amp; Host</p>
                <p className="mt-1 text-sm font-semibold text-ink">{paper.venue}</p>
                {paper.host && <p className="text-xs text-stone-400">Host: {paper.host}</p>}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Award size={18} className="mt-0.5 shrink-0 text-amber-500" />
              <div>
                <p className="label">Academic Status</p>
                <p className="mt-1 text-sm font-semibold text-emerald-600">{paper.academic_status || 'Accepted for Oral Presentation'}</p>
                <p className="text-xs text-stone-400">{paper.status_note || 'IEEE Xplore inclusion follows presentation'}</p>
              </div>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

/* ───────── § 03 Research & Publications ───────── */
export const Research = () => {
  const [tab, setTab] = useState('all')

  const icostePaper = RESEARCH || {
    id: 'icoste',
    title: 'IoT-Based Low-Cost Intelligent Air-Quality Monitoring and Self-Calibrated Autonomous Purification System',
    paper_id: 'IEEE_i-COSTE_2026_5374',
    conference: 'IEEE i-COSTE 2026 — 12th IEEE International Conference on Sustainable Technology and Engineering',
    conference_short: 'IEEE i-COSTE 2026',
    paper_type: 'Full Research Paper',
    status: 'Accepted',
    academic_status: 'Accepted for Oral Presentation',
    status_note: 'IEEE Xplore inclusion follows presentation',
    kicker_line: 'Accepted Research Paper · Environmental IoT & Embedded AI',
    department: 'Department of CSE, JKKNIU',
    submission_date: 'Submission: September 5, 2026',
    conference_dates: 'November 1–3, 2026',
    venue: "Best Western Heritage, Cox's Bazar, Bangladesh",
    host: 'Bangladesh University of Business and Technology (BUBT)',
    author_1: 'Md. Saurob Bhuyan',
    author_2: 'F.R.M Mohiul Haque Bhuiyan (Mohiul Haque Rabby)',
    author_3: 'Md. Sujan Ali',
    conference_url: 'https://i-coste.org/',
    tags: 'IoT, ESP32-S3, Air Quality, EPA AQI, Autonomous Purification, Green Computing',
    abstract: 'Proposed an IoT-based, low-cost intelligent air-quality monitoring and autonomous purification system powered by an ESP32-S3 microcontroller. The architecture monitors multiple atmospheric pollutants, applies standard EPA-based Air Quality Index (AQI) calculations, incorporates real-time sensor-health monitoring, and drives multi-stage autonomous purification with solar-first power management and remote telemetry.',
  }

  const iccitPaper = RESEARCH_ICCIT || {
    id: 'iccit',
    title: 'A Leakage-Aware Cross-Fitted Hybrid Ensemble of BanglaBERT and Lexical Models for Bengali Fake News Detection',
    paper_id: 'ICCITconf2026-3312',
    conference: '2026 IEEE 29th International Conference on Computer and Information Technology (ICCIT)',
    conference_short: 'IEEE ICCIT 2026',
    paper_type: 'Full Research Paper',
    status: 'Accepted [Oral]',
    academic_status: 'Accepted for Oral Presentation',
    status_note: 'IEEE Xplore inclusion follows presentation',
    kicker_line: 'Accepted Research Paper · Bengali NLP & Hybrid Ensemble Learning',
    department: '6 Authors · Verified eCF Submission',
    submission_date: 'Final Paper: Bangla_Fakenews_Final_Paper.pdf',
    conference_dates: 'December 18–20, 2026',
    venue: "Cox's Bazar, Bangladesh",
    host: 'IEEE Bangladesh Section',
    authors: 'Md. Bhuyan <mdsaurobbhuyan@gmail.com>; Dr. Uzzal Kumar Prodhan <uzzalcseju@gmail.com>; F.R.M Mohiul Haque Bhuiyan <mohiulhaquerabby1432@gmail.com>; Md Samiun Basir Shuvo <sbshuvo.cs@gmail.com>; Md. Al Mosabbir Hosen <saifmosabbir19196@gmail.com>; Nadim Ahmed Shuvo <nadimahmedshuvo24@gmail.com>',
    highlight_author: 'Mohiul Haque',
    conference_url: 'http://iccit.org.bd/2026/',
    tags: 'Bengali Fake News, BanglaBERT, Headline–Body Incongruence, Cross-Fitted Stacking, Data Leakage, Uncertainty Estimation',
    abstract: 'Examines evaluation inflation and prefix truncation on a secondary Bangladeshi mainstream news corpus, applying leakage-aware cleaning (deduplicating 11,839 articles down to 8,812) and a cross-fitted hybrid ensemble. Combines a BanglaBERT Multi-View Fusion (MVF) network—encoding up to 762 body tokens via head-and-tail chunking, modeling headline–body incongruence (HBIM), and fusing 26 Bengali credibility cues (BCGF) with Monte Carlo dropout uncertainty—with four lexical linear models. Achieves 88.77% accuracy, 0.883 macro-F1, 0.767 MCC, and 0.959 ROC-AUC on a held-out test set of 1,763 articles (McNemar p ≤ 0.0014).',
  }

  const s = SURVEY || {
    title: 'Label-Free Test-Time Adaptation for Intrusion Detection',
    topic: 'Test-Time Adaptation & Machine Learning in Cybersecurity',
    status: 'Systematic Literature Review',
    curator: 'Mohiul Haque Rabby',
    platform: 'Elicit AI Research',
    artifact_url: 'https://elicit.com/artifact/bb8bde41-b4ae-4be7-af38-6bde22e144f0?share_ref=ab137438-65d9-4dd0-9348-aeca6e138f7d',
    paper_count: '7 Foundational Papers',
    benchmark_datasets: 'CIC-IDS-2018, UNSW-NB15, NF-UNSW-NB15-v3',
    tags: 'Test-Time Adaptation, Source-Free Domain Adaptation, NIDS, Network Security, Concept Drift, Unsupervised Learning',
    abstract: 'A systematic review and comparative analysis investigating label-free, source-free test-time adaptation (TTA/SFDA) techniques for Network Intrusion Detection Systems (NIDS). Explores how intrusion detection models can autonomously adapt to domain shifts and non-stationary traffic distributions without accessing proprietary source data or target labels at deployment.',
  }

  const sTags = s.tags ? s.tags.split(',').map((t) => t.trim()) : []
  const surveyPapers = SURVEY_PAPERS || []

  const TABS = [
    { id: 'all', label: 'All Research (3)' },
    { id: 'iccit', label: 'IEEE ICCIT 2026 (Accepted)' },
    { id: 'icoste', label: 'IEEE i-COSTE 2026 (Accepted)' },
    { id: 'elicit', label: 'NIDS TTA Paper (Working On)' },
  ]

  return (
    <Wrap
      id="research"
      num="03"
      kicker="Research & Publications"
      title="Academic Publications & Applied Research."
      intro="Peer-reviewed publications, systematic literature reviews, and benchmark surveys across NLP, IoT systems, and cybersecurity."
    >
      {/* Category selector tabs */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                tab === t.id
                  ? 'bg-ink text-paper'
                  : 'border border-stone-200 bg-surface text-stone-600 hover:border-ink'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <p className="text-xs text-stone-500">
          Curated &amp; Authored by <span className="font-semibold text-stone-700">Mohiul Haque Rabby</span>
        </p>
      </div>

      <div className="space-y-10">
        {/* CARD 1: IEEE i-COSTE 2026 ACCEPTED PAPER */}
        {(tab === 'all' || tab === 'icoste') && <IeeePaperCard paper={icostePaper} />}

        {/* CARD 2: IEEE ICCIT 2026 ACCEPTED PAPER */}
        {(tab === 'all' || tab === 'iccit') && <IeeePaperCard paper={iccitPaper} delay={0.04} />}

        {/* CARD 3: ELICIT SYSTEMATIC LITERATURE REVIEW & BENCHMARKING */}
        {(tab === 'all' || tab === 'elicit') && (
          <Reveal delay={0.08}>
            <article className="relative overflow-hidden rounded-3xl border border-stone-200/90 bg-surface p-6 shadow-xl transition duration-300 hover:shadow-2xl sm:p-8 md:p-10">
              <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-indigo-500/15 blur-3xl" aria-hidden />
              <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl" aria-hidden />

              <div className="relative">
                {/* Top metadata row */}
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl border border-stone-200 bg-stone-50 shadow-sm">
                      <ElicitLogo className="h-10 w-10" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="label font-bold !text-indigo-600 dark:!text-indigo-400">Elicit Systematic Review</span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
                          {s.status && !/systematic/i.test(s.status) ? s.status : 'Working On · Ongoing Research'}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                          <Sparkles size={12} />
                          Curated by Mohiul Haque Rabby
                        </span>
                        <span className="chip !py-0.5 !text-xs font-mono text-stone-600">
                          {s.paper_count || '7 Foundational Papers'}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-xs text-stone-400">
                        Topic: <span className="font-semibold text-stone-700">{s.topic}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={s.artifact_url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn !py-2.5 bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm"
                    >
                      <Layers size={16} /> Open Elicit Workspace <ArrowUpRight size={14} />
                    </a>
                    <Link
                      to="/blog/research-label-free-test-time-adaptation-for-intrusion-detection"
                      className="btn !py-2.5 border border-stone-300 bg-surface hover:border-ink"
                    >
                      <FileText size={16} /> Read Survey Analysis <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>

                {/* Survey Title */}
                <div className="mt-6">
                  <p className="label">Ongoing Research Paper · Systematic Literature Review · AI/ML in Cybersecurity &amp; NIDS</p>
                  <h3 className="font-serif text-2xl font-bold leading-snug tracking-tight text-ink sm:text-3xl md:text-4xl">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-stone-600">
                    Comprehensive study evaluating Source-Free Domain Adaptation (SFDA) and Test-Time Adaptation (TTA) algorithms to resolve generalization drop across evolving network streams.
                  </p>
                </div>

                {/* Dataset & Methodology Banner */}
                <div className="mt-6 rounded-2xl border border-stone-200/80 bg-stone-50/60 p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Shield size={16} className="text-indigo-600 dark:text-indigo-400" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-stone-600">Core Evaluation Benchmarks &amp; Datasets</span>
                    </div>
                    <span className="font-mono text-xs text-stone-500">Cross-Dataset Transfer: CIC-IDS-2018 ↔ UNSW-NB15</span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2.5">
                    <span className="chip !border-indigo-500/30 !bg-indigo-500/10 font-semibold text-indigo-700 dark:text-indigo-300">
                      CIC-IDS-2018 Benchmark
                    </span>
                    <span className="chip !border-indigo-500/30 !bg-indigo-500/10 font-semibold text-indigo-700 dark:text-indigo-300">
                      UNSW-NB15 Network Flows
                    </span>
                    <span className="chip text-stone-700">NF-UNSW-NB15-v3 NetFlow</span>
                    <span className="chip text-stone-700">Source-Free (No Raw Training PCAPs Retained)</span>
                    <span className="chip text-stone-700">Label-Free (Zero Ground-Truth at Inference)</span>
                  </div>
                </div>

                {/* Abstract / Scope */}
                <div className="mt-6">
                  <p className="label">Research Synthesis &amp; Problem Formulation</p>
                  <p className="mt-2 text-sm leading-relaxed text-stone-700 md:text-base md:leading-relaxed">
                    {s.abstract}
                  </p>
                </div>

                {/* 7 Foundational Papers Showcase */}
                {surveyPapers.length > 0 && (
                  <div className="mt-8">
                    <div className="flex items-center justify-between">
                      <p className="label flex items-center gap-1.5">
                        <BookOpen size={13} className="text-indigo-600" /> Curated Benchmark Papers (7)
                      </p>
                      <a
                        href={s.artifact_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
                      >
                        View Interactive Matrix on Elicit ↗
                      </a>
                    </div>

                    <div className="mt-3 divide-y divide-stone-200/70 overflow-hidden rounded-2xl border border-stone-200/80 bg-surface">
                      {surveyPapers.map((p, idx) => (
                        <div key={p.title} className="group p-4 transition hover:bg-stone-50/80 sm:p-5">
                          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                            <div className="flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-mono text-xs font-bold text-stone-400">P-{String(idx + 1).padStart(2, '0')}</span>
                                <span className="rounded bg-stone-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-stone-700">
                                  {p.venue} · {p.year}
                                </span>
                              </div>
                              <h4 className="mt-1.5 font-serif text-base font-bold text-ink sm:text-lg">
                                {p.title}
                              </h4>
                              <p className="mt-1 text-xs leading-relaxed text-stone-600 sm:text-sm">
                                <span className="font-semibold text-stone-700">Finding:</span> {p.takeaway}
                              </p>
                            </div>

                            <a
                              href={p.link}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-semibold text-stone-700 transition hover:border-indigo-500 hover:text-indigo-600"
                            >
                              <span>View Paper</span>
                              <ExternalLink size={12} />
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tags */}
                {sTags.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {sTags.map((t) => (
                      <span key={t} className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700">
                        #{t}
                      </span>
                    ))}
                  </div>
                )}

                {/* Verification Bar */}
                <div className="mt-8 grid grid-cols-1 gap-4 border-t border-stone-200/80 pt-6 sm:grid-cols-3">
                  <div className="flex items-start gap-3">
                    <Layers size={18} className="mt-0.5 shrink-0 text-amber-500" />
                    <div>
                      <p className="label">Research Status</p>
                      <p className="mt-1 text-sm font-semibold text-amber-600 dark:text-amber-400">Currently Working On</p>
                      <p className="text-xs text-stone-400">Elicit Artifact: bb8bde41-b4ae</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Shield size={18} className="mt-0.5 shrink-0 text-emerald-600" />
                    <div>
                      <p className="label">Target Domain</p>
                      <p className="mt-1 text-sm font-semibold text-ink">Network Intrusion Detection</p>
                      <p className="text-xs text-stone-400">Cybersecurity &amp; Autonomous ML</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <FileText size={18} className="mt-0.5 shrink-0 text-amber-500" />
                    <div>
                      <p className="label">Full Writeup</p>
                      <Link to="/blog/research-label-free-test-time-adaptation-for-intrusion-detection" className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline">
                        Read on Portfolio Blog <ArrowUpRight size={13} />
                      </Link>
                      <p className="text-xs text-stone-400">In-depth technical breakdown</p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        )}
      </div>
    </Wrap>
  )
}

/* ───────── ICPC Balloons Visual ───────── */
export const IcpcLogo = ({ className = 'h-10 w-10' }) => (
  <svg viewBox="0 0 100 100" fill="none" className={className} role="img" aria-label="ICPC Balloons">
    <ellipse cx="32" cy="38" rx="16" ry="22" fill="#0284c7" />
    <polygon points="32,60 29,64 35,64" fill="#0284c7" />
    <path d="M32 64 Q31 76 50 88" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.4" fill="none" />

    <ellipse cx="50" cy="30" rx="18" ry="24" fill="#e11d48" />
    <polygon points="50,54 47,58 53,58" fill="#e11d48" />
    <path d="M50 58 L50 88" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.4" fill="none" />

    <ellipse cx="68" cy="38" rx="16" ry="22" fill="#f59e0b" />
    <polygon points="68,60 65,64 71,64" fill="#f59e0b" />
    <path d="M68 64 Q69 76 50 88" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.4" fill="none" />

    <ellipse cx="27" cy="30" rx="3.5" ry="7" fill="#ffffff" opacity="0.45" transform="rotate(-15 27 30)" />
    <ellipse cx="45" cy="22" rx="4" ry="8" fill="#ffffff" opacity="0.45" transform="rotate(-15 45 22)" />
    <ellipse cx="63" cy="30" rx="3.5" ry="7" fill="#ffffff" opacity="0.45" transform="rotate(-15 63 30)" />

    <circle cx="50" cy="88" r="2.5" fill="currentColor" opacity="0.6" />
  </svg>
)

/* ───────── § 04 Competitive Programming & ICPC ───────── */
export const CompetitiveProgramming = () => {
  const icpc = ICPC || {
    team: 'JKKNIU Picnic Team',
    university: 'Jatiya Kabi Kazi Nazrul Islam University (JKKNIU)',
    contest: 'ICPC Asia Dhaka Regional Contest 2025 (Preliminary)',
    host: 'Bangladesh University of Business and Technology (BUBT)',
    rank: '199',
    total_teams: '1717',
    solved: '3',
    penalty: '399',
    team_id: '1112902',
    status: 'Qualified for Onsite Regional Round',
    standings_url: 'https://icpc.bubt.edu.bd/standing.php',
    member_1: 'Mohiul Haque Rabby (Self)',
    member_2: 'Teammate 1 [Needs verification]',
    member_3: 'Teammate 2 [Needs verification]',
    coach: 'Faculty Coach [Needs verification]',
  }

  return (
    <Wrap
      id="icpc"
      num="04"
      kicker="Competitive Programming"
      title="Competitive Programming & ICPC."
      intro="Official standing from the ICPC Asia Dhaka Regional Contest, university team achievements, and algorithmic contest profiles."
    >
      <div className="space-y-8">
        {/* Main ICPC Achievement Card */}
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-stone-200/90 bg-surface p-6 shadow-lg transition duration-300 hover:shadow-2xl sm:p-8 md:p-10">
            {/* Ambient subtle glow */}
            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/15 blur-3xl" aria-hidden />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl" aria-hidden />

            <div className="relative">
              {/* Header row: Branding + Status Badge + Official Link */}
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl border border-stone-200 bg-stone-50 shadow-sm">
                    <IcpcLogo className="h-10 w-10" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="label font-bold text-accent">ICPC Asia Dhaka Regional 2025</span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-600">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                        {icpc.status || 'Qualified for Onsite Round'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-stone-500">Host: {icpc.host || 'BUBT'}</p>
                  </div>
                </div>

                <a
                  href={icpc.standings_url || 'https://icpc.bubt.edu.bd/standing.php'}
                  target="_blank"
                  rel="noreferrer"
                  className="btn !py-2.5 bg-ink text-paper hover:bg-teal-800"
                >
                  <Trophy size={16} /> View Official Standings <ArrowUpRight size={14} />
                </a>
              </div>

              {/* Team Title */}
              <div className="mt-6">
                <p className="label">University Team Standing</p>
                <h3 className="font-serif text-2xl font-bold tracking-tight text-ink sm:text-3xl md:text-4xl">
                  {icpc.team}
                </h3>
                <p className="mt-1.5 text-base font-medium text-stone-600">
                  {icpc.university}
                </p>
              </div>

              {/* Verified Performance Stats Grid */}
              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                <div className="rounded-2xl border border-stone-200/80 bg-stone-50/70 p-4 shadow-sm">
                  <p className="label flex items-center gap-1.5"><Trophy size={13} className="text-amber-500" /> Official Rank</p>
                  <p className="mt-2 font-serif text-3xl font-extrabold text-ink sm:text-4xl">
                    {icpc.rank}
                    <span className="text-base font-normal text-stone-400"> / {icpc.total_teams || '1717'}</span>
                  </p>
                  <p className="mt-1 text-xs font-medium text-emerald-600">Top ~11.5% nationwide</p>
                </div>

                <div className="rounded-2xl border border-stone-200/80 bg-stone-50/70 p-4 shadow-sm">
                  <p className="label flex items-center gap-1.5"><CheckCircle2 size={13} className="text-emerald-500" /> Solved</p>
                  <p className="mt-2 font-serif text-3xl font-extrabold text-ink sm:text-4xl">
                    {icpc.solved}
                    <span className="text-base font-normal text-stone-400"> problems</span>
                  </p>
                  <p className="mt-1 text-xs text-stone-500">Accepted Solutions</p>
                </div>

                <div className="rounded-2xl border border-stone-200/80 bg-stone-50/70 p-4 shadow-sm">
                  <p className="label flex items-center gap-1.5"><Clock size={13} className="text-rose-500" /> Penalty</p>
                  <p className="mt-2 font-serif text-3xl font-extrabold text-ink sm:text-4xl">
                    {icpc.penalty}
                  </p>
                  <p className="mt-1 text-xs text-stone-500">Time penalty points</p>
                </div>

                <div className="rounded-2xl border border-stone-200/80 bg-stone-50/70 p-4 shadow-sm">
                  <p className="label flex items-center gap-1.5"><Shield size={13} className="text-accent" /> Team ID</p>
                  <p className="mt-2 font-serif text-2xl font-extrabold text-ink sm:text-3xl">
                    {icpc.team_id || '1112902'}
                  </p>
                  <p className="mt-1 text-xs text-stone-500">Official BUBT ID</p>
                </div>
              </div>

              {/* Roster & Verification Footer */}
              <div className="mt-8 rounded-2xl border border-stone-200/70 bg-stone-50/50 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Users size={16} className="text-accent" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-stone-600">Team Registration</span>
                  </div>
                  <span className="font-mono text-xs text-stone-400">Team ID {icpc.team_id || '1112902'} · JKKNIU</span>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="chip !border-accent/40 !bg-accent-soft/40 font-semibold text-accent-dark">
                    ★ {icpc.member_1 || 'Mohiul Haque Rabby'}
                  </span>
                  {[icpc.member_2, icpc.member_3]
                    .filter((m) => m && !/\[needs verification\]/i.test(m))
                    .map((m) => (
                      <span key={m} className="chip text-stone-600">{m}</span>
                    ))}
                  {icpc.coach && !/\[needs verification\]/i.test(icpc.coach) && (
                    <span className="chip text-stone-500">Coach: {icpc.coach}</span>
                  )}
                  <span className="chip text-stone-600">Rank #{icpc.rank} / {icpc.total_teams || '1717'}</span>
                </div>

                <p className="mt-3 text-xs text-stone-500">
                  <span className="font-semibold text-stone-600">Official Source Verification:</span> Results verified directly from the <a href="https://icpc.bubt.edu.bd/standing.php" target="_blank" rel="noreferrer" className="underline hover:text-accent">BUBT ICPC Preliminary Standings</a> (Row #199).
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Companion Row: Personal CP Profile & Multi-Platform Solves */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Codeforces Profile Card */}
          <Reveal delay={0.1}>
            <div className="tile h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <CodeforcesIcon size={22} />
                    <span className="font-serif text-lg font-semibold text-ink">Codeforces</span>
                  </div>
                  <span className="rounded-full bg-stone-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-stone-700">
                    Max: 1128
                  </span>
                </div>

                <p className="mt-4 font-mono text-xl font-bold text-ink">
                  @{PROFILE.handle || 'Mohiul_Haque_Rabby'}
                </p>
                <p className="mt-2 text-sm text-stone-600">
                  Active rated contestant in Div. 2 & Div. 3 rounds. Continuously solving problems covering Dynamic Programming, Math, Number Theory, Graphs, and Greedy algorithms.
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-stone-200 bg-surface p-3">
                    <p className="label">Total Solved</p>
                    <p className="mt-1 font-serif text-2xl font-bold text-accent-dark">337+</p>
                  </div>
                  <div className="rounded-xl border border-stone-200 bg-surface p-3">
                    <p className="label">Current Status</p>
                    <p className="mt-1 font-serif text-2xl font-bold text-ink">Active</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between">
                <span className="text-xs text-stone-500">Continuous problem solving</span>
                <a
                  href={PROFILE.codeforces || 'https://codeforces.com/profile/Mohiul_Haque_Rabby'}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-dark"
                >
                  Codeforces Profile <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Training & Multi-Platform Solves */}
          <Reveal delay={0.15}>
            <div className="tile h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Flame size={20} className="text-orange-500" />
                    <span className="font-serif text-lg font-semibold text-ink">Training & Platforms</span>
                  </div>
                  <span className="rounded-full bg-orange-500/10 px-2.5 py-0.5 text-xs font-semibold text-orange-600">
                    CPS Academy Batch-3
                  </span>
                </div>

                <p className="mt-4 text-sm text-stone-600">
                  Rigorous competitive programming training through CPS Academy Batch-3. Solved 350+ problems across leading platforms with strong foundational grasp of time complexity and algorithm design.
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {PROFILE.codeforces && (
                    <a href={PROFILE.codeforces} target="_blank" rel="noreferrer" className="chip hover:border-accent hover:text-accent">
                      Codeforces ↗
                    </a>
                  )}
                  {PROFILE.leetcode && (
                    <a href={PROFILE.leetcode} target="_blank" rel="noreferrer" className="chip hover:border-accent hover:text-accent">
                      LeetCode ↗
                    </a>
                  )}
                  {PROFILE.codechef && (
                    <a href={PROFILE.codechef} target="_blank" rel="noreferrer" className="chip hover:border-accent hover:text-accent">
                      CodeChef ↗
                    </a>
                  )}
                  {PROFILE.stopstalk && (
                    <a href={PROFILE.stopstalk} target="_blank" rel="noreferrer" className="chip hover:border-accent hover:text-accent">
                      StopStalk ↗
                    </a>
                  )}
                  {PROFILE.hackerrank && (
                    <a href={PROFILE.hackerrank} target="_blank" rel="noreferrer" className="chip hover:border-accent hover:text-accent">
                      HackerRank ↗
                    </a>
                  )}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between">
                <span className="text-xs text-stone-500">Executive, Mid-Day Programming Club</span>
                <span className="font-mono text-xs font-semibold text-stone-600">350+ Global Solves</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Wrap>
  )
}

/* ───────── § 06 Credentials ───────── */
const orgGroups = () => Object.entries(ORGANIZATIONS.reduce((m, o) => ((m[o.org] ||= []).push(o), m), {}))

function ExecutiveCommitteeSpotlight({ ec }) {
  if (!ec) return null
  const members = parseLabeledLinks(ec.members)
  const initiatives = (ec.initiatives || '').split(',').map((s) => s.trim()).filter(Boolean)
  const imgSrc = ec.image ? `${import.meta.env.BASE_URL}${ec.image}` : ''

  return (
    <Reveal className="mt-12">
      <article className="spotlight-card spotlight-shell relative overflow-hidden rounded-3xl border border-stone-200/90 bg-surface p-4 shadow-xl sm:p-6 md:p-8">
        <div className="spotlight-glow pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-teal-500/15 blur-3xl" aria-hidden />
        <div className="spotlight-glow pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" aria-hidden />

        <div className={`spotlight-grid relative ${imgSrc ? 'has-media' : ''}`}>
          <header className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 px-2.5 py-1 text-[11px] font-semibold text-teal-700 dark:text-teal-300 sm:px-3 sm:text-xs">
                <Users size={12} aria-hidden />
                {ec.badge || 'Leadership Committee'}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-700 dark:text-amber-300 sm:text-xs">
                <Sparkles size={12} aria-hidden />
                {ec.subtitle}
              </span>
              {ec.period && (
                <span className="chip !px-2.5 !py-0.5 !text-[11px] font-mono text-stone-500 sm:!text-xs">{ec.period}</span>
              )}
            </div>

            <h4 className="ctf-title mt-3 font-serif font-bold tracking-tight text-ink sm:mt-4">
              {ec.title}
            </h4>
            <p className="mt-1.5 flex flex-col gap-1 text-xs text-stone-600 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:text-sm">
              <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                <Building2 size={14} className="shrink-0 text-accent" aria-hidden />
                <span>{ec.university}</span>
              </span>
              {ec.motto && (
                <>
                  <span className="hidden text-stone-400 sm:inline" aria-hidden>·</span>
                  <span className="font-mono text-xs text-amber-700 dark:text-amber-300">{ec.motto}</span>
                </>
              )}
            </p>
          </header>

          <div className="min-w-0 space-y-4 sm:space-y-5">
            <p className="ctf-summary text-sm leading-relaxed text-stone-700 md:text-base md:leading-relaxed">
              {ec.summary}
            </p>

            {members.length > 0 && (
              <div className="rounded-2xl border border-stone-200/80 bg-stone-50/60 p-3.5 sm:p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-600">
                    <Award size={14} className="text-accent" aria-hidden />
                    {ec.subtitle || 'Executive Committee'} ({members.length} Members)
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {members.map((m) => {
                    const isSelf = /mohiul haque/i.test(m.label)
                    const baseCls = isSelf
                      ? 'chip !border-accent/40 !bg-accent-soft/40 font-semibold text-accent-dark'
                      : 'chip text-stone-700'
                    return m.url ? (
                      <a
                        key={m.label}
                        href={m.url}
                        target="_blank"
                        rel="noreferrer"
                        className={`ctf-touch-target ${baseCls} inline-flex items-center gap-1.5 !px-3 !py-1.5 !text-xs hover:border-accent hover:text-accent`}
                      >
                        <span>{isSelf ? `★ ${m.label}` : m.label}</span>
                        <ArrowUpRight size={11} className="shrink-0 opacity-70" aria-hidden />
                      </a>
                    ) : (
                      <span
                        key={m.label}
                        className={`${baseCls} inline-flex items-center gap-1.5 !px-3 !py-1.5 !text-xs`}
                      >
                        <span>{isSelf ? `★ ${m.label}` : m.label}</span>
                      </span>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          {imgSrc && (
            <div className="ctf-media min-w-0">
              <img
                src={imgSrc}
                alt={`${ec.title} — ${ec.subtitle} banner showing executive members`}
                loading="lazy"
                decoding="async"
                className="spotlight-image w-full rounded-2xl border border-stone-200/90 bg-emerald-950 object-contain shadow-lg"
              />
            </div>
          )}

          {initiatives.length > 0 && (
            <footer className="flex min-w-0 flex-wrap items-center gap-2 border-t border-stone-200/80 pt-4">
              <span className="label mr-1">Initiatives:</span>
              {initiatives.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700"
                >
                  {item}
                </span>
              ))}
            </footer>
          )}
        </div>
      </article>
    </Reveal>
  )
}

export const Credentials = () => (
  <div className="bg-stone-100/70">
    <Wrap id="credentials" num="06" kicker="Background" title="Certified, educated, and leading.">
      <h3 className="mb-4 flex items-center gap-2 font-serif text-xl font-semibold"><Award size={20} className="text-accent" /> Appendix A — Certifications</h3>
      <div className="grid gap-4 md:grid-cols-3">
        {CERTIFICATIONS.map((c, i) => (
          <Reveal key={c.name} delay={i * 0.06}>
            <div className="tile h-full">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-soft font-serif text-lg font-bold text-accent-dark">{c.issuer[0]}</span>
              <p className="mt-4 font-semibold leading-snug">{c.name}</p>
              <p className="mt-1 text-sm text-stone-500">{c.issuer} · {c.date}</p>
              <p className="mt-3 break-all rounded-lg bg-stone-50 px-2 py-1 font-mono text-[11px] text-stone-400">ID {c.id}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-4 text-sm text-stone-600"><span className="font-semibold">Course:</span> {COURSES[0]}</p>

      <div className="mt-14 grid gap-10 md:grid-cols-2">
        <div>
          <h3 className="mb-5 flex items-center gap-2 font-serif text-xl font-semibold"><GraduationCap size={20} className="text-accent" /> Appendix B — Education</h3>
          <ol className="relative space-y-6 border-l-2 border-stone-200 pl-6">
            {EDUCATION.map((e) => (
              <li key={e.degree} className="relative">
                <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-paper bg-accent" />
                <p className="font-mono text-xs font-medium text-accent">{e.period}</p>
                <p className="font-semibold">{e.degree}</p>
                <p className="text-sm text-stone-600">{e.school}</p>
                <p className="mt-1 inline-block rounded-full bg-surface px-2.5 py-0.5 text-xs font-medium ring-1 ring-stone-200">{e.score}</p>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3 className="mb-5 flex items-center gap-2 font-serif text-xl font-semibold"><Building2 size={20} className="text-accent" /> Appendix C — Leadership</h3>
          <div className="space-y-3">
            {orgGroups().map(([org, roles]) => (
              <div key={org} className="tile !p-5">
                <p className="font-semibold">{org}</p>
                <ul className="mt-2 space-y-1.5">
                  {roles.map((r) => (
                    <li key={r.role + r.period} className="flex flex-wrap justify-between gap-x-3 gap-y-0.5 text-sm"><span className="text-stone-700">{r.role}</span><span className="shrink-0 text-stone-400">{r.period}</span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ExecutiveCommitteeSpotlight ec={EXECUTIVE_COMMITTEE} />
    </Wrap>
  </div>
)

/* ───────── § 05 Projects ───────── */
const PROJECT_ICON = [Database, Activity, Landmark, Terminal]

export const Projects = () => (
  <Wrap id="projects" num="05" kicker="Case studies" title="Things I've built.">
    <div className="grid gap-5 md:grid-cols-2">
      {PROJECTS.map((p, i) => {
        const Icon = PROJECT_ICON[i % PROJECT_ICON.length]
        const isRepo = p.github.replace(/\/$/, '').split('/').length > 4
        return (
          <Reveal key={p.title} delay={i * 0.07} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-stone-200 bg-surface transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-stone-900/10">
              <div className="relative grid h-44 place-items-center overflow-hidden" style={{ background: `linear-gradient(135deg, hsl(${p.hue} 55% 20%), hsl(${p.hue} 60% 42%))` }}>
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '22px 22px' }} aria-hidden />
                <span className="absolute left-4 top-3 font-mono text-[11px] tracking-widest text-white/70">P-{String(i + 1).padStart(2, '0')}</span>
                <Icon size={56} strokeWidth={1.2} className="relative text-white/90 transition duration-500 group-hover:scale-110" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-serif text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-stone-600">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700">{t}</span>)}</div>
                <a href={p.github} target="_blank" rel="noreferrer" className="mt-auto inline-flex w-fit pt-5 items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-dark">
                  <Github size={15} /> {isRepo ? 'View code' : 'GitHub profile'} <ArrowUpRight size={14} />
                </a>
              </div>
            </article>
          </Reveal>
        )
      })}
    </div>
  </Wrap>
)

/* ───────── § 08 Contact ───────── */
export function Contact() {
  const [f, setF] = useState({ name: '', email: '', msg: '' })
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  // No backend: opens the visitor's mail app with the message filled in.
  const submit = (e) => {
    e.preventDefault()
    setSent(true)
    const body = encodeURIComponent(`From: ${f.name} <${f.email}>\n\n${f.msg}`)
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Portfolio contact from ' + f.name)}&body=${body}`
  }
  const input = 'mt-1.5 w-full rounded-xl border border-stone-300 bg-surface px-4 py-2.5 text-ink outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/15'

  return (
    <section id="contact" className="px-4 pb-20 md:pb-28">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-band p-6 text-white ring-1 ring-white/10 sm:p-8 md:rounded-[2.5rem] md:p-14">
        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-accent/30 blur-3xl" aria-hidden />
        <div className="relative grid gap-10 md:grid-cols-2">
          <div>
            <p className="kicker !text-teal-200 before:!bg-teal-200">§ 08 / End of report</p>
            <h2 className="font-serif text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">Let's build software, research, or systems.</h2>
            <p className="mt-4 max-w-md text-stone-400">Open to software engineering roles, AI/NLP &amp; IoT research collaborations, and algorithmic engineering teams.</p>
            <div className="mt-8 space-y-2">
              <a href={`mailto:${PROFILE.email}`} className="flex max-w-full items-center gap-2 text-[15px] font-semibold text-teal-200 underline-offset-4 hover:underline sm:text-lg"><Mail size={18} /> {PROFILE.email}</a>
              {PROFILE.phone && <a href={`tel:${PROFILE.phone}`} className="flex items-center gap-2 font-mono text-sm text-teal-100 hover:text-white"><Phone size={16} /> {PROFILE.phone} {PROFILE.phone_alt ? `· ${PROFILE.phone_alt}` : ''}</a>}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {[
                [Github, PROFILE.github, 'GitHub'],
                [Linkedin, PROFILE.linkedin, 'LinkedIn'],
                ...(PROFILE.codeforces ? [[CodeforcesIcon, PROFILE.codeforces, 'Codeforces']] : []),
              ].map(([Icon, href, label]) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" className="btn border border-white/20 !py-2.5 hover:bg-white hover:!text-[#0c0a09]"><Icon size={16} /> {label}</a>
              ))}
              <a href={`${import.meta.env.BASE_URL}Mohiul_Haque_Rabby_CV.pdf`} download="Mohiul_Haque_Rabby_CV.pdf" className="btn border border-teal-300/40 bg-teal-400/15 text-teal-100 !py-2.5 hover:bg-white hover:!text-[#0c0a09]"><Download size={16} /> Download CV</a>
            </div>
          </div>
          <form onSubmit={submit} className="space-y-4 rounded-3xl bg-surface p-6 text-ink">
            <label className="block text-sm font-medium text-stone-600">Name<input required className={input} value={f.name} onChange={set('name')} /></label>
            <label className="block text-sm font-medium text-stone-600">Email<input required type="email" className={input} value={f.email} onChange={set('email')} /></label>
            <label className="block text-sm font-medium text-stone-600">Message<textarea required rows={4} className={`${input} resize-none`} value={f.msg} onChange={set('msg')} /></label>
            <button className="btn w-full bg-teal-700 text-white hover:bg-teal-800"><Send size={15} /> Send message</button>
            {sent && <p className="text-center text-xs text-stone-500">Opening your email app with the message filled in…</p>}
          </form>
        </div>
      </div>
    </section>
  )
}
