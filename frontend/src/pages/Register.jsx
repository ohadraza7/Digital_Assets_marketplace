import React, { useState } from "react";
import useAuth from "../hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "buyer",
  });
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      await register(form);
      navigate("/login");
    } catch (error) {
      setErr(
        error?.response?.data?.message || error.message || "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAFAF8] px-6 py-12 font-body">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@700&family=Inter:wght@400;500;600&display=swap');
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
      `}</style>

      <div className="w-full max-w-md bg-white border border-[#E6E4DF] rounded-2xl p-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B6B76] mb-1">
          Join the Index
        </p>
        <h2 className="font-display text-2xl font-bold text-[#17171B] mb-6">
          Create an account
        </h2>

        <form onSubmit={submit} className="flex flex-col gap-4">
          <div>
            <label className="text-sm text-[#6B6B76]">Full name</label>
            <input
              className="w-full border border-[#E6E4DF] rounded-lg px-3 py-2.5 mt-1 focus:outline-none focus:ring-2 focus:ring-[#4F3DF5]/30 focus:border-[#4F3DF5]"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="text-sm text-[#6B6B76]">Email</label>
            <input
              className="w-full border border-[#E6E4DF] rounded-lg px-3 py-2.5 mt-1 focus:outline-none focus:ring-2 focus:ring-[#4F3DF5]/30 focus:border-[#4F3DF5]"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="text-sm text-[#6B6B76]">Password</label>
            <input
              className="w-full border border-[#E6E4DF] rounded-lg px-3 py-2.5 mt-1 focus:outline-none focus:ring-2 focus:ring-[#4F3DF5]/30 focus:border-[#4F3DF5]"
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="text-sm text-[#6B6B76] mb-1.5 block">I want to</label>
            <div className="flex gap-2">
              {["buyer", "creator"].map((role) => (
                <button
                  type="button"
                  key={role}
                  onClick={() => setForm({ ...form, role })}
                  className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-medium border capitalize transition-colors ${
                    form.role === role
                      ? "bg-[#17171B] text-white border-[#17171B]"
                      : "border-[#E6E4DF] text-[#6B6B76] hover:border-[#17171B]"
                  }`}
                >
                  {role === "buyer" ? "Buy assets" : "Sell assets"}
                </button>
              ))}
            </div>
          </div>

          {err && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
              {err}
            </div>
          )}

          <button
            className="mt-2 px-6 py-3 rounded-full bg-[#17171B] text-white text-sm font-semibold hover:bg-[#4F3DF5] transition-colors disabled:bg-[#D9D7D1]"
            disabled={loading}
          >
            {loading ? "Creating..." : "Register"}
          </button>
        </form>

        <p className="text-sm text-[#6B6B76] text-center mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-[#4F3DF5] font-medium hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}