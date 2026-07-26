import { useState, useEffect } from "react";
import api from "../../services/api";
import toast from "react-hot-toast";

export default function Profile() {
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    totalAssets: 0,
    totalSales: 0,
    totalEarnings: 0,
  });

  const [form, setForm] = useState({
    name: "",
    bio: "",
    country: "",
    portfolioUrl: "",
    specialization: "",
  });

  const fetchProfile = async () => {
    try {
      const res = await api.get("/seller/profile");
      setUser(res.data.user);
      setStats(res.data.stats);
      setForm({
        name: res.data.user.name || "",
        bio: res.data.user.bio || "",
        country: res.data.user.country || "",
        portfolioUrl: res.data.user.creatorProfile?.portfolioUrl || "",
        specialization: res.data.user.creatorProfile?.specialization || "",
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
      const res = await api.put("/seller/profile", form);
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

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-10 animate-pulse space-y-4 font-body">
        <div className="h-8 bg-[#F1F0EC] rounded w-1/3" />
        <div className="h-72 bg-[#F1F0EC] rounded-2xl" />
      </div>
    );
  }

  const isVerified = user?.isVerifiedCreator;

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 font-body">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap');
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'IBM Plex Mono', monospace; }
      `}</style>

      <div className="flex justify-between items-center mb-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B6B76] mb-1">
            Creator Credential
          </p>
          <h1 className="font-display text-2xl font-bold text-[#17171B]">
            Seller Profile
          </h1>
        </div>

        <button
          onClick={() => setEditing(!editing)}
          className="px-4 py-2 rounded-full bg-[#17171B] text-white text-sm font-medium hover:bg-[#4F3DF5] transition-colors"
        >
          {editing ? "Cancel" : "Edit Profile"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT – ID CARD */}
        <div className="relative bg-[#17171B] text-white rounded-2xl p-6 overflow-hidden">
          {/* perforated edge on right, like a tear-off card stub */}
          <div className="absolute top-0 right-0 h-full w-px border-r border-dashed border-white/20" />
          <div className="absolute -right-2 top-6 w-4 h-4 rounded-full bg-[#FAFAF8]" />
          <div className="absolute -right-2 bottom-6 w-4 h-4 rounded-full bg-[#FAFAF8]" />

          <div className="flex justify-between items-start mb-6">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/50">
              Creator ID
            </span>
            <span
              className={`font-mono text-[9px] uppercase tracking-widest px-2 py-1 rounded rotate-3 border ${
                isVerified
                  ? "border-emerald-400 text-emerald-400"
                  : "border-amber-400 text-amber-400"
              }`}
            >
              {isVerified ? "Verified" : "Pending"}
            </span>
          </div>

          <img
            src={user?.avatarUrl || "https://i.pravatar.cc/150"}
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover border-2 border-white/20 mb-4"
          />

          <h2 className="font-display text-xl font-bold">{user?.name}</h2>
          <p className="text-white/50 text-sm mb-6">
            {form.specialization || "Digital Asset Seller"}
          </p>

          <div className="space-y-3 border-t border-white/10 pt-4">
            <div className="flex justify-between text-sm">
              <span className="text-white/50">Assets Uploaded</span>
              <span className="font-mono font-semibold">{stats.totalAssets}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-white/50">Total Sales</span>
              <span className="font-mono font-semibold">{stats.totalSales}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-white/50">Total Earnings</span>
              <span className="font-mono font-semibold">${stats.totalEarnings}</span>
            </div>
          </div>
        </div>

        {/* RIGHT – Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-[#E6E4DF] rounded-2xl p-6">
            <h3 className="font-semibold text-[#17171B] mb-4">Personal Information</h3>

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

              <div>
                <label className="text-sm text-[#6B6B76]">Country</label>
                <input
                  name="country"
                  className="w-full border border-[#E6E4DF] rounded-lg px-3 py-2 mt-1 disabled:bg-[#FAFAF8] disabled:text-[#6B6B76]"
                  value={form.country}
                  onChange={handleChange}
                  disabled={!editing}
                />
              </div>

              <div>
                <label className="text-sm text-[#6B6B76]">Specialization</label>
                <input
                  name="specialization"
                  className="w-full border border-[#E6E4DF] rounded-lg px-3 py-2 mt-1 disabled:bg-[#FAFAF8] disabled:text-[#6B6B76]"
                  value={form.specialization}
                  onChange={handleChange}
                  disabled={!editing}
                  placeholder="e.g. UI Kits, Illustrations"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm text-[#6B6B76]">Portfolio URL</label>
                <input
                  name="portfolioUrl"
                  className="w-full border border-[#E6E4DF] rounded-lg px-3 py-2 mt-1 disabled:bg-[#FAFAF8] disabled:text-[#6B6B76]"
                  value={form.portfolioUrl}
                  onChange={handleChange}
                  disabled={!editing}
                  placeholder="https://..."
                />
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#E6E4DF] rounded-2xl p-6">
            <h3 className="font-semibold text-[#17171B] mb-4">Seller Bio</h3>
            <textarea
              name="bio"
              rows="4"
              className="w-full border border-[#E6E4DF] rounded-lg px-3 py-2 disabled:bg-[#FAFAF8] disabled:text-[#6B6B76]"
              value={form.bio}
              onChange={handleChange}
              disabled={!editing}
            />
          </div>

          <div className="bg-white border border-[#E6E4DF] rounded-2xl p-6">
            <h3 className="font-semibold text-[#17171B] mb-4">Account Status</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <label className="text-[#6B6B76]">Status</label>
                <input
                  className="w-full border border-[#E6E4DF] rounded-lg px-3 py-2 mt-1 bg-[#FAFAF8] text-[#6B6B76] capitalize"
                  value={user?.status || ""}
                  disabled
                />
              </div>
            </div>
            <p className="text-xs text-[#6B6B76] mt-4">
              Payment and payout details will be available once that feature is set up.
            </p>
          </div>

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