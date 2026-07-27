import React from "react";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import BuyerNavbar from "../buyer/components/BuyerNavbar";
import NotificationBell from "./NotificationBell";

export default function Navbar() {
  const { user, logout } = useAuth();

  const initial = (user?.name || user?.email || "?").charAt(0).toUpperCase();

  return (
    <nav className="bg-white border-b border-[#E6E4DF] sticky top-0 z-40 font-body">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&display=swap');
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <Link
          to="/marketplace"
          className="font-display text-xl font-bold text-[#17171B] hover:text-[#4F3DF5] transition-colors flex-shrink-0"
        >
          DigitalMarket
        </Link>

        {user?.role === "buyer" && (
          <div className="hidden sm:block">
            <BuyerNavbar />
          </div>
        )}

        <div className="flex items-center gap-3 flex-shrink-0">
          {user ? (
            <>
              <NotificationBell />

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#17171B] text-white flex items-center justify-center text-xs font-semibold flex-shrink-0">
                  {initial}
                </div>
                <span className="hidden md:inline text-sm text-[#17171B] font-medium truncate max-w-[140px]">
                  {user.name || user.email}
                </span>
              </div>

              <button
                onClick={logout}
                className="px-4 py-2 rounded-full border border-[#E6E4DF] text-sm font-medium text-[#6B6B76] hover:border-[#17171B] hover:text-[#17171B] transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-medium text-[#6B6B76] hover:text-[#17171B] transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 rounded-full bg-[#17171B] text-white text-sm font-semibold hover:bg-[#4F3DF5] transition-colors"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>

      {user?.role === "buyer" && (
        <div className="sm:hidden px-4 pb-3 overflow-x-auto">
          <BuyerNavbar />
        </div>
      )}
    </nav>
  );
}