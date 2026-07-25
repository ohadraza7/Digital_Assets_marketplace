import React from "react";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import BuyerNavbar from "../buyer/components/BuyerNavbar";
import NotificationBell from "./NotificationBell";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className=" shadow-sm bg-gray-400 ">
      <div className=" mx-auto px-4 py-3 flex items-center justify-between">
        <Link
          to="/marketplace"
          className="text-xl font-bold p-3 hover:text-blue-600"
        >
          DigitalMarket
        </Link>
        {user ? <>{user.role === "buyer" && <BuyerNavbar />}</> : null}

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <NotificationBell />
              <span className="text-lx text-gray-700">
                Hi, {user.name || user.email}
              </span>
              <button
                onClick={() => {
                  logout();
                }}
                className="btn"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm text-gray-700 hover:underline"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="text-sm text-indigo-600 hover:underline"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
