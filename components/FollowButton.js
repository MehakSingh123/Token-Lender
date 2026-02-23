"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function FollowButton({ creatorUsername, initialFollowing, isLoggedIn }) {
  const [following, setFollowing] = useState(initialFollowing);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleFollow = async () => {
    if (!isLoggedIn) return router.push("/login");
    
    setLoading(true);
    try {
      const res = await fetch("/api/follow", {
        method: "POST",
        body: JSON.stringify({ usernameToFollow: creatorUsername }),
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();
      setFollowing(data.following);
    } catch (error) {
      console.error("Follow action failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleFollow}
      disabled={loading}
      className={`px-8 py-3 rounded-full font-bold transition-all active:scale-95 ${
        following 
          ? "bg-white/10 border border-white/20 text-white hover:text-red-500" 
          : "bg-white text-black hover:bg-purple-600 hover:text-white"
      }`}
    >
      {loading ? "..." : following ? "Following" : "Follow"}
    </button>
  );
}