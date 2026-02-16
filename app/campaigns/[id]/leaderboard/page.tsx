"use client"

import { useQuery } from "@tanstack/react-query"
import Link from "next/link"
import { formatSol, formatNumber } from "@/lib/utils"

export default function LeaderboardPage({ params }: { params: { id: string } }) {
  // Get current session using our custom auth
  const { data: sessionData } = useQuery({
    queryKey: ["session"],
    queryFn: async () => {
      const res = await fetch("/api/auth/session")
      return res.json()
    },
  })
  
  const session = sessionData?.user ? { user: sessionData.user } : null
  
  const { data, isLoading } = useQuery({
    queryKey: ["leaderboard", params.id],
    queryFn: async () => {
      const res = await fetch(`/api/campaigns/${params.id}/leaderboard`)
      if (!res.ok) throw new Error("Failed to fetch")
      return res.json()
    },
  })

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-text-secondary text-small">Loading leaderboard...</div>
      </div>
    )
  }

  return (
    <main className="min-h-screen">
      {/* Minimal header */}
      <header className="border-b border-border h-14 flex items-center px-6">
        <div className="flex items-center gap-2">
          <Link href="/" className="text-subtitle font-bold hover:text-text-secondary">
            BagWork
          </Link>
          <span className="text-text-tertiary">/</span>
          <span className="text-small text-text-secondary">Leaderboard</span>
        </div>
        <div className="flex-1" />
        <Link href="/" className="text-small text-text-secondary hover:text-text-primary">
          Back to Campaigns
        </Link>
      </header>

      <div className="p-6">
        {/* Header stats */}
        <div className="mb-8">
          <h1 className="text-title mb-4">Campaign Leaderboard</h1>
          <div className="flex gap-8">
            <div>
              <span className="text-tiny uppercase tracking-wider text-text-tertiary">Participants</span>
              <div className="text-subtitle font-mono">{data?.totalParticipants || 0}</div>
            </div>
            <div>
              <span className="text-tiny uppercase tracking-wider text-text-tertiary">Total Score</span>
              <div className="text-subtitle font-mono">{formatNumber(data?.totalScore || 0)}</div>
            </div>
            <div>
              <span className="text-tiny uppercase tracking-wider text-text-tertiary">Period</span>
              <div className="text-subtitle">24h</div>
            </div>
            <div>
              <span className="text-tiny uppercase tracking-wider text-text-tertiary">Pool Size</span>
              <div className="text-subtitle font-mono text-color-profit">0.847 SOL</div>
            </div>
          </div>
        </div>

        {/* Dense data table */}
        {data?.leaderboard && data.leaderboard.length > 0 ? (
          <div className="border border-border">
            <table className="w-full">
              <thead>
                <tr className="bg-bg-secondary/50 text-tiny uppercase tracking-wider text-text-secondary h-10">
                  <th className="text-center px-3 py-2 w-16">Rank</th>
                  <th className="text-left px-3 py-2">Bagworker</th>
                  <th className="text-right px-3 py-2">Followers</th>
                  <th className="text-right px-3 py-2">Posts</th>
                  <th className="text-right px-3 py-2">Score</th>
                  <th className="text-right px-3 py-2">Share %</th>
                  <th className="text-right px-3 py-2">Est. Payout</th>
                </tr>
              </thead>
              <tbody>
                {data.leaderboard.map((entry: any) => {
                  const isCurrentUser = entry.user.xHandle === session?.user?.handle
                  const sharePercent = data.totalScore > 0 
                    ? ((entry.totalScore / data.totalScore) * 100).toFixed(2)
                    : "0.00"
                  
                  return (
                    <tr 
                      key={entry.user.id} 
                      className={`data-row ${isCurrentUser ? "bg-accent-primary/5" : ""}`}
                    >
                      <td className={`text-center px-3 py-2 ${entry.rank <= 3 ? "rank top-3" : "rank"}`}>
                        {entry.rank <= 3 ? (
                          <span className="font-bold">#{entry.rank}</span>
                        ) : (
                          entry.rank
                        )}
                      </td>
                      <td className="px-3 py-2">
                        <span className="text-small font-medium">
                          @{entry.user.xHandle}
                        </span>
                      </td>
                      <td className="numeric px-3 py-2 text-tiny text-text-secondary">
                        {formatNumber(entry.user.xFollowerCount || 0)}
                      </td>
                      <td className="numeric px-3 py-2">
                        {entry.postCount}
                      </td>
                      <td className="numeric px-3 py-2 font-medium">
                        {formatNumber(Math.round(entry.totalScore))}
                      </td>
                      <td className="numeric px-3 py-2 text-tiny text-text-secondary">
                        {sharePercent}%
                      </td>
                      <td className="numeric px-3 py-2">
                        <span className="text-color-profit font-medium">
                          {formatSol(entry.estimatedPayout)}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="border border-border p-12 text-center">
            <p className="text-text-secondary">No scores yet. Start posting to earn.</p>
          </div>
        )}
        
        {/* Footer info */}
        <div className="mt-6 text-tiny text-text-tertiary">
          <p>Scores update every 15 minutes. Payouts distribute every 1-3 hours when pool exceeds 0.01 SOL.</p>
          <p className="mt-1">Platform takes 20% fee. Remaining 80% distributed pro-rata by score.</p>
        </div>
      </div>
    </main>
  )
}