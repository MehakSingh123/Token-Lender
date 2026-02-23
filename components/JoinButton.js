"use client";
import { useState } from "react";

export default function JoinButton({ tier, creatorUsername, supporterId,isPurchased,viewerTier,isOwner }) {
    const [loading, setLoading] = useState(false);
    const currentTierName = tier.title.toLowerCase().trim();
    const activeUserTier = viewerTier?.toLowerCase().trim();
    const isExactMatch = activeUserTier === currentTierName;

    const handleJoin = async () => {
        if (isOwner) return;
        if (!supporterId) return alert("Please sign in to join a tier!");
        setLoading(true);
        
        try {
            const res = await fetch("/api/checkout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ tier, creatorUsername, supporterId }),
            });
            
            const data = await res.json();
            if (data.url) {
                window.location.href = data.url; // Redirect to Stripe
            }
        } catch (err) {
            console.error("Payment failed", err);
        } finally {
            setLoading(false);
        }
    };
    if (isOwner) {
        return (
            <button 
                disabled 
                className="w-full bg-white/5 text-gray-500 border border-white/10 font-bold px-8 py-3 rounded-xl cursor-not-allowed text-xs uppercase tracking-widest opacity-60"
            >
                Created
            </button>
        );
    }
    if (isPurchased) {
        return (
          <button 
            disabled 
            className="w-full bg-green-500/10 text-green-400 border border-green-500/30 font-bold px-8 py-3 rounded-full cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isExactMatch ? (
                <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                    Purchased
                </>
            ) : (
                <span className="text-[11px] uppercase tracking-wider">Included in {viewerTier}</span>
            )}
          </button>
        );
      }

    return (
        <button 
            onClick={handleJoin}
            disabled={loading}
            className="w-full py-3 bg-white text-black rounded-xl text-sm font-bold hover:bg-purple-500 hover:text-white transition-colors disabled:opacity-50"
        >
            {loading ? "Processing..." : "Join Now"}
        </button>
    );
}