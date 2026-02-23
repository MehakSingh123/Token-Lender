import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export async function POST(req) {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { postId } = await req.json();
    const client = await clientPromise;
    const db = client.db();

    const likeData = {
        postId: new ObjectId(postId),
        userEmail: session.user.email,
    };

    // Check if already liked
    const existingLike = await db.collection("likes").findOne(likeData);

    if (existingLike) {
        // Unlike: Remove the document
        await db.collection("likes").deleteOne(likeData);
        return NextResponse.json({ liked: false });
    } else {
        // Like: Add the document
        await db.collection("likes").insertOne({ ...likeData, createdAt: new Date() });
        return NextResponse.json({ liked: true });
    }
}