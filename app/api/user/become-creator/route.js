import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function POST(req) {
    const session = await getServerSession(authOptions);
    
    // 1. Security Check
    if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        // 2. Get data from frontend (including new image fields)
        const { username, bio, displayName, category, profilePic, coverPic } = await req.json();
        
        const client = await clientPromise;
        const db = client.db();

        // 3. Check if username is already taken by another user
        const existing = await db.collection("users").findOne({ 
            username: username.toLowerCase() 
        });
        
        if (existing && existing.email !== session.user.email) {
            return NextResponse.json({ error: "Username already taken" }, { status: 400 });
        }

        // 4. Update the user document in the "users" collection
        const result = await db.collection("users").updateOne(
            { email: session.user.email },
            { 
                $set: { 
                    isCreator: true, 
                    username: username.toLowerCase(), 
                    displayName: displayName,
                    category: category,
                    bio: bio,
                    // MongoDB now saves the URL strings provided by your upload tool
                    profilePic: profilePic || "", 
                    coverPic: coverPic || "",
                    updatedAt: new Date()
                } 
            }
        );

        if (result.modifiedCount === 0) {
            return NextResponse.json({ error: "Failed to update user" }, { status: 500 });
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}