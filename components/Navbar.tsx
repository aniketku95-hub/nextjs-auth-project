"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session, status } = useSession();

  return (
    <nav className="bg-white shadow-md p-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <Link href="/" className="font-bold text-xl text-blue-600">AuthProject</Link>
        
        <div className="flex gap-4 items-center">
          {status === "loading" ? (
            <span className="text-gray-400">Loading...</span>
          ) : session ? (
            <>
              <Link href="/dashboard" className="text-gray-600 hover:text-blue-600">Dashboard</Link>
              {session.user?.role === "admin" && (
                <Link href="/admin" className="text-red-500 font-bold hover:text-red-700">Admin Area</Link>
              )}
              <div className="ml-4 flex items-center gap-3">
                <span className="text-sm bg-gray-100 px-2 py-1 rounded">Role: {session.user?.role}</span>
                <button 
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="bg-gray-800 text-white px-4 py-2 rounded text-sm hover:bg-gray-700"
                >
                  Sign Out
                </button>
              </div>
            </>
          ) : (
            <Link href="/login" className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700">
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
