"use client";
import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import SearchBar from './SearchBar';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); // Mobile menu
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false); // User dropdown
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const menuRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },

  ];
  if (session) {
    navLinks.push({ name: 'Dashboard', path: '/dashboard' });
  }

  return (
    <nav className="sticky top-0 z-50 w-full bg-[#000d1a]/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-2 group shrink-0">
            <div className="w-9 h-9 bg-linear-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:rotate-6 transition-transform">
              <span className="text-white font-black text-xl">T</span>
            </div>
            <span className="font-bold text-xl tracking-tight text-white hidden sm:block">
              Token<span className="text-purple-400">Lender</span>
            </span>
          </Link>

          {/* Desktop Search Bar */}
          <div className="hidden md:flex flex-1 justify-center max-w-md px-4">
            <SearchBar />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10">
            <ul className="flex gap-10 text-sm font-medium">
              {navLinks.map((link) => {
                const isActive = pathname === link.path;
                return (
                  <li key={link.name}>
                    <Link 
                      href={link.path} 
                      className={`relative py-1 transition-all duration-300 ${
                        isActive ? 'text-purple-400' : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      {link.name}
                      <span className={`absolute bottom-0 left-0 h-0.5 bg-purple-400 transition-all duration-300 ${
                        isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                      }`}></span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center justify-end">
              {status !== "loading" && (
                session ? (
                  <div className="relative" ref={menuRef}>
                    <img 
                      onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                      className="w-10 h-10 rounded-full cursor-pointer border-2 border-purple-500/30 hover:border-purple-500 transition-all" 
                      src={session.user?.image || "https://ui-avatars.com/api/?name=" + session.user?.name} 
                      alt="User profile" 
                    />

                    {isUserMenuOpen && (
                      <div className="absolute right-0 mt-3 z-50 bg-[#0a1929] border border-white/10 rounded-2xl shadow-2xl w-56 py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                        <div className="px-4 py-3 border-b border-white/5">
                          <div className="text-sm font-bold text-white">{session.user?.name}</div>
                          <div className="text-xs text-gray-400 truncate">{session.user?.email}</div>
                        </div>
        
                          
                          
                          <div className=" pt-2 ">
                            <button 
                              onClick={() => signOut({ callbackUrl: '/' })}
                              className="block w-full text-left px-4 py-2 text-red-400 hover:bg-red-500/10  transition-colors cursor-pointer"
                            >
                              Sign out
                            </button>
                          </div>
               
                      </div>
                    )}
                  </div>
                ) : (
                  <Link href="/login">
                    <button className={`cursor-pointer px-7 py-2 rounded-full border transition-all active:scale-95 text-sm font-semibold ${
                      pathname === '/login' 
                      ? 'bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.3)]' 
                      : 'border-white/10 bg-white/5 text-white hover:bg-white hover:text-black'
                    }`}>
                      Login
                    </button>
                  </Link>
                )
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-gray-400 hover:bg-white/5 transition-colors focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Logic */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-125 opacity-100 border-b border-white/10' : 'max-h-0 opacity-0'}`}>
        <div className="px-4 pt-2 pb-6 bg-[#000d1a] space-y-4">
          
          {/* Mobile Search Bar Area */}
          <div className="pt-2">
            <SearchBar />
          </div>

          <div className="space-y-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link 
                  key={link.name}
                  href={link.path} 
                  onClick={() => setIsOpen(false)} 
                  className={`block px-3 py-4 text-base font-medium rounded-lg transition-colors ${
                    isActive ? 'text-purple-400 bg-purple-400/5' : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className=" border-t border-white/5">
            {session ? (
              <div className="space-y-3">
                 <div className="flex items-center gap-3 px-3 py-2 mb-2">
                    <img className="w-8 h-8 rounded-full border border-purple-500/30" src={session.user?.image} alt="" />
                    <span className="text-white text-sm font-bold">{session.user?.name}</span>
                 </div>
                 <button 
                  onClick={() => { signOut({callbackUrl:'/'}); setIsOpen(false); }}
                  className="block w-full text-center py-3 font-bold rounded-xl bg-red-500 text-white shadow-lg shadow-red-500/20 active:scale-95 transition-transform"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link 
                href="/login" 
                onClick={() => setIsOpen(false)} 
                className="block w-full text-center py-3 font-bold rounded-xl bg-white text-black active:scale-95 transition-transform"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;