import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  getUserById,
  suspendUser,
  unsuspendUser,
} from "../services/adminUserApi";

const NOTIF_ACCENT = {
  ban: "#E4572E",
  warning: "#C0862B",
  system: "#2F6FED",
  info: "#6B6B76",
};

export default function UserProfileModeration() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  const fetchUser = async () => {
    try {
      const res = await getUserById(id);
      setUser(res.data.user);
    } catch {
      alert("Failed to load user");
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const handleSuspend = async () => {
    const reason = prompt("Enter suspension reason");
    if (!reason) return;

    await suspendUser(id, reason);
    alert("User suspended & notified");
    fetchUser();
  };

  const handleUnsuspend = async () => {
    await unsuspendUser(id);
    alert("User reinstated");
    fetchUser();
  };

  if (!user) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-10 font-body animate-pulse space-y-4">
        <div className="h-8 w-1/3 bg-[#F1F0EC] rounded" />
        <div className="h-48 bg-[#F1F0EC] rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10 font-body space-y-6">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap');
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'IBM Plex Mono', monospace; }
      `}</style>

      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B6B76] mb-1">
          Case File
        </p>
        <h1 className="font-display text-2xl font-bold text-[#17171B]">
          User Moderation
        </h1>
      </div>

      <div className="bg-white border border-[#E6E4DF] rounded-2xl p-6">
        <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm mb-4">
          <div className="flex justify-between py-2 border-b border-[#E6E4DF]">
            <span className="text-[#6B6B76]">Name</span>
            <span className="font-medium text-[#17171B]">{user.name}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-[#E6E4DF]">
            <span className="text-[#6B6B76]">Email</span>
            <span className="font-medium text-[#17171B] truncate">{user.email}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-[#E6E4DF]">
            <span className="text-[#6B6B76]">Role</span>
            <span className="font-medium text-[#17171B] capitalize">{user.role}</span>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-sm text-[#6B6B76] mb-2">Status</p>
          {user.isSuspended ? (
            <span className="inline-block bg-red-100 text-red-700 text-xs font-semibold px-3 py-1.5 rounded-full">
              Suspended — {user.suspendedReason}
            </span>
          ) : (
            <span className="inline-block bg-emerald-100 text-emerald-700 text-xs font-semibold px-3 py-1.5 rounded-full">
              Active
            </span>
          )}
        </div>

        <div className="flex gap-3 pt-2 border-t border-[#E6E4DF]">
          {user.isSuspended ? (
            <button
              onClick={handleUnsuspend}
              className="px-5 py-2.5 rounded-full bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors mt-4"
            >
              Unsuspend User
            </button>
          ) : (
            <button
              onClick={handleSuspend}
              className="px-5 py-2.5 rounded-full bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition-colors mt-4"
            >
              Suspend User
            </button>
          )}
        </div>
      </div>

      <div className="bg-white border border-[#E6E4DF] rounded-2xl p-6">
        <h3 className="font-semibold text-[#17171B] mb-4">User Notifications</h3>

        {!user.notifications?.length ? (
          <p className="text-sm text-[#6B6B76]">No notifications yet</p>
        ) : (
          <div className="space-y-2">
            {user.notifications.map((n, i) => (
              <div
                key={i}
                className="border border-[#E6E4DF] rounded-lg p-3 flex items-start gap-2.5"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                  style={{ backgroundColor: NOTIF_ACCENT[n.type] || "#6B6B76" }}
                />
                <p className="text-sm text-[#17171B]">{n.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}