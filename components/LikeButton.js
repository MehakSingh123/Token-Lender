"use client";
import { useState } from "react";

export default function LikeButton({ postId, initialLiked, initialCount }) {
    const [liked, setLiked] = useState(initialLiked);
    const [count, setCount] = useState(initialCount);

    const toggleLike = async () => {
        // Optimistic Update: Change UI immediately
        setLiked(!liked);
        setCount(prev => liked ? prev - 1 : prev + 1);

        const res = await fetch("/api/posts/like", {
            method: "POST",
            body: JSON.stringify({ postId }),
            headers: { "Content-Type": "application/json" }
        });
        
        if (!res.ok) {
            // Revert if API fails
            setLiked(liked);
            setCount(count);
        }
    };

    return (
        <button 
            onClick={toggleLike}
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                liked ? "bg-red-500/10 text-red-500" : "bg-white/5 text-gray-500 hover:bg-white/10"
            }`}
        >
            <svg 
                className={`w-5 h-5 ${liked ? "fill-current" : "fill-none"}`} 
                stroke="currentColor" 
                viewBox="0 0 24 24"
            >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <span className="text-xs font-bold">{count}</span>
        </button>
    );
}