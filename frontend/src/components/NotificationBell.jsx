import { useState, useEffect, useRef } from "react";
import api from "../services/api";

const TYPE_ACCENT = {
  ban: "#E4572E",
  warning: "#C0862B",
  system: "#2F6FED",
  info: "#6B6B76",
};

function BellIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 3a6 6 0 0 0-6 6v3.5L4 16h16l-2-3.5V9a6 6 0 0 0-6-6Z"
        stroke="#17171B"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 19a2.5 2.5 0 0 0 5 0"
        stroke="#17171B"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function NotificationBell() {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const fetchNotifications = async () => {
    try {
      const res = await api.get("/user/notifications");
      setNotifications(res.data.notifications);
      setUnreadCount(res.data.unreadCount);
    } catch (err) {
      console.error("Failed to load notifications", err);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMarkRead = async (id) => {
    try {
      await api.patch(`/user/notifications/${id}/read`);
      setNotifications((prev) =>
        prev.map((n) => (n._id === id ? { ...n, read: true } : n))
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
    } catch (err) {
      console.error("Failed to mark as read", err);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await api.patch("/user/notifications/read-all");
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
      setUnreadCount(0);
    } catch (err) {
      console.error("Failed to mark all as read", err);
    }
  };

  return (
    <div className="relative font-body" ref={dropdownRef}>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="relative p-2 rounded-full hover:bg-[#F1F0EC] transition-colors"
      >
        <BellIcon />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 bg-[#E4572E] text-white text-[10px] font-semibold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        // Mobile: fixed full-width sheet anchored under the navbar — can't be
        // clipped by ancestor overflow and can't run off-screen.
        // sm+: reverts to a small anchored popover under the bell icon.
        <div
          className="fixed left-3 right-3 top-16 sm:absolute sm:left-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-80
                     bg-white rounded-2xl border border-[#E6E4DF]
                     shadow-[0_12px_30px_-12px_rgba(23,23,27,0.25)] z-50 max-h-96 overflow-y-auto"
        >
          <div className="flex justify-between items-center px-4 py-3 border-b border-[#E6E4DF]">
            <h3 className="font-semibold text-sm text-[#17171B]">Notifications</h3>
            {unreadCount > 0 && (
              <button
                onClick={handleMarkAllRead}
                className="text-xs font-medium text-[#4F3DF5] hover:underline"
              >
                Mark all as read
              </button>
            )}
          </div>

          {notifications.length === 0 ? (
            <p className="px-4 py-8 text-sm text-[#6B6B76] text-center">
              No notifications yet
            </p>
          ) : (
            <div className="divide-y divide-[#E6E4DF]">
              {notifications.map((n) => (
                <div
                  key={n._id}
                  onClick={() => !n.read && handleMarkRead(n._id)}
                  className={`flex gap-2.5 px-4 py-3 text-sm cursor-pointer hover:bg-[#FAFAF8] transition-colors ${
                    n.read ? "opacity-60" : ""
                  }`}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                    style={{ backgroundColor: TYPE_ACCENT[n.type] || "#6B6B76" }}
                  />
                  <div className="min-w-0">
                    <p className={n.read ? "text-[#6B6B76]" : "text-[#17171B] font-medium"}>
                      {n.message}
                    </p>
                    <p className="font-mono text-[10px] text-[#B8B6AF] mt-1">
                      {new Date(n.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}