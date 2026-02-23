import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const client = await clientPromise;
        const db = client.db();

        // 1. Fetch active subscriptions
        const subscriptions = await db.collection("subscriptions").find({
            supporterEmail: session.user.email,
            status: "active"
        }).toArray();

        // 2. Count following
        const followingCount = await db.collection("follows").countDocuments({
            followerEmail: session.user.email
        });

        // 3. Get unique creator usernames from subscriptions
        const creatorUsernames = subscriptions.map(sub => sub.creatorUsername);

        // 4. Fetch Creator User documents (to get Emails and Tiers)
        const creators = await db.collection("users").find({
            username: { $in: creatorUsernames }
        }).toArray();

        // 5. Calculate Total Monthly Spend
        let totalSpend = 0;
        subscriptions.forEach(sub => {
            const creator = creators.find(u => u.username === sub.creatorUsername);
            if (creator && creator.tiers) {
                const matchedTier = creator.tiers.find(t => t.title === sub.tierTitle);
                if (matchedTier) {
                    totalSpend += parseFloat(matchedTier.price || 0);
                }
            }
        });

        // 6. Fetch the Feed using creator emails
        const creatorEmails = creators.map(u => u.email);
        const rawPosts = await db.collection("posts")
            .find({ creatorEmail: { $in: creatorEmails } })
            .sort({ createdAt: -1 })
            .toArray();

        // 7. ENRICH FEED: Map the correct username to each post
        // This prevents the "mehaksingh123" vs "mehak" redirection error
        const enrichedFeed = rawPosts.map(post => {
            const creatorDoc = creators.find(u => u.email === post.creatorEmail);
            return {
                ...post,
                creatorUsername: creatorDoc ? creatorDoc.username : null ,
                creatorProfilePic: creatorDoc ? creatorDoc.profilePic: null
            };
        });

        return NextResponse.json({
            stats: {
                membershipCount: subscriptions.length,
                monthlySpend: totalSpend,
                followingCount: followingCount,
            },
            feed: enrichedFeed || []
        });

    } catch (error) {
        console.error("Dashboard API Error:", error);
        return NextResponse.json({ 
            error: "Internal Server Error", 
            stats: { membershipCount: 0, monthlySpend: 0, followingCount: 0 }, 
            feed: [] 
        }, { status: 500 });
    }
}