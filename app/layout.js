import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SessionWrapper } from "@/components/SessionWrapper";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Token Lender",
  description: "Support for projects by lending Tokens",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* 1. Apply background to the body ONLY */}
      {/* 2. Use flexbox to push the footer to the bottom */}
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]`}
      >
        <SessionWrapper>
        <Navbar />
        
        {/* 3. This div grows to fill space, but doesn't have its own background color */}
        <div className="grow [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)] ">
          {children}
        </div>

        <Footer />
        </SessionWrapper>
      </body>
    </html>
  );
}