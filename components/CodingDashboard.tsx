'use client'

import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, CalendarDays, CheckCircle2, Flame, Loader2, Trophy } from 'lucide-react'

type Submission = {
  title: string
  titleSlug: string
  timestamp: string
  statusDisplay: string
  lang: string
}

type CodingData = {
  matchedUser: {
    profile: { ranking: number }
    submitStatsGlobal: { acSubmissionNum: { difficulty: string; count: number; submissions: number }[] }
    userCalendar: {
      activeYears: number[]
      streak: number
      totalActiveDays: number
      submissionCalendar: string
    }
  }
  recentSubmissionList: Submission[]
}

const currentYear = new Date().getFullYear()
const colorLevels = ['bg-neutral-100', 'bg-[#d8dfd1]', 'bg-[#aebba4]', 'bg-[#74816a]', 'bg-accent']

function getColorLevel(count: number) {
  if (count === 0) return 0
  if (count <= 2) return 1
  if (count <= 5) return 2
  if (count <= 9) return 3
  return 4
}

function Heatmap({ calendar, year }: { calendar: Record<string, number>; year: number }) {
  const [tooltip, setTooltip] = useState<{ x: number; y: number; label: string } | null>(null)
  const days = useMemo(() => {
    const start = new Date(Date.UTC(year, 0, 1))
    const end = new Date(Date.UTC(year, 11, 31))
    const result: { date: Date; count: number }[] = []
    for (const date = new Date(start); date <= end; date.setUTCDate(date.getUTCDate() + 1)) {
      const copy = new Date(date)
      result.push({ date: copy, count: calendar[Math.floor(copy.getTime() / 1000)] || 0 })
    }
    return result
  }, [calendar, year])

  const showTooltip = (element: HTMLButtonElement, label: string) => {
    const rect = element.getBoundingClientRect()
    setTooltip({ x: rect.left + rect.width / 2, y: rect.top - 10, label })
  }

  return (
    <>
      <div className="overflow-x-auto pt-2 pb-2 px-1 -mx-1">
        <div className="grid grid-flow-col grid-rows-7 gap-1 min-w-[760px] w-max">
          {days.map(({ date, count }) => {
            const level = getColorLevel(count)
            const dateLabel = date.toLocaleDateString(undefined, {
              timeZone: 'UTC',
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })
            const tooltipLabel = `${count} submission${count === 1 ? '' : 's'} · ${dateLabel}`
            return (
              <button
                type="button"
                key={date.toISOString()}
                aria-label={`${dateLabel}: ${count} submission${count === 1 ? '' : 's'}`}
                onMouseEnter={(event) => showTooltip(event.currentTarget, tooltipLabel)}
                onMouseLeave={() => setTooltip(null)}
                onFocus={(event) => showTooltip(event.currentTarget, tooltipLabel)}
                onBlur={() => setTooltip(null)}
                className={`relative w-3 h-3 rounded-[3px] ${colorLevels[level]} transition-transform hover:scale-125 focus:scale-125 focus:outline-none focus:ring-2 focus:ring-accent/30`}
              />
            )
          })}
        </div>
      </div>
      {tooltip && typeof document !== 'undefined' && createPortal(
        <div
          role="tooltip"
          className="pointer-events-none fixed z-[9999] -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg bg-text-primary px-3 py-2 text-xs font-medium text-white shadow-lg"
          style={{ left: tooltip.x, top: tooltip.y }}
        >
          {tooltip.label}
        </div>,
        document.body,
      )}
    </>
  )
}

export default function CodingDashboard() {
  const [platform, setPlatform] = useState<'all' | 'leetcode' | 'cses'>('all')
  const [year, setYear] = useState(currentYear)
  const [data, setData] = useState<CodingData | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const initialPlatform = params.get('platform')
    if (initialPlatform === 'leetcode' || initialPlatform === 'cses') setPlatform(initialPlatform)
  }, [])

  useEffect(() => {
    setData(null)
    setError('')
    fetch(`/api/coding?year=${year}`)
      .then(async (response) => {
        const body = await response.json()
        if (!response.ok) throw new Error(body.error || 'Unable to load activity')
        return body
      })
      .then(setData)
      .catch((reason) => setError(reason instanceof Error ? reason.message : String(reason)))
  }, [year])

  const calendar = useMemo(() => {
    if (!data) return {}
    try { return JSON.parse(data.matchedUser.userCalendar.submissionCalendar) as Record<string, number> }
    catch { return {} }
  }, [data])

  const accepted = data?.matchedUser.submitStatsGlobal.acSubmissionNum.find((item) => item.difficulty === 'All')?.count || 0
  const calendarTotal = Object.values(calendar).reduce((sum, count) => sum + count, 0)
  const showLeetCode = platform !== 'cses'

  return (
    <main className="min-h-screen bg-warm-white px-6 py-10 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-accent transition-colors mb-10">
          <ArrowLeft className="w-4 h-4" /> Back home
        </Link>

        <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent mb-2">arsesp</p>
            <h1 className="text-4xl md:text-5xl font-serif font-semibold tracking-tight">Coding Activity</h1>
            <p className="text-sm text-text-secondary mt-2">Problem-solving across LeetCode and CSES.</p>
          </div>
          <div className="flex gap-2 p-1 bg-white border border-neutral-200 rounded-xl w-fit">
            {(['all', 'leetcode', 'cses'] as const).map((item) => (
              <button key={item} onClick={() => setPlatform(item)} className={`px-4 py-2 rounded-lg text-xs font-medium capitalize transition-colors ${platform === item ? 'bg-accent text-white' : 'text-text-secondary hover:text-text-primary'}`}>
                {item === 'all' ? 'All activity' : item}
              </button>
            ))}
          </div>
        </header>

        {platform === 'cses' ? (
          <section className="bento-card">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center"><Trophy className="w-5 h-5 text-accent" /></div>
              <div>
                <h2 className="text-xl font-serif font-semibold">CSES · arsesp</h2>
                <p className="text-sm text-text-secondary mt-1 max-w-xl">CSES public profiles use a numeric user ID in their URL. Add your profile URL to connect solved-task and submission activity here.</p>
                <a href="https://cses.fi/problemset/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 mt-4 text-sm font-medium text-accent hover:underline">Open CSES <ArrowUpRight className="w-4 h-4" /></a>
              </div>
            </div>
          </section>
        ) : !data && !error ? (
          <div className="bento-card flex items-center justify-center gap-3 py-20 text-sm text-text-secondary"><Loader2 className="w-4 h-4 animate-spin" /> Loading activity…</div>
        ) : error ? (
          <div className="bento-card py-12 text-center"><p className="text-sm text-text-secondary">{error}</p></div>
        ) : data && showLeetCode ? (
          <>
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
              {[
                { label: 'Lifetime problems solved', value: accepted.toLocaleString(), icon: CheckCircle2 },
                { label: `${year} submissions`, value: calendarTotal.toLocaleString(), icon: CalendarDays },
                { label: 'Active days', value: data.matchedUser.userCalendar.totalActiveDays.toLocaleString(), icon: Flame },
                { label: 'Global rank', value: `#${data.matchedUser.profile.ranking.toLocaleString()}`, icon: Trophy },
              ].map((stat) => <div key={stat.label} className="bento-card"><stat.icon className="w-4 h-4 text-accent mb-5" /><p className="text-2xl font-serif font-semibold">{stat.value}</p><p className="text-xs text-text-muted mt-1">{stat.label}</p></div>)}
            </section>

            <section className="bento-card mb-3">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div><h2 className="text-xl font-serif font-semibold">Submission activity</h2><p className="text-xs text-text-muted mt-1">LeetCode calendar for {year} · hover or focus on a day for details</p></div>
                <select aria-label="Activity year" value={year} onChange={(event) => setYear(Number(event.target.value))} className="bg-warm-white border border-neutral-200 rounded-lg px-3 py-2 text-xs text-text-secondary outline-none focus:border-accent">
                  {Array.from(new Set([currentYear, ...(data.matchedUser.userCalendar.activeYears || [])])).sort((a, b) => b - a).map((item) => <option key={item}>{item}</option>)}
                </select>
              </div>
              <Heatmap calendar={calendar} year={year} />
              <div className="flex flex-wrap items-center justify-end gap-1 mt-3 text-[10px] text-text-muted"><span className="mr-1">Submissions</span>{colorLevels.map((color, index) => <span key={index} className={`inline-flex w-5 h-5 items-center justify-center rounded-[4px] ${color} ${index > 2 ? 'text-white' : 'text-text-secondary'}`}>{index === 0 ? '0' : index === 1 ? '1' : index === 2 ? '3' : index === 3 ? '6' : '10+'}</span>)}</div>
            </section>

            <section className="bento-card">
              <div className="flex items-center justify-between mb-5"><div><h2 className="text-xl font-serif font-semibold">Recent submissions</h2><p className="text-xs text-text-muted mt-1">Latest public LeetCode attempts</p></div><a href="https://leetcode.com/u/arsesp/" target="_blank" rel="noopener noreferrer" className="text-xs font-medium text-accent hover:underline">View profile ↗</a></div>
              <div className="divide-y divide-neutral-100">
                {data.recentSubmissionList.map((submission, index) => (
                  <a key={`${submission.timestamp}-${index}`} href={`https://leetcode.com/problems/${submission.titleSlug}/`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-4 py-3 group">
                    <div className="min-w-0"><p className="text-sm font-medium text-text-primary truncate group-hover:text-accent transition-colors">{submission.title}</p><p className="text-[11px] text-text-muted mt-0.5">{submission.lang} · {new Date(Number(submission.timestamp) * 1000).toLocaleDateString()}</p></div>
                    <span className={`text-[10px] font-medium rounded-full px-2.5 py-1 whitespace-nowrap ${submission.statusDisplay === 'Accepted' ? 'bg-accent/10 text-accent' : 'bg-neutral-100 text-text-secondary'}`}>{submission.statusDisplay}</span>
                  </a>
                ))}
              </div>
            </section>
          </>
        ) : null}
      </div>
    </main>
  )
}
