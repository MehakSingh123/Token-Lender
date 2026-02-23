import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET(req) {
    const { searchParams } = new URL(req.url);
    const username = searchParams.get("username")?.toLowerCase();

    if (!username) return NextResponse.json({ count: 0 });

    const client = await clientPromise;
    const db = client.db();

    // People following ME = records where I am the 'followingUsername'
    const count = await db.collection("follows").countDocuments({ 
        followingUsername: username 
    });

    return NextResponse.json({ count });
}