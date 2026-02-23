"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const dropdownRef = useRef(null);

  // Fetch recommendations as the user types
  useEffect(() => {
    const fetchResults = async () => {
      if (query.length > 1) {
        const res = await fetch(`/api/search?q=${query}`);
        const data = await res.json();
        setResults(data);
        setIsOpen(true);
      } else {
        setResults([]);
        setIsOpen(false);
      }
    };

    const timer = setTimeout(fetchResults, 300); // Debounce to save API calls
    return () => clearTimeout(timer);
  }, [query]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, []);

  return (
    <div className="relative w-full max-w-sm" ref={dropdownRef}>
      <div className="relative group">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          placeholder="Search creators..."
          value={query}
          onFocus={() => query.length > 1 && setIsOpen(true)}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-white/3 border border-white/10 rounded-2xl py-2.5 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-purple-500/50 focus:bg-white/6 transition-all"
        />
      </div>

      {/* RECOMMENDATIONS DROPDOWN */}
      {isOpen && results.length > 0 && (
        <div className="absolute top-full mt-2 w-full bg-[#0a1929] border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="p-2">
            {results.map((user) => (
              <Link
                key={user.username}
                href={`/${user.username}`}
                onClick={() => {
                  setIsOpen(false);
                  setQuery("");
                }}
                className="flex items-center gap-3 p-3 hover:bg-white/5 rounded-xl transition-colors group"
              >
                <img 
                  src={user.profilePic || "/default-avatar.png"} 
                  className="w-8 h-8 rounded-full border border-white/10" 
                  alt={user.username} 
                />
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-white group-hover:text-purple-400 transition-colors">
                    {user.displayName || user.username}
                  </span>
                  <span className="text-[10px] text-gray-500 font-medium tracking-wide">
                    @{user.username}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}