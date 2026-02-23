"use client";
import { useState } from "react";

export default function CommentSection({ postId, initialComments, user }) {
    const [comments, setComments] = useState(initialComments);
    const [text, setText] = useState("");
    const [loading, setLoading] = useState(false);
    const [showAll, setShowAll] = useState(false); // Toggle state

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!text.trim() || loading) return;

        setLoading(true);
        const res = await fetch("/api/comments/create", {
            method: "POST",
            body: JSON.stringify({ postId, content: text }),
            headers: { "Content-Type": "application/json" }
        });

        if (res.ok) {
            const newComment = await res.json();
            setComments([newComment, ...comments]);
            setText("");
            setShowAll(true); // Auto-show comments when user posts one
        }
        setLoading(false);
    };

    return (
        <div className="mt-4 pt-4 border-t border-white/5">
            {/* View/Hide Toggle Button */}
            <button 
                onClick={() => setShowAll(!showAll)}
                className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 hover:text-purple-400 transition-colors mb-4"
            >
                {showAll ? "↑ Hide Comments" : `↓ View all ${comments.length} comments`}
            </button>

            {showAll && (
                <div className="space-y-6 animate-in fade-in slide-in-from-top-2 duration-300">
                    {/* List of Comments */}
                    <div className="space-y-4 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
                        {comments.length === 0 && (
                            <p className="text-xs text-gray-600 italic">No comments yet. Be the first!</p>
                        )}
                        {comments.map((c, i) => (
                            <div key={i} className="flex gap-3 group">
                                <img src={c.userImage || "/default-avatar.png"} className="w-8 h-8 rounded-xl shrink-0 object-cover" alt={c.userName} />
                                <div className="bg-white/5 rounded-2xl px-4 py-2 flex flex-col grow">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-[10px] font-black text-purple-400 uppercase tracking-widest">{c.userName}</span>
                                        <span className="text-[8px] text-gray-600">{new Date(c.createdAt).toLocaleDateString()}</span>
                                    </div>
                                    <p className="text-sm text-gray-300 leading-tight">{c.content}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Input Field */}
                    {user ? (
                        <form onSubmit={handleSubmit} className="flex gap-3 pt-2">
                            <img src={user.image} className="w-8 h-8 rounded-xl border border-white/10" alt="me" />
                            <div className="grow relative">
                                <input 
                                    value={text}
                                    onChange={(e) => setText(e.target.value)}
                                    placeholder="Add a comment..."
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:border-purple-500/30 transition-all text-white"
                                />
                                <button 
                                    disabled={!text.trim()}
                                    className="absolute right-3 top-2 text-xs font-bold text-purple-400 hover:text-white disabled:opacity-30"
                                >
                                    {loading ? "..." : "Post"}
                                </button>
                            </div>
                        </form>
                    ) : (
                        <p className="text-[10px] text-gray-600 text-center uppercase font-bold">Log in to join the conversation</p>
                    )}
                </div>
            )}
        </div>
    );
}