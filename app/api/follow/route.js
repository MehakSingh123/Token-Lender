import { getServerSession } from "next-auth/next"; // Must have /next
import { authOptions } from "../auth/[...nextauth]/route"; 
import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
export async function POST(req) {
    // 1. SECURITY CHECK: Who is clicking the button?
    // We get the session to make sure the user is logged in.
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  
    // 2. DATA CHECK: Who are they trying to follow?
    // We grab the 'username' of the creator from the button click.
    const { usernameToFollow } = await req.json();
    
    const client = await clientPromise;
    const db = client.db();
  
    // 3. THE "LINK" DATA:
    // We define exactly what a 'follow' looks like in the DB.
    // It's just a pair: (The Fan's Email) + (The Creator's Username).
    const query = {
      followerEmail: session.user.email, 
      followingUsername: usernameToFollow.toLowerCase(),
    };
  
    // 4. THE TOGGLE LOGIC (Follow vs Unfollow):
    // We look in the "follows" collection: "Does this pair already exist?"
    const existing = await db.collection("follows").findOne(query);
  
    if (existing) {
      // IF YES: They are already following, so they must want to UNFOLLOW.
      // We delete that pair from the database.
      await db.collection("follows").deleteOne(query);
      return NextResponse.json({ following: false });
    } else {
      // IF NO: They aren't following yet, so we ADD them.
      // We save that pair to the database.
      await db.collection("follows").insertOne({ ...query, createdAt: new Date() });
      return NextResponse.json({ following: true });
    }
  }