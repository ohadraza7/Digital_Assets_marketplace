import { useState, useEffect } from "react";
import api from "../../services/api";
import toast from "react-hot-toast";

export default function Profile() {
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalPurchases: 0,
    totalSpent: 0,
  });

  const [form, setForm] = useState({
    name: "",
    bio: "",
    country: "",
  });

  const fetchProfile = async () => {
    try {
      const res = await api.get("/buyer/profile");
      setUser(res.data.user);
      setStats(res.data.stats);
      setForm({
        name: res.data.user.name || "",
        bio: res.data.user.bio || "",
        country: res.data.user.country || "",
      });
    } catch (err) {
      console.error("Failed to load profile", err);
      toast.error("Could not load profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      const res = await api.put("/buyer/profile", form);
      setUser(res.data.user);
      toast.success("Profile updated");
      setEditing(false);
    } catch (err) {
      console.error("Failed to save profile", err);
      toast.error("Could not save changes");
    } finally {
      setSaving(false);
    }
  };

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
      })
    : "";

  if (loading) {
    return (
      <div className="p-6 max-w-5xl mx-auto animate-pulse space-y-4">
        <div className="h-8 bg-gray-200 rounded w-1/3" />
        <div className="h-64 bg-gray-200 rounded" />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Page Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">My Profile</h1>

        <button
          onClick={() => setEditing(!editing)}
          className="px-4 py-2 rounded-lg bg-black text-white text-sm hover:bg-gray-800"
        >
          {editing ? "Cancel" : "Edit Profile"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT – Profile Card */}
        <div className="bg-white rounded-xl shadow p-6 text-center">
          <img
            src={user?.avatarUrl || "https://i.pravatar.cc/150"}
            alt="Profile"
            className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
          />

          <h2 className="text-lg font-semibold">{user?.name}</h2>
          <p className="text-gray-500 text-sm">{user?.email}</p>

          {memberSince && (
            <p className="text-xs text-gray-400 mt-2">
              Member since {memberSince}
            </p>
          )}

          <div className="mt-6 border-t pt-4 text-sm text-gray-600 space-y-2">
            <p>
              Total Orders: <span className="font-semibold">{stats.totalOrders}</span>
            </p>
            <p>
              Assets Purchased:{" "}
              <span className="font-semibold">{stats.totalPurchases}</span>
            </p>
            <p>
              Total Spent: <span className="font-semibold">${stats.totalSpent}</span>
            </p>
          </div>
        </div>

        {/* RIGHT – Profile Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-lg font-semibold mb-4">Personal Information</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-500">Full Name</label>
                <input
                  name="name"
                  className="w-full border rounded-lg px-3 py-2 mt-1"
                  value={form.name}
                  onChange={handleChange}
                  disabled={!editing}
                />
              </div>

              <div>
                <label className="text-sm text-gray-500">Email</label>
                <input
                  className="w-full border rounded-lg px-3 py-2 mt-1 bg-gray-100"
                  value={user?.email || ""}
                  disabled
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm text-gray-500">Country</label>
                <input
                  name="country"
                  className="w-full border rounded-lg px-3 py-2 mt-1"
                  value={form.country}
                  onChange={handleChange}
                  disabled={!editing}
                />
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-lg font-semibold mb-4">About</h3>

            <textarea
              name="bio"
              rows="4"
              className="w-full border rounded-lg px-3 py-2"
              value={form.bio}
              onChange={handleChange}
              disabled={!editing}
              placeholder="Tell sellers a bit about yourself..."
            />
          </div>

          {/* Save Button */}
          {editing && (
            <div className="flex justify-end">
              <button
                onClick={handleSave}
                disabled={saving}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}