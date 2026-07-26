import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaBars,
  FaBox,
  FaUpload,
  FaImages,
  FaMoneyBill,
  FaUser,
} from "react-icons/fa";

export default function SellerSidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();

  const menus = [
    { title: "Dashboard", icon: <FaBox />, path: "/seller" },
    { title: "Upload Asset", icon: <FaUpload />, path: "/seller/upload" },
    { title: "My Assets", icon: <FaImages />, path: "/seller/my-assets" },
    { title: "Earnings", icon: <FaMoneyBill />, path: "/seller/earnings" },
    { title: "Profile", icon: <FaUser />, path: "/seller/profile" },
  ];

  return (
    <div
      className={`sticky top-0 bg-[#17171B] text-white h-screen pt-8 relative duration-300 flex-shrink-0
        ${isOpen ? "w-52" : "w-16"}`}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=IBM+Plex+Mono:wght@500;600&display=swap');
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-mono { font-family: 'IBM Plex Mono', monospace; }
      `}</style>

      {/* Toggle Button */}
      <FaBars
        className={`absolute cursor-pointer -right-3 top-9 bg-white text-[#17171B]
          rounded-full p-1.5 shadow-md ${!isOpen && "rotate-90"} transition-transform`}
        size={24}
        onClick={() => setIsOpen(!isOpen)}
      />

      {/* Brand */}
      <div className="px-4 mb-8">
        {isOpen ? (
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
            Seller Studio
          </p>
        ) : (
          <div className="w-2 h-2 rounded-full bg-[#4F3DF5] mx-auto" />
        )}
      </div>

      {/* Sidebar Menu */}
      <div className="flex flex-col gap-1 px-2">
        {menus.map((menu, index) => {
          const active = location.pathname === menu.path;
          return (
            <Link
              to={menu.path}
              key={index}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                active
                  ? "bg-white text-[#17171B] font-medium"
                  : "text-white/60 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span className="text-base flex-shrink-0">{menu.icon}</span>
              <span className={`${!isOpen && "hidden"} whitespace-nowrap`}>
                {menu.title}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}