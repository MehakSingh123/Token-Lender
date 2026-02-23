import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("q");

  if (!query || query.length < 2) {
    return NextResponse.json([]);
  }

  try {
    const client = await clientPromise;
    const db = client.db();

    // Finds creators whose username starts with the query
    const creators = await db.collection("users")
      .find({
        isCreator: true,
        username: { $regex: `^${query}`, $options: "i" }
      })
      .limit(5)
      .project({ username: 1, displayName: 1, profilePic: 1 })
      .toArray();

    return NextResponse.json(creators);
  } catch (error) {
    return NextResponse.json({ error: "Search failed" }, { status: 500 });
  }
}