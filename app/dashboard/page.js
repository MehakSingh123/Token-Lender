"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import Link from "next/link";

const Dashboard = () => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("feed");

  const [dbData, setDbData] = useState({
    stats: { membershipCount: 0, monthlySpend: 0, followingCount: 0 },
    feed: [],
  });
  
  const [followerCount, setFollowerCount] = useState(0);
  const [isDataLoading, setIsDataLoading] = useState(true);

  // --- NEW: COUNTER LOGIC ---
  const [viewedIds, setViewedIds] = useState(new Set());
  const [displayUpdateCount, setDisplayUpdateCount] = useState(0);

  const isCreator = session?.user?.isCreator;

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated") {
      const loadData = async () => {
        try {
          const res = await fetch("/api/dashboard");
          const data = await res.json();
          setDbData(data);
          
          // Set initial count to feed size
          setDisplayUpdateCount(data.feed.length);

          if (session?.user?.username) {
            const followRes = await fetch(`/api/followers/count?username=${session.user.username}`);
            const followData = await followRes.json();
            setFollowerCount(followData.count);
          }
        } catch (err) {
          console.error("Dashboard fetch error:", err);
        } finally {
          setIsDataLoading(false);
        }
      };
      loadData();
    }
  }, [status, router, session?.user?.username]);

  // Function to handle clicking a post and decreasing count
  const handlePostClick = (postId) => {
    setViewedIds((prev) => {
      const newSet = new Set(prev);
      newSet.add(postId);
      return newSet;
    });
  };

  // Keep display count in sync with unique clicks
  useEffect(() => {
    const total = dbData.feed.length;
    const seen = viewedIds.size;
    setDisplayUpdateCount(Math.max(0, total - seen));
  }, [viewedIds, dbData.feed]);

  if (status === "loading" || isDataLoading) {
    return (
      <div className="min-h-screen bg-[#000d1a] flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]"></div>
        <div className="w-16 h-16 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#000d1a] text-white font-sans">
      <main className="p-6 md:p-12 lg:p-16 max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-16">
          <div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-3">
              Hi, {session?.user?.name?.split(" ")[0] || "Explorer"}!
            </h1>
            <p className="text-gray-500 font-medium text-lg">
              Welcome back to your central hub.
            </p>
          </div>

          <div className="flex gap-4">
            {isCreator ? (
              <button
                onClick={() => router.push(`/${session.user.username}`)}
                className="bg-white text-black hover:bg-gray-200 font-black px-10 py-4 rounded-2xl transition-all shadow-xl shadow-white/5 text-sm uppercase tracking-widest cursor-pointer"
              >
                My Studio
              </button>
            ) : (
              <button
                onClick={() => router.push("/become-creator")}
                className="bg-linear-to-r from-purple-500 to-blue-600 hover:scale-105 text-white font-black px-10 py-4 rounded-2xl transition-all shadow-2xl shadow-purple-500/20 text-sm uppercase tracking-widest"
              >
                Start Creating
              </button>
            )}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <StatCard title="Active Tiers" value={dbData.stats.membershipCount} sub="Memberships" icon="💎" />
          <StatCard title="Followers" value={followerCount} sub="People Following You" icon="🌟" />
          <StatCard title="Following" value={dbData.stats.followingCount} sub="Creators Following" icon="🧍‍♂️" />
          <StatCard title="Monthly Spend" value={`$${(dbData.stats.monthlySpend || 0).toFixed(2)}`} sub="Total Support" icon="⚡" />
        </div>

        {/* --- FEED SECTION --- */}
        <div className="w-full">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-xs font-black text-gray-500 uppercase tracking-[0.3em]">
              Your Exclusive Feed
            </h2>
            <div className="h-px bg-white/5 grow mx-8 hidden md:block"></div>
            
            {/* --- DECREMENTING BADGE --- */}

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {dbData.feed.length > 0 ? (
              dbData.feed.map((post) => {
                const creatorPath = `/${post.creatorUsername}`;

                // --- NEW FEED LOGIC: Checks if post is < 24 hours old ---
                const isNew = (new Date() - new Date(post.createdAt)) < 24 * 60 * 60 * 1000;

                return (
                  <div key={post._id} className="group flex flex-col h-full relative">
                    <div className="bg-white/3 border border-white/5 rounded-[2.5rem] p-6 lg:p-8 flex flex-col h-full hover:bg-white/5 hover:border-white/10 transition-all duration-500">
                      
                      <div className="flex justify-between items-start mb-6">
                        <Link
                          href={creatorPath}
                          onClick={() => handlePostClick(post._id)}
                          className="flex items-center gap-4 cursor-pointer"
                        >
<div className="w-12 h-12 rounded-2xl border border-white/10 overflow-hidden shrink-0 bg-gray-900">
  {post.creatorProfilePic ? (
    <img 
      src={post.creatorProfilePic} 
      alt={post.creatorUsername} 
      className="w-full h-full object-cover"
    />
  ) : (
    <div className="w-full h-full flex items-center justify-center text-purple-400 font-black text-lg">
      {(post.creatorUsername?.[0] || "?").toUpperCase()}
    </div>
  )}
</div>
                          <div className="min-w-0">
                            <h4 className="font-bold text-white text-base tracking-tight group-hover:text-purple-400 transition-colors truncate">
                              {post.creatorUsername ? `${post.creatorUsername}` : post.creatorEmail?.split("@")[0]}
                            </h4>
                            <span className="text-[9px] bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded-md font-black uppercase tracking-widest border border-purple-500/20">
                              {post.minTier}
                            </span>
                          </div>
                        </Link>

                        {/* --- NEW FEED LABEL --- */}
                        {isNew && (
                          <span className="text-[8px] font-black bg-blue-600/20 text-blue-400 px-2 py-1 rounded-lg border border-blue-500/20 uppercase tracking-widest">
                            New Feed
                          </span>
                        )}
                      </div>

                      <div className="grow flex flex-col">
                        <p className="text-gray-300 leading-relaxed text-sm font-medium line-clamp-3">
                          {post.content}
                        </p>
                        <Link
                          href={creatorPath}
                          onClick={() => handlePostClick(post._id)}
                          className="text-purple-400 text-xs font-bold mt-2 mb-6 hover:text-white transition-colors"
                        >
                          Read More →
                        </Link>
                      </div>

                      {post.image && (
                        <Link href={creatorPath} onClick={() => handlePostClick(post._id)}>
                          <div className="rounded-3xl overflow-hidden border border-white/5 shadow-2xl mb-4 h-48 cursor-pointer relative bg-black/20 group">
                            {post.image.match(/\.(mp4|webm|ogg|mov|m4v)$/i) ? (
                              <div className="relative h-full w-full">
                                <video src={post.image} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                  <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                                  </div>
                                </div>
                              </div>
                            ) : (
                              <img src={post.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="post content" />
                            )}
                          </div>
                        </Link>
                      )}

                      <div className="pt-4 border-t border-white/5 flex justify-between items-center mt-auto">
                        <span className="text-[9px] text-gray-600 font-bold uppercase tracking-widest">
                          {new Date(post.createdAt || Date.now()).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-span-full">
                <EmptyState onClick={() => router.push("/explore")} />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

const StatCard = ({ title, value, sub, icon }) => (
  <div className="bg-white/3 border border-white/5 p-8 rounded-[2.5rem] hover:bg-white/6 hover:-translate-y-1 transition-all duration-300 group">
    <div className="flex justify-between items-start mb-6">
      <span className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">{title}</span>
      <span className="text-xl grayscale group-hover:grayscale-0 transition-all">{icon}</span>
    </div>
    <h3 className="text-4xl font-black mb-2 tracking-tighter group-hover:text-purple-400 transition-colors">{value}</h3>
    <p className="text-gray-600 text-xs font-bold uppercase tracking-widest">{sub}</p>
  </div>
);

const EmptyState = ({ onClick }) => (
  <div className="bg-white/2 border border-dashed border-white/10 rounded-[3rem] p-16 flex flex-col items-center justify-center text-center w-full">
    <h2 className="text-2xl font-bold text-gray-300 mb-3">No content found</h2>
    <p className="text-gray-500 mb-8 max-w-xs leading-relaxed font-medium">Follow creators to fill your feed.</p>
    <button onClick={onClick} className="text-purple-400 font-black text-sm uppercase tracking-[0.2em] flex items-center gap-3">
      Explore <span>→</span>
    </button>
  </div>
);

export default Dashboard;