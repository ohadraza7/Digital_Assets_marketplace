import { Link, useLocation } from "react-router-dom";

const LINKS = [
  { to: "/buyer", label: "Explore" },
  { to: "/buyer/purchases", label: "My Purchases" },
  { to: "/buyer/cart", label: "Cart" },
  { to: "/buyer/profile", label: "Profile" },
];

export default function BuyerNavbar() {
  const location = useLocation();

  return (
    <nav className="flex items-center gap-1">
      {LINKS.map((link) => {
        const active = location.pathname === link.to;
        return (
          <Link
            key={link.to}
            to={link.to}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              active
                ? "bg-[#17171B] text-white"
                : "text-[#6B6B76] hover:text-[#17171B] hover:bg-[#F1F0EC]"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}