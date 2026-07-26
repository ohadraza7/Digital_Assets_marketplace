import toast from "react-hot-toast";
import { useState } from "react";
import api from "../../services/api";
import { CATEGORY_LIST, getCategoryStyle } from "../../utils/categoryStyles";

export default function UploadAsset() {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    tags: "",
    price: "",
    license: "standard",
    isFree: false,
  });

  const [assetFile, setAssetFile] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.category) {
      toast.error("Please select a category");
      return;
    }

    if (!assetFile || !previewImage) {
      alert("Please upload asset file & preview image");
      return;
    }

    const formData = new FormData();

    // Append everything from `form` EXCEPT price/isFree, which need
    // special handling below. Appending them twice caused values like
    // price: ["19000", "19000"] to reach the backend.

    Object.entries(form).forEach(([key, value]) => formData.append(key, value));

    formData.append("assetFile", assetFile);
    formData.append("previewImage", previewImage);

    const token = localStorage.getItem("token");

    try {
      setUploading(true);
      setProgress(0);

      const res = await api.post("/seller/upload/asset", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        onUploadProgress: (evt) => {
          const percent = Math.round((evt.loaded * 100) / evt.total);
          setProgress(percent);
        },
      });

      toast.success("Asset uploaded successfully! Awaiting admin approval.");
      setForm({
        title: "",
        description: "",
        category: "",
        tags: "",
        price: "",
        license: "standard",
        isFree: false,
      });

      setAssetFile(null);
      setPreviewImage(null);
    } catch (err) {
      console.error("Upload failed", err);
      const message =
        err.response?.data?.message || "Upload failed. Please try again.";
      setError(message);
      toast.error(message);
    }

    setUploading(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-10 font-body">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap');
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'IBM Plex Mono', monospace; }
      `}</style>

      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B6B76] mb-1">
        Submission Form
      </p>
      <h1 className="font-display text-2xl font-bold text-[#17171B] mb-8">
        Upload New Asset
      </h1>

      {uploading && (
        <div className="w-full bg-[#F1F0EC] rounded-full h-2 mb-6 overflow-hidden">
          <div
            className="bg-[#4F3DF5] h-2 rounded-full transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {error && (
        <p className="text-red-600 text-sm mb-4 bg-red-50 border border-red-100 rounded-lg px-4 py-2.5">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Section 01 — Basics */}
        <div className="bg-white border border-[#E6E4DF] rounded-2xl p-6">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#B8B6AF] mb-4">
            01 — Basics
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#17171B] mb-1.5">
                Asset Title
              </label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                className="w-full border border-[#E6E4DF] rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#4F3DF5]/30 focus:border-[#4F3DF5]"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#17171B] mb-1.5">
                Description
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows="4"
                className="w-full border border-[#E6E4DF] rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#4F3DF5]/30 focus:border-[#4F3DF5]"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#17171B] mb-1.5">
                Tags
              </label>
              <input
                type="text"
                name="tags"
                value={form.tags}
                onChange={handleChange}
                className="w-full border border-[#E6E4DF] rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#4F3DF5]/30 focus:border-[#4F3DF5]"
                placeholder="design, modern, ui"
              />
            </div>
          </div>
        </div>

        {/* Section 02 — Category */}
        <div className="bg-white border border-[#E6E4DF] rounded-2xl p-6">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#B8B6AF] mb-4">
            02 — Category
          </p>

          <div className="flex flex-wrap gap-2">
            {CATEGORY_LIST.map((cat) => {
              const style = getCategoryStyle(cat);
              const active = form.category === cat;
              return (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setForm((prev) => ({ ...prev, category: cat }))}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                    active
                      ? "text-white border-transparent"
                      : "border-[#E6E4DF] text-[#6B6B76] hover:border-[#17171B]"
                  }`}
                  style={active ? { backgroundColor: style.color } : {}}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: active ? "#fff" : style.color }}
                  />
                  {style.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Section 03 — License & Pricing */}
        <div className="bg-white border border-[#E6E4DF] rounded-2xl p-6">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#B8B6AF] mb-4">
            03 — License & Pricing
          </p>

          <div className="flex gap-2 mb-5">
            {["standard", "extended"].map((lic) => (
              <button
                type="button"
                key={lic}
                onClick={() => setForm((prev) => ({ ...prev, license: lic }))}
                className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-medium border capitalize transition-colors ${
                  form.license === lic
                    ? "bg-[#17171B] text-white border-[#17171B]"
                    : "border-[#E6E4DF] text-[#6B6B76] hover:border-[#17171B]"
                }`}
              >
                {lic} License
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <div>
              <label className="block text-sm font-medium text-[#17171B] mb-1.5">
                Price (USD)
              </label>
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                disabled={form.isFree}
                className="w-full border border-[#E6E4DF] rounded-lg px-4 py-2.5 disabled:bg-[#FAFAF8] disabled:text-[#6B6B76] focus:outline-none focus:ring-2 focus:ring-[#4F3DF5]/30 focus:border-[#4F3DF5]"
                required={!form.isFree}
              />
            </div>

            <label className="flex items-center gap-2 mt-6 text-sm text-[#17171B]">
              <input
                type="checkbox"
                name="isFree"
                checked={form.isFree}
                onChange={handleChange}
                className="w-4 h-4 accent-[#4F3DF5]"
              />
              Mark as Free Asset
            </label>
          </div>
        </div>

        {/* Section 04 — Files */}
        <div className="bg-white border border-[#E6E4DF] rounded-2xl p-6">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#B8B6AF] mb-4">
            04 — Files
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#17171B] mb-1.5">
                Asset File
              </label>
              <div className="border-2 border-dashed border-[#E6E4DF] rounded-xl px-4 py-6 text-center hover:border-[#4F3DF5] transition-colors">
                <input
                  type="file"
                  onChange={(e) => setAssetFile(e.target.files[0])}
                  className="w-full text-sm"
                  required
                />
                {assetFile && (
                  <p className="font-mono text-xs text-[#6B6B76] mt-2 truncate">
                    {assetFile.name}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#17171B] mb-1.5">
                Preview Image
              </label>
              <div className="border-2 border-dashed border-[#E6E4DF] rounded-xl px-4 py-6 text-center hover:border-[#4F3DF5] transition-colors">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setPreviewImage(e.target.files[0])}
                  className="w-full text-sm"
                  required
                />
                {previewImage && (
                  <p className="font-mono text-xs text-[#6B6B76] mt-2 truncate">
                    {previewImage.name}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="text-right">
          <button
            type="submit"
            disabled={uploading}
            className={`px-8 py-3 rounded-full text-white text-sm font-semibold transition-colors ${
              uploading ? "bg-[#D9D7D1]" : "bg-[#17171B] hover:bg-[#4F3DF5]"
            }`}
          >
            {uploading ? "Uploading..." : "Submit for Review"}
          </button>
        </div>
      </form>
    </div>
  );
}