import { NextResponse } from 'next/server'

const query = `
  query codingActivity($username: String!, $year: Int!) {
    matchedUser(username: $username) {
      username
      profile { ranking }
      submitStatsGlobal {
        acSubmissionNum { difficulty count submissions }
      }
      userCalendar(year: $year) {
        activeYears
        streak
        totalActiveDays
        submissionCalendar
      }
    }
    recentSubmissionList(username: $username, limit: 20) {
      title
      titleSlug
      timestamp
      statusDisplay
      lang
    }
  }
`

export async function GET(request: Request) {
  const yearParam = new URL(request.url).searchParams.get('year')
  const year = Number(yearParam) || new Date().getFullYear()

  try {
    const response = await fetch('https://leetcode.com/graphql/', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ query, variables: { username: 'arsesp', year } }),
      next: { revalidate: 1800 },
    })

    if (!response.ok) throw new Error(`LeetCode returned ${response.status}`)
    const payload = await response.json()
    if (payload.errors || !payload.data?.matchedUser) throw new Error('LeetCode profile unavailable')

    return NextResponse.json(payload.data)
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unable to load coding activity' },
      { status: 502 },
    )
  }
}
