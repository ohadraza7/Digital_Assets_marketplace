import { useEffect, useState } from "react";
import { getUsers, suspendUser, unsuspendUser } from "../services/adminUserApi";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("pending");

  const navigate = useNavigate();

  const fetchUsers = async () => {
    try {
      const res = await getUsers();
      setUsers(res.data);
    } catch (err) {
      console.log("Failed to load users", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSuspend = async (userId) => {
    const reason = prompt("Enter suspension reason:");

    if (!reason) return toast.err("Suspension reason is required");

    try {
      await suspendUser(userId, reason);
      toast.success("User suspended & notified");
      fetchUsers();
    } catch {
      toast.err("Failed to suspend user");
    }
  };

  const handleUnsuspend = async (userId) => {
    try {
      await unsuspendUser(userId);
      toast.success("User reinstated");
      fetchUsers();
    } catch {
      toast.err("Failed to unsuspend user");
    }
  };

  if (loading) return <p className="p-8">Loading users...</p>;

  return (
    <div className="p-8">
      <h2 className="text-2xl font-semibold mb-4">User Management</h2>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 text-left">User</th>
            <th className="p-3 text-left">Email</th>
            <th className="p-3 text-left">Role</th>
            <th className="p-3 text-left">Status</th>
            <th className="p-3 text-left">Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u._id} className="border-t">
              <td className="p-3">{u.name}</td>
              <td className="p-3">{u.email}</td>
              <td className="p-3 capitalize">{u.role}</td>

              <td className="p-3 items-center">
                <span
                  className={`px-4 py-2 rounded-xl ${
                    !u.isSuspended
                      ? "bg-green-200 text-green-700"
                      : "bg-red-200 text-red-800"
                  }`}
                >
                  {u.status}
                </span>
              </td>
              <td className="p-3 flex gap-2">
                <button
                  onClick={() => {
                    navigate(`/admin/user/${u._id}`);
                  }}
                  className="px-3 py-1 rounded bg-blue-600 text-white"
                >
                  View
                </button>

                {!u.isSuspended ? (
                  <button
                    onClick={() => handleSuspend(u._id)}
                    className="px-3 py-1 rounded bg-red-600 text-white"
                  >
                    Suspend
                  </button>
                ) : (
                  <button
                    onClick={() => handleUnsuspend(u._id)}
                    className="px-3 py-1 rounded bg-green-600 text-white"
                  >
                    Restore
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* <UserProfileModeration /> */}
    </div>
  );
}
