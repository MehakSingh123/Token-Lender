"use client";
import { useEffect } from "react";

export default function UrlCleaner() {
  useEffect(() => {
    // This removes ?success=true from the URL without reloading the page
    if (window.location.search.includes("success=true")) {
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, []);

  return null; // This component is invisible
}