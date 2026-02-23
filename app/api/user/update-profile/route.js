import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function PUT(req) {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const body = await req.json();
        const client = await clientPromise;
        const db = client.db();

        // Update the user document with the new image URLs and text fields
        await db.collection("users").updateOne(
            { email: session.user.email },
            { 
                $set: { 
                    displayName: body.displayName,
                    bio: body.bio,
                    profilePic: body.profilePic, // Store the Cloudinary URL here
                    coverPic: body.coverPic,      // Store the Cloudinary URL here
                    tiers: body.tiers
                } 
            }
        );

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: "Update failed" }, { status: 500 });
    }
}