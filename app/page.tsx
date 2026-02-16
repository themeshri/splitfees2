"use client"

import { useQuery, useMutation } from "@tanstack/react-query"
import { useEffect, useState } from "react"
import { formatSol, formatNumber, truncateAddress } from "@/lib/utils"

export default function HomePage() {
  const [walletAddress, setWalletAddress] = useState("")
  const [showWalletInput, setShowWalletInput] = useState(false)
  
  // Get current session
  const { data: sessionData, refetch: refetchSession } = useQuery({
    queryKey: ["session"],
    queryFn: async () => {
      const res = await fetch("/api/auth/session")
      return res.json()
    },
  })
  
  const user = sessionData?.user
  
  // Sign in mutation
  const signInMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/auth/mock-signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({})
      })
      return res.json()
    },
    onSuccess: () => {
      refetchSession()
    }
  })
  
  // Sign out mutation
  const signOutMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/auth/session", { method: "DELETE" })
      return res.json()
    },
    onSuccess: () => {
      refetchSession()
    }
  })
  
  const { data: campaigns, isLoading } = useQuery({
    queryKey: ["campaigns"],
    queryFn: async () => {
      const res = await fetch("/api/campaigns")
      if (!res.ok) throw new Error("Failed to fetch")
      return res.json()
    },
    enabled: !!user,
  })

  // Auto-generate mock data on first load
  useEffect(() => {
    if (user && campaigns?.length === 0) {
      fetch("/api/mock/generate-users", { method: "POST" })
        .then(() => fetch("/api/mock/generate-tweets", { method: "POST" }))
        .then(() => window.location.reload())
    }
  }, [user, campaigns])

  if (!user) {
    return (
      <main className="min-h-screen px-8 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="mb-24">
            <h1 className="text-display font-extrabold text-text-primary mb-6">
              BagWork Killer
            </h1>
            <p className="text-subtitle text-text-secondary max-w-2xl">
              Pump.fun creators redirect fees. Bagworkers earn SOL.
            </p>
            <p className="text-body text-text-tertiary mt-2">
              Zero upfront cost. Volume-based rewards. Instant payouts.
            </p>
          </div>
          
          <div className="flex gap-3">
            <button 
              onClick={() => signInMutation.mutate()}
              disabled={signInMutation.isPending}
              className="btn-primary"
            >
              {signInMutation.isPending ? "Connecting..." : "Connect X Account"}
            </button>
            <button className="btn-secondary">
              Launch Campaign
            </button>
          </div>
          
          {/* Live stats grid */}
          <div className="mt-24 grid grid-cols-4 gap-8">
            <div>
              <div className="text-title font-mono text-text-primary">$1.2M</div>
              <div className="text-tiny uppercase tracking-wider text-text-tertiary mt-1">Total Volume</div>
            </div>
            <div>
              <div className="text-title font-mono text-color-profit">12,384</div>
              <div className="text-tiny uppercase tracking-wider text-text-tertiary mt-1">Active Bagworkers</div>
            </div>
            <div>
              <div className="text-title font-mono text-text-primary">847</div>
              <div className="text-tiny uppercase tracking-wider text-text-tertiary mt-1">Live Campaigns</div>
            </div>
            <div>
              <div className="text-title font-mono text-color-profit">0.023</div>
              <div className="text-tiny uppercase tracking-wider text-text-tertiary mt-1">Avg SOL/Hour</div>
            </div>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      {/* Minimal header */}
      <header className="border-b border-border h-14 flex items-center px-6">
        <div className="flex items-center gap-6 flex-1">
          <h1 className="text-subtitle font-bold">BagWork</h1>
          
          {/* Fee ticker */}
          <div className="flex-1 overflow-hidden h-full flex items-center">
            <div className="ticker-scroll flex gap-8 text-small font-mono text-text-secondary">
              <span className="text-color-profit">$MOCK +0.023</span>
              <span className="text-color-profit">$PEPE +0.015</span>
              <span className="text-color-loss">$WOJAK -0.002</span>
              <span className="text-color-profit">$BONK +0.008</span>
              <span className="text-color-neutral">$DOGE 0.000</span>
              <span className="text-color-profit">$MOCK +0.023</span>
              <span className="text-color-profit">$PEPE +0.015</span>
              <span className="text-color-loss">$WOJAK -0.002</span>
              <span className="text-color-profit">$BONK +0.008</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-small text-text-primary">@{user?.handle}</div>
            <div className="text-tiny text-text-tertiary">{formatNumber(user?.followers || 0)} followers</div>
          </div>
          {user?.wallet ? (
            <div className="text-tiny font-mono text-color-profit">
              {truncateAddress(user.wallet)}
            </div>
          ) : (
            <button 
              onClick={() => setShowWalletInput(true)}
              className="text-tiny text-accent-primary hover:text-accent-primary/80"
            >
              Add wallet
            </button>
          )}
          <button 
            onClick={() => signOutMutation.mutate()}
            className="text-small text-text-secondary hover:text-text-primary"
          >
            Sign Out
          </button>
        </div>
      </header>

      {/* Wallet Input Modal */}
      {showWalletInput && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="bg-bg-secondary border border-border p-6 max-w-md w-full">
            <h2 className="text-subtitle mb-4">Add Solana Wallet</h2>
            <p className="text-small text-text-secondary mb-4">
              Required for receiving SOL payouts. Verify address carefully.
            </p>
            <input
              type="text"
              placeholder="Solana wallet address"
              value={walletAddress}
              onChange={(e) => setWalletAddress(e.target.value)}
              className="w-full p-3 bg-bg-primary border border-border text-small font-mono focus:border-accent-primary/50"
            />
            <div className="flex gap-2 mt-4">
              <button
                onClick={async () => {
                  const res = await fetch("/api/me/wallet", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ wallet: walletAddress })
                  })
                  if (res.ok) {
                    setShowWalletInput(false)
                    window.location.reload()
                  } else {
                    alert("Invalid wallet address")
                  }
                }}
                className="btn-primary flex-1"
              >
                Save Wallet
              </button>
              <button
                onClick={() => setShowWalletInput(false)}
                className="btn-ghost flex-1"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Campaign data table */}
      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-title">Active Campaigns</h2>
          <div className="flex gap-2 text-tiny uppercase tracking-wider">
            <button className="text-text-secondary hover:text-text-primary">Sort: Pool Size</button>
            <span className="text-text-tertiary">|</span>
            <button className="text-text-secondary hover:text-text-primary">Filter: All</button>
          </div>
        </div>
        
        {isLoading && (
          <div className="text-text-secondary text-small">Loading campaigns...</div>
        )}
        
        {campaigns && campaigns.length > 0 ? (
          <div className="border border-border">
            <table className="w-full">
              <thead>
                <tr className="bg-bg-secondary/50 text-tiny uppercase tracking-wider text-text-secondary">
                  <th className="text-left px-4 py-3">Token</th>
                  <th className="text-right px-4 py-3">Pool</th>
                  <th className="text-right px-4 py-3">Bagworkers</th>
                  <th className="text-right px-4 py-3">Next Payout</th>
                  <th className="text-right px-4 py-3">Est. Share</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {campaigns.map((campaign: any) => (
                  <tr key={campaign.id} className="data-row">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-bg-surface flex items-center justify-center text-tiny font-bold">
                          {campaign.project.ticker[0]}
                        </div>
                        <div>
                          <div className="text-small font-medium">{campaign.project.name}</div>
                          <div className="text-tiny text-text-secondary">${campaign.project.ticker}</div>
                        </div>
                      </div>
                    </td>
                    <td className="numeric px-4 py-3">
                      <span className="text-color-profit font-medium">{formatSol(campaign.currentPool || 0)}</span>
                    </td>
                    <td className="numeric px-4 py-3">
                      {campaign._count?.campaignUsers || 0}
                    </td>
                    <td className="numeric px-4 py-3 text-tiny text-text-secondary">
                      ~1h
                    </td>
                    <td className="numeric px-4 py-3">
                      <span className="text-small">{formatSol((campaign.currentPool || 0) / Math.max(campaign._count?.campaignUsers || 1, 1))}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2 justify-end">
                        <button className="text-tiny text-accent-primary hover:text-accent-primary/80">
                          Join
                        </button>
                        <a 
                          href={`/campaigns/${campaign.id}/leaderboard`}
                          className="text-tiny text-text-secondary hover:text-text-primary"
                        >
                          Leaderboard
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="border border-border p-12 text-center">
            <p className="text-text-secondary mb-4">No campaigns yet. Generating mock data...</p>
            <button 
              onClick={() => {
                fetch("/api/mock/generate-users", { method: "POST" })
                  .then(() => fetch("/api/mock/generate-tweets", { method: "POST" }))
                  .then(() => window.location.reload())
              }}
              className="btn-primary"
            >
              Generate Mock Data
            </button>
          </div>
        )}
      </div>
    </main>
  )
}