"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn, signOut } from "@/auth";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const handleLogin = () => signIn();    // default provider
  const handleLogout = () => signOut();  // triggers NextAuth logout

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <p className="text-2xl font-bold text-indigo-600">JobFinder</p>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium">
              Home
            </Link>
            <Link href="/jobs" className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium">
              Jobs
            </Link>
            <Link href="/companies" className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium">
              Companies
            </Link>
          </div>

          {/* Auth/Profile Section */}
          <div className="relative">
            {status === "loading" ? (
              <span className="text-gray-500">Loading...</span>
            ) : session ? (
              <>
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center text-gray-700 hover:text-indigo-600 focus:outline-none"
                >
                  <span className="mr-2">{session.user?.name || "Profile"}</span>
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </button>

                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border rounded-md shadow-lg py-1 z-20">
                    <Link href="/profile" className="block px-4 py-2 text-gray-700 hover:bg-indigo-100">
                      My Profile
                    </Link>
                    <Link href="/settings" className="block px-4 py-2 text-gray-700 hover:bg-indigo-100">
                      Settings
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-gray-700 hover:bg-indigo-100"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </>
            ) : (
              <button
                onClick={handleLogin}
                className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
              >
                Login
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-gray-700 hover:text-indigo-600 focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <Link href="/" className="block px-4 py-2 text-gray-700 hover:bg-indigo-100">
            Home
          </Link>
          <Link href="/jobs" className="block px-4 py-2 text-gray-700 hover:bg-indigo-100">
            Jobs
          </Link>
          <Link href="/companies" className="block px-4 py-2 text-gray-700 hover:bg-indigo-100">
            Companies
          </Link>
          {session ? (
            <>
              <Link href="/profile" className="block px-4 py-2 text-gray-700 hover:bg-indigo-100">
                My Profile
              </Link>
              <Link href="/settings" className="block px-4 py-2 text-gray-700 hover:bg-indigo-100">
                Settings
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-gray-700 hover:bg-indigo-100"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={handleLogin}
              className="w-full text-left px-4 py-2 text-gray-700 hover:bg-indigo-100"
            >
              Login
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
