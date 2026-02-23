import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import clientPromise from "@/lib/mongodb";

export async function POST(req) {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { postId, content } = await req.json();
    if (!content) return NextResponse.json({ error: "Empty comment" }, { status: 400 });

    const client = await clientPromise;
    const db = client.db();

    const newComment = {
        postId: postId, // Store as string or ObjectId
        content,
        userEmail: session.user.email,
        userName: session.user.name,
        userImage: session.user.image,
        createdAt: new Date(),
    };

    await db.collection("comments").insertOne(newComment);
    return NextResponse.json(newComment);
}