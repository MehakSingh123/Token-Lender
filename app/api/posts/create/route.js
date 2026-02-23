import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function POST(req) {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const client = await clientPromise;
    const db = client.db();
    const body = await req.json();

    const post = {
        content: body.content,
        image: body.image,
        minTier: body.minTier,
        creatorEmail: session.user.email, // Link by email for security
        createdAt: new Date(),
    };

    await db.collection("posts").insertOne(post);

    return NextResponse.json({ message: "Post created successfully" });
}