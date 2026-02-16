import { NextResponse } from "next/server"
import prisma from "@/lib/db"

const tweetTemplates = [
  "$MOCK to the moon! 🚀 This is the next 100x gem",
  "Just aped into $MOCK, community is growing fast!",
  "Don't sleep on $MOCK, chart looking bullish AF",
  "$MOCK is the play right now, devs are based",
  "Loading up more $MOCK bags, this is going parabolic",
  "If you're not in $MOCK yet, NGMI",
  "$MOCK community is different. Real builders here.",
  "Told you about $MOCK at 100k mcap. Now at 1M. You're welcome.",
  "$MOCK consolidating nicely. Next leg up incoming",
  "Dev just dropped alpha in $MOCK telegram. Bullish!",
]

export async function POST() {
  try {
    // Only allow in development
    if (process.env.USE_MOCK_TWITTER_DATA !== "true") {
      return NextResponse.json({ error: "Only available in development" }, { status: 403 })
    }

    // Get campaign and users
    const campaign = await prisma.campaign.findFirst({
      where: { status: "ACTIVE" },
      include: { campaignUsers: { include: { user: true } } }
    })

    if (!campaign || campaign.campaignUsers.length === 0) {
      return NextResponse.json({ error: "Create users first" }, { status: 400 })
    }

    const posts = []
    const count = parseInt(process.env.MOCK_TWEET_COUNT || "50")

    for (let i = 0; i < count; i++) {
      const user = campaign.campaignUsers[Math.floor(Math.random() * campaign.campaignUsers.length)].user
      const template = tweetTemplates[Math.floor(Math.random() * tweetTemplates.length)]
      
      // Generate realistic metrics
      const views = Math.floor(Math.random() * 50000) + 100
      const likes = Math.floor(views * (Math.random() * 0.05 + 0.01)) // 1-5% engagement
      const retweets = Math.floor(likes * (Math.random() * 0.3 + 0.1))
      const replies = Math.floor(likes * (Math.random() * 0.2 + 0.05))
      
      const post = await prisma.post.create({
        data: {
          userId: user.id,
          xPostId: `mock_tweet_${Math.random().toString(36).substring(7)}`,
          campaignId: campaign.id,
          content: template,
          hasMedia: Math.random() > 0.7,
          mediaType: Math.random() > 0.5 ? "IMAGE" : "GIF",
          metrics: {
            views,
            likes,
            retweets,
            replies,
            quotes: Math.floor(retweets * 0.3),
            bookmarks: Math.floor(likes * 0.2),
          },
          impressions: views, // Legacy field
          likes,
          retweets,
          replies,
          quotes: Math.floor(retweets * 0.3),
          bookmarks: Math.floor(likes * 0.2),
          kolInteractions: Math.random() > 0.8 ? Math.floor(Math.random() * 5) : 0,
          postedAt: new Date(Date.now() - Math.random() * 48 * 60 * 60 * 1000), // Last 48 hours
        }
      })
      
      posts.push(post)
    }

    // Create some scores
    const uniqueUsers = [...new Set(posts.map(p => p.userId))]
    for (const userId of uniqueUsers) {
      const userPosts = posts.filter(p => p.userId === userId)
      const totalScore = userPosts.reduce((acc, post) => {
        const metrics = post.metrics as any
        return acc + (metrics.views * 0.001 + metrics.likes * 10 + metrics.retweets * 15)
      }, 0)
      
      await prisma.score.create({
        data: {
          userId,
          campaignId: campaign.id,
          rawScore: totalScore,
          scoreBreakdown: {
            posts: userPosts.length,
            avgEngagement: totalScore / userPosts.length,
          },
          periodStart: new Date(Date.now() - 24 * 60 * 60 * 1000),
          periodEnd: new Date(),
        }
      })
    }

    return NextResponse.json({
      message: `Generated ${posts.length} mock tweets`,
      posts: posts.slice(0, 5), // Return first 5 as sample
      campaign: campaign.id,
      uniqueUsers: uniqueUsers.length,
    })
  } catch (error) {
    console.error("Error generating mock tweets:", error)
    return NextResponse.json({ error: "Failed to generate tweets" }, { status: 500 })
  }
}