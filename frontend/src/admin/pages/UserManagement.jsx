import { useEffect, useState } from "react";
import { getUsers, suspendUser, unsuspendUser } from "../services/adminUserApi";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const STATUS_STYLES = {
  active: "bg-emerald-100 text-emerald-700",
  suspended: "bg-red-100 text-red-700",
  pending: "bg-amber-100 text-amber-700",
};

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchUsers = async () => {
    try {
      const res = await getUsers();
      setUsers(res.data);
    } catch (err) {
      toast.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSuspend = async (userId) => {
    const reason = prompt("Enter suspension reason:");
    if (!reason) return toast.error("Suspension reason is required");

    try {
      await suspendUser(userId, reason);
      toast.success("User suspended & notified");
      fetchUsers();
    } catch {
      toast.error("Failed to suspend user");
    }
  };

  const handleUnsuspend = async (userId) => {
    try {
      await unsuspendUser(userId);
      toast.success("User reinstated");
      fetchUsers();
    } catch {
      toast.error("Failed to unsuspend user");
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-10 font-body animate-pulse space-y-3">
        <div className="h-8 w-1/3 bg-[#F1F0EC] rounded" />
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-16 bg-[#F1F0EC] rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 font-body">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap');
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'IBM Plex Mono', monospace; }
      `}</style>

      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B6B76] mb-1">
        Control Panel
      </p>
      <h1 className="font-display text-2xl font-bold text-[#17171B] mb-6">
        User Management
      </h1>

      <div className="bg-white border border-[#E6E4DF] rounded-2xl overflow-hidden">
        <div className="grid grid-cols-[2fr_2fr_1fr_1fr_2fr] gap-4 px-5 py-3 bg-[#FAFAF8] border-b border-[#E6E4DF] font-mono text-[10px] uppercase tracking-widest text-[#6B6B76]">
          <span>User</span>
          <span>Email</span>
          <span>Role</span>
          <span>Status</span>
          <span className="text-right">Action</span>
        </div>

        <div className="divide-y divide-dashed divide-[#E6E4DF]">
          {users.map((u) => (
            <div
              key={u._id}
              className="grid grid-cols-[2fr_2fr_1fr_1fr_2fr] gap-4 px-5 py-4 items-center text-sm hover:bg-[#FAFAF8] transition-colors"
            >
              <span className="font-medium text-[#17171B] truncate">{u.name}</span>
              <span className="text-[#6B6B76] truncate">{u.email}</span>
              <span className="capitalize text-[#6B6B76]">{u.role}</span>
              <span>
                <span
                  className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize ${
                    STATUS_STYLES[u.status] || "bg-gray-100 text-gray-600"
                  }`}
                >
                  {u.status}
                </span>
              </span>

              <div className="flex gap-2 justify-end flex-wrap">
                <button
                  onClick={() => navigate(`/admin/user/${u._id}`)}
                  className="px-3 py-1.5 rounded-full bg-white border border-[#E6E4DF] text-xs font-medium text-[#17171B] hover:border-[#17171B] transition-colors"
                >
                  View
                </button>

                {u.status === "pending" ? (
                  <>
                    <button
                      onClick={() => handleUnsuspend(u._id)}
                      className="px-3 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-medium hover:bg-emerald-700 transition-colors"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleSuspend(u._id)}
                      className="px-3 py-1.5 rounded-full bg-red-600 text-white text-xs font-medium hover:bg-red-700 transition-colors"
                    >
                      Reject
                    </button>
                  </>
                ) : !u.isSuspended ? (
                  <button
                    onClick={() => handleSuspend(u._id)}
                    className="px-3 py-1.5 rounded-full bg-red-600 text-white text-xs font-medium hover:bg-red-700 transition-colors"
                  >
                    Suspend
                  </button>
                ) : (
                  <button
                    onClick={() => handleUnsuspend(u._id)}
                    className="px-3 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-medium hover:bg-emerald-700 transition-colors"
                  >
                    Restore
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}