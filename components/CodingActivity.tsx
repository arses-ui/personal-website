'use client'

import Link from 'next/link'
import { ArrowUpRight, Code2, Trophy } from 'lucide-react'

const platforms = [
  {
    name: 'CSES',
    description: 'Algorithmic problem solving and competitive programming practice.',
    href: '/coding?platform=cses',
    icon: Trophy,
  },
  {
    name: 'LeetCode',
    description: 'Data structures, algorithms, and interview problem-solving activity.',
    href: '/coding?platform=leetcode',
    icon: Code2,
  },
]

export default function CodingActivity() {
  return (
    <section id="coding" className="py-2 px-6 lg:px-8 scroll-mt-28">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-1 mb-4">
          <h2 className="section-heading">Coding Activity</h2>
          <Link href="/coding" className="text-xs font-medium text-text-secondary hover:text-accent transition-colors">
            Open activity dashboard →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {platforms.map((platform) => {
            const Icon = platform.icon
            return (
              <Link key={platform.name} href={platform.href} className="bento-card group flex items-start gap-4 hover:-translate-y-1 transition-transform">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-accent" />
                </div>
                <div className="flex-grow min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="text-lg font-serif font-semibold text-text-primary group-hover:text-accent transition-colors">{platform.name}</h3>
                    <ArrowUpRight className="w-4 h-4 text-text-muted flex-shrink-0 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <p className="text-xs text-text-secondary leading-relaxed">{platform.description}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
