// GET /api/leetcode -> { days: { unixSeconds: submissions }, solved: { All, Easy, Medium, Hard } }
const USER = 'akankshaexl'
const QUERY = `query ($u: String!, $a: Int, $b: Int) {
  matchedUser(username: $u) {
    submitStatsGlobal { acSubmissionNum { difficulty count } }
    thisYear: userCalendar(year: $a) { submissionCalendar }
    lastYear: userCalendar(year: $b) { submissionCalendar }
  }
}`

export default async function handler(req, res) {
  try {
    const year = new Date().getUTCFullYear()
    const r = await fetch('https://leetcode.com/graphql/', {
      method: 'POST',
      headers: { 'content-type': 'application/json', referer: `https://leetcode.com/u/${USER}/`, 'user-agent': 'Mozilla/5.0 (portfolio heatmap)' },
      body: JSON.stringify({ query: QUERY, variables: { u: USER, a: year, b: year - 1 } }),
    })
    if (!r.ok) throw new Error(`leetcode said ${r.status}`)
    const u = (await r.json()).data?.matchedUser
    if (!u) throw new Error('no such leetcode user')
    // refreshed at most every 10 minutes, and the old copy is served meanwhile
    res.setHeader('cache-control', 's-maxage=600, stale-while-revalidate=86400')
    res.status(200).json({
      days: { ...JSON.parse(u.lastYear.submissionCalendar), ...JSON.parse(u.thisYear.submissionCalendar) },
      solved: Object.fromEntries(u.submitStatsGlobal.acSubmissionNum.map((x) => [x.difficulty, x.count])),
    })
  } catch (e) {
    res.setHeader('cache-control', 'no-store')
    res.status(502).json({ error: String(e.message || e) })
  }
}
