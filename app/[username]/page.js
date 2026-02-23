import clientPromise from "@/lib/mongodb";
import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route.js";
import UrlCleaner from "@/components/UrlCleaner";
import FollowButton from "@/components/FollowButton";
import ProfileTabs from "@/components/ProfileTabs";

export default async function ProfilePage({ params, searchParams }) {
  const { username } = await params;
  const { success } = await searchParams;
  let isFollowing = false;
  const session = await getServerSession(authOptions);

  const client = await clientPromise;
  const db = client.db();

  const creator = await db.collection("users").findOne({
    username: username.toLowerCase(),
    isCreator: true,
  });

  if (!creator) return notFound();

  if (session) {
    const followCheck = await db.collection("follows").findOne({
      followerEmail: session.user.email,
      followingUsername: creator.username.toLowerCase(),
    });
    isFollowing = !!followCheck;
  }

  const posts = await db
    .collection("posts")
    .find({ creatorEmail: creator.email })
    .sort({ createdAt: -1 })
    .toArray();

  const isOwner = session?.user?.email === creator.email;

  const postIds = posts.map(p => p._id);
  const postIdsStrings = posts.map(p => p._id.toString());
  
  const allLikes = await db.collection("likes").find({ 
    postId: { $in: postIds } 
  }).toArray();

  const allComments = await db.collection("comments")
    .find({ postId: { $in: postIdsStrings } })
    .sort({ createdAt: -1 })
    .toArray();

  // --- CRITICAL: MANUALLY SANITIZE ALL DATA FOR CLIENT COMPONENT ---
  
  // 1. Sanitize Creator (especially the _id and any Dates in tiers)
  const serializedCreator = {
    ...creator,
    _id: creator._id.toString(),
    tiers: creator.tiers?.map(tier => ({
      ...tier,
      // If tiers have Mongo IDs or Dates, stringify them here
    }))
  };

  // 2. Sanitize Posts
  const sanitizedPosts = posts.map(post => ({
    ...post,
    _id: post._id.toString(),
    createdAt: post.createdAt instanceof Date ? post.createdAt.toISOString() : post.createdAt,
  }));

  // 3. Sanitize Likes (This is where your specific error was triggered)
  const sanitizedLikes = allLikes.map(like => ({
    ...like,
    _id: like._id.toString(),
    postId: like.postId.toString(), // Convert ObjectId to string
    createdAt: like.createdAt instanceof Date ? like.createdAt.toISOString() : like.createdAt,
  }));

  // 4. Sanitize Comments
  const sanitizedComments = allComments.map(comment => ({
    ...comment,
    _id: comment._id.toString(),
    postId: comment.postId.toString(),
    createdAt: comment.createdAt instanceof Date ? comment.createdAt.toISOString() : comment.createdAt, 
  }));

  let viewerTier = "none";
  if (session) {
    const subscriptionData = await db
      .collection("subscriptions")
      .find({
        supporterEmail: session.user.email,
        creatorUsername: creator.username,
        status: "active",
      })
      .sort({ updatedAt: -1 })
      .limit(1)
      .toArray();

    if (subscriptionData.length > 0) {
      viewerTier = subscriptionData[0].tierTitle.toLowerCase().trim();
    }
  }

  return (
    <div className="min-h-screen bg-[#000d1a] text-white overflow-x-hidden">
      {/* --- COVER BANNER --- */}
      <div className="h-64 md:h-80 w-full relative bg-gray-900">
        {creator.coverPic ? (
          <img src={creator.coverPic} alt="Banner" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-linear-to-r from-purple-900/50 to-blue-900/50" />
        )}
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-24">
        <UrlCleaner />

        {/* --- PROFILE HEADER --- */}
        <div className="relative -mt-16 mb-12 flex flex-col md:flex-row items-center md:items-end gap-6">
          <div className="w-32 h-32 rounded-full border-4 border-[#000d1a] overflow-hidden bg-gray-800 shadow-2xl shrink-0">
            <img src={creator.profilePic || "/default-avatar.png"} className="w-full h-full object-cover" alt="Profile" />
          </div>
          <div className="grow text-center md:text-left">
            <h1 className="text-4xl font-black tracking-tight">{creator.displayName || creator.name}</h1>
            <p className="text-purple-400 font-medium">@{creator.username}</p>
          </div>
          <div className="pb-2">
            {isOwner ? (
              <a href="/settings" className="bg-white/10 border border-white/20 px-6 py-3 rounded-full text-xs font-bold hover:bg-white hover:text-black transition-all">Edit Profile</a>
            ) : (
              <FollowButton creatorUsername={creator.username} initialFollowing={isFollowing} isLoggedIn={!!session} />
            )}
          </div>
        </div>

        {/* --- ABOUT SECTION --- */}
        <div className="mb-12 bg-white/5 border border-white/10 p-8 rounded-[2.5rem]">
          <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-4">About</h3>
          <p className="text-gray-300 leading-relaxed text-lg">{creator.bio || "No bio added yet."}</p>
        </div>

        {/* --- TOGGLEABLE CONTENT --- */}
        <ProfileTabs 
          creator={serializedCreator}
          posts={sanitizedPosts}
          allLikes={sanitizedLikes}
          sanitizedComments={sanitizedComments}
          isOwner={isOwner}
          session={session}
          viewerTier={viewerTier}
        />
      </div>
    </div>
  );
}