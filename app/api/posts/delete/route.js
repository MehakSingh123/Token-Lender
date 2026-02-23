import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export async function DELETE(req) {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { postId } = await req.json();
    const client = await clientPromise;
    const db = client.db();

    // Find the post to check ownership
    const post = await db.collection("posts").findOne({ _id: new ObjectId(postId) });

    if (!post) return NextResponse.json({ error: "Post not found" }, { status: 404 });

    // Ensure the person deleting is the creator
    if (post.creatorEmail !== session.user.email) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    await db.collection("posts").deleteOne({ _id: new ObjectId(postId) });

    return NextResponse.json({ success: true });
}