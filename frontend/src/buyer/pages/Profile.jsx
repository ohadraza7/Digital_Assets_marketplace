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
      <div className="max-w-5xl mx-auto px-6 py-8 animate-pulse space-y-4 font-body">
        <div className="h-8 bg-[#F1F0EC] rounded w-1/3" />
        <div className="h-64 bg-[#F1F0EC] rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 font-body">
      {/* Page Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-display text-2xl font-bold text-[#17171B]">
          My Profile
        </h1>

        <button
          onClick={() => setEditing(!editing)}
          className="px-4 py-2 rounded-full bg-[#17171B] text-white text-sm font-medium hover:bg-[#4F3DF5] transition-colors"
        >
          {editing ? "Cancel" : "Edit Profile"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT – Profile Card */}
        <div className="bg-white border border-[#E6E4DF] rounded-2xl p-6 text-center">
          <img
            src={user?.avatarUrl || "https://i.pravatar.cc/150"}
            alt="Profile"
            className="w-28 h-28 rounded-full mx-auto mb-4 object-cover border border-[#E6E4DF]"
          />

          <h2 className="font-semibold text-[#17171B]">{user?.name}</h2>
          <p className="text-[#6B6B76] text-sm">{user?.email}</p>

          {memberSince && (
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#B8B6AF] mt-2">
              Member since {memberSince}
            </p>
          )}

          <div className="mt-6 border-t border-[#E6E4DF] pt-4 text-sm text-[#6B6B76] space-y-2.5">
            <div className="flex justify-between">
              <span>Total Orders</span>
              <span className="font-mono font-semibold text-[#17171B]">
                {stats.totalOrders}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Assets Purchased</span>
              <span className="font-mono font-semibold text-[#17171B]">
                {stats.totalPurchases}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Total Spent</span>
              <span className="font-mono font-semibold text-[#17171B]">
                ${stats.totalSpent}
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT – Profile Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <div className="bg-white border border-[#E6E4DF] rounded-2xl p-6">
            <h3 className="font-semibold text-[#17171B] mb-4">
              Personal Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-[#6B6B76]">Full Name</label>
                <input
                  name="name"
                  className="w-full border border-[#E6E4DF] rounded-lg px-3 py-2 mt-1 disabled:bg-[#FAFAF8] disabled:text-[#6B6B76]"
                  value={form.name}
                  onChange={handleChange}
                  disabled={!editing}
                />
              </div>

              <div>
                <label className="text-sm text-[#6B6B76]">Email</label>
                <input
                  className="w-full border border-[#E6E4DF] rounded-lg px-3 py-2 mt-1 bg-[#FAFAF8] text-[#6B6B76]"
                  value={user?.email || ""}
                  disabled
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm text-[#6B6B76]">Country</label>
                <input
                  name="country"
                  className="w-full border border-[#E6E4DF] rounded-lg px-3 py-2 mt-1 disabled:bg-[#FAFAF8] disabled:text-[#6B6B76]"
                  value={form.country}
                  onChange={handleChange}
                  disabled={!editing}
                />
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="bg-white border border-[#E6E4DF] rounded-2xl p-6">
            <h3 className="font-semibold text-[#17171B] mb-4">About</h3>

            <textarea
              name="bio"
              rows="4"
              className="w-full border border-[#E6E4DF] rounded-lg px-3 py-2 disabled:bg-[#FAFAF8] disabled:text-[#6B6B76]"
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
                className="px-6 py-2.5 rounded-full bg-[#17171B] text-white text-sm font-semibold hover:bg-[#4F3DF5] transition-colors disabled:bg-[#D9D7D1]"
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