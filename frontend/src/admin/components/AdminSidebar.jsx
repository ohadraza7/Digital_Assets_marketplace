import React from "react";
import { NavLink } from "react-router-dom";

const LINKS = [
  { to: "/admin", label: "Dashboard Overview", end: true },
  { to: "/admin/users", label: "User Management" },
  { to: "/admin/assets-moderation", label: "Asset Moderation" },
  { to: "/admin/reports", label: "Reports & Analytics" },
  { to: "/admin/transactions", label: "Transactions" },
];

const AdminSidebar = () => {
  return (
    <aside className="w-64 bg-[#17171B] text-white min-h-screen p-6 flex-shrink-0">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=IBM+Plex+Mono:wght@500;600&display=swap');
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-mono { font-family: 'IBM Plex Mono', monospace; }
      `}</style>

      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 mb-1">
        Control Panel
      </p>
      <h2 className="font-display text-xl font-bold mb-8">Admin</h2>

      <nav className="space-y-1">
        {LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-sm transition-colors ${
                isActive
                  ? "bg-white text-[#17171B] font-medium"
                  : "text-white/60 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default AdminSidebar;