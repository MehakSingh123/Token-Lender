"use client";
import { useState } from "react";
import CreatePost from "./CreatePost";
import JoinButton from "./JoinButton";
import LikeButton from "./LikeButton";
import CommentSection from "./CommentSection";
import DeleteButton from "./DeleteButton";

export default function ProfileTabs({
  creator,
  posts,
  allLikes,
  sanitizedComments,
  isOwner,
  session,
  viewerTier,
}) {
  const [activeTab, setActiveTab] = useState("posts");
  const [selectedPost, setSelectedPost] = useState(null);

  const tabs = [
    { id: "posts", label: "Posts", count: posts?.length },
    { id: "tiers", label: "Memberships", count: creator.tiers?.length },
    ...(isOwner ? [{ id: "create", label: "Create" }] : []),
  ];

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* ---------- TABS ---------- */}
      <div className="sticky top-20 z-30 flex justify-center mb-12">
        <div className="inline-flex p-1 bg-[#0a0a0a]/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                activeTab === tab.id
                  ? "text-black"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {activeTab === tab.id && (
                <div className="absolute inset-0 bg-white rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.2)]" />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="min-h-125 px-4">
        {/* ================= POSTS GRID ================= */}
        {activeTab === "posts" && (
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 md:gap-3 pb-20 max-w-5xl mx-auto">
            {posts && posts.length > 0 ? (
              posts.map((post) => {
                const currentPostId = post._id;
                const isGated = post.minTier !== "public";
                const userTier =
                  viewerTier?.toLowerCase().replace(" membership", "").trim() ||
                  "none";
                const postTier =
                  post.minTier
                    ?.toLowerCase()
                    .replace(" membership", "")
                    .trim() || "public";

                const hasAccess =
                  isOwner ||
                  !isGated ||
                  (postTier === "gold" && userTier === "gold") ||
                  (postTier === "silver" &&
                    (userTier === "silver" || userTier === "gold"));

                const isVideo =
                  post.image && post.image.match(/\.(mp4|webm|ogg|mov|m4v)$/i);

                return (
                  <div
                    key={currentPostId}
                    onClick={() => setSelectedPost(post)}
                    className="relative aspect-square bg-white/5 border border-white/5 cursor-pointer group overflow-hidden rounded-lg"
                  >
                    {post.image ? (
                      isVideo ? (
                        <>
                          <video
                            src={post.image}
                            muted
                            playsInline
                            preload="metadata"
                            className={`w-full h-full object-cover transition-all duration-300 group-hover:scale-105 ${
                              !hasAccess ? "blur-xl opacity-40" : ""
                            }`}
                          />
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <span className="text-white text-xl">▶</span>
                          </div>
                        </>
                      ) : (
                        <img
                          src={post.image}
                          className={`w-full h-full object-cover transition-all duration-300 group-hover:scale-105 ${
                            !hasAccess ? "blur-xl opacity-40" : ""
                          }`}
                          alt="Post thumbnail"
                        />
                      )
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-3 text-center">
                        <p className="text-[10px] text-gray-500 line-clamp-3 italic">
                          {post.content}
                        </p>
                      </div>
                    )}

                    {!hasAccess && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <span className="text-xl">🔒</span>
                      </div>
                    )}

                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 text-white font-bold text-sm">
                      ❤️ 💬
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-span-full text-center py-40 opacity-20">
                <p className="text-sm font-black uppercase tracking-[0.3em]">
                  No posts yet
                </p>
              </div>
            )}
          </div>
        )}

        {/* ================= MODAL ================= */}
        {selectedPost && (
          <div
            className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
            onClick={() => setSelectedPost(null)}
          >
            <div
              className="bg-[#0a0a0a] border border-white/10 w-full max-w-5xl max-h-[90vh] rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Media */}
              <div className="w-full md:w-[60%] bg-black flex items-center justify-center border-r border-white/5">
                {selectedPost.image ? (
                  selectedPost.image.match(/\.(mp4|webm|ogg|mov|m4v)$/i) ? (
                    <video
                      src={selectedPost.image}
                      controls
                      className="max-h-[85vh] w-full object-contain"
                    />
                  ) : (
                    <img
                      src={selectedPost.image}
                      className="max-h-[85vh] w-full object-contain"
                      alt="Selected post"
                    />
                  )
                ) : (
                  <div className="p-10 text-center opacity-40 italic">
                    Text-only Post
                  </div>
                )}
              </div>

              {/* Right Panel */}
              <div className="w-full md:w-[40%] flex flex-col">
                <div className="p-5 border-b border-white/5 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    {/* Profile Image */}
                    {creator.image ? (
                      <img
                        src={creator.image}
                        alt={creator.username}
                        className="w-9 h-9 rounded-full object-cover border border-white/20"
                      />
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-linear-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-sm font-bold text-white">
                        {creator.username?.charAt(0).toUpperCase()}
                      </div>
                    )}

                    {/* Username */}
                    <span className="text-sm font-semibold whitespace-nowrap">
                      {creator.username}
                    </span>
                  </div>
                  <button
                    onClick={() => setSelectedPost(null)}
                    className="text-gray-500 hover:text-white"
                  >
                    ✕
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6">
                  <div className="text-white/90 text-sm leading-relaxed whitespace-pre-wrap wrap-break-words">
                    {selectedPost.content}
                  </div>

                  <div className=" ">
                    <CommentSection
                      postId={selectedPost._id}
                      initialComments={sanitizedComments?.filter(
                        (c) =>
                          c.postId.toString() === selectedPost._id.toString()
                      )}
                      user={session?.user}
                    />
                  </div>
                </div>

                <div className="p-5 border-t border-white/5 flex justify-between items-center">
                  <LikeButton
                    postId={selectedPost._id}
                    initialLiked={allLikes?.some(
                      (l) =>
                        l.postId.toString() === selectedPost._id.toString() &&
                        l.userEmail === session?.user?.email
                    )}
                    initialCount={
                      allLikes?.filter(
                        (l) =>
                          l.postId.toString() === selectedPost._id.toString()
                      ).length || 0
                    }
                    isLoggedIn={!!session}
                  />
                  {isOwner && <DeleteButton postId={selectedPost._id} />}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= TIERS ================= */}
{/* ================= TIERS ================= */}
{activeTab === "tiers" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto pb-20">
            {creator.tiers?.map((tier, idx) => {
              const userTierName =
                viewerTier?.toLowerCase().replace(" membership", "").trim() ||
                "none";
              const currentTierName = tier.title
                .toLowerCase()
                .replace(" membership", "")
                .trim();
              const isPurchased = userTierName === currentTierName;

              return (
                <div
                  key={idx}
                  className="group relative bg-white/3 border border-white/10 rounded-3xl p-6 transition-all duration-300 hover:bg-white/5 hover:border-white/20 flex flex-col justify-between"
                >
                  <div className="flex flex-col gap-5">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-1">
                          {tier.title}
                        </h3>
                        <div className="flex items-baseline gap-1">
                          <span className="text-3xl font-black text-white">${tier.price}</span>
                          <span className="text-[10px] text-gray-600 font-bold uppercase">/mo</span>
                        </div>
                      </div>
                      
                      {isPurchased && (
                        <div className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20">
                          <span className="text-[9px] font-black text-purple-400 uppercase tracking-widest">
                            Active
                          </span>
                        </div>
                      )}
                    </div>

                    {/* --- FIXED: RENDERING THE DESCRIPTION FIELD --- */}
                    {tier.description && (
                      <div className="space-y-2 py-1">
                        {tier.description.split('\n').map((line, lIdx) => (
                          line.trim() && (
                            <div key={lIdx} className="flex items-start gap-2 text-[11px] text-gray-400 font-medium leading-relaxed">
                              <span className="text-purple-500 mt-0.5">✓</span>
                              <span>{line.trim()}</span>
                            </div>
                          )
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-6">
                    <JoinButton
                      tier={tier}
                      creatorUsername={creator.username}
                      supporterId={session?.user?.id}
                      isPurchased={isPurchased}
                      viewerTier={viewerTier}
                      isOwner={isOwner}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
        {/* ================= CREATE ================= */}
        {activeTab === "create" && isOwner && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white/3 border border-white/10 p-10 rounded-[3rem]">
              <CreatePost user={creator} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
