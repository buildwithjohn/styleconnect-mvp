import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Logo } from "../components/ui";
import { useStore } from "../store";

function Field({ label, type = "text", value, onChange, placeholder }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-gray-500">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1 w-full rounded-xl border border-gray-200 bg-mist/40 px-4 py-3 text-sm outline-none focus:border-brand focus:bg-white"
      />
    </label>
  );
}

export default function Auth() {
  const navigate = useNavigate();
  const { login } = useStore();
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("jessica@styleconnect.ng");
  const [password, setPassword] = useState("password");

  const submit = () => {
    login(mode === "signup" ? name : "Jessica Brown");
    navigate("/home");
  };

  return (
    <div className="min-h-full bg-white px-6 pt-10 pb-8 flex flex-col">
      <Logo size={26} />
      <h1 className="mt-8 text-2xl font-extrabold text-ink" style={{ fontFamily: "Poppins, sans-serif" }}>
        {mode === "login" ? "Welcome back! 👋" : "Create account ✨"}
      </h1>
      <p className="text-gray-500 text-sm mt-1">
        {mode === "login" ? "Sign in to continue" : "Sign up to get started"}
      </p>

      {/* toggle */}
      <div className="mt-6 grid grid-cols-2 bg-mist rounded-full p-1 text-sm font-semibold">
        {["login", "signup"].map((m) => (
          <button key={m} onClick={() => setMode(m)}
            className={`py-2 rounded-full transition ${mode === m ? "bg-brand text-white shadow" : "text-brand"}`}>
            {m === "login" ? "Login" : "Sign Up"}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-4">
        {mode === "signup" && <Field label="Full Name" value={name} onChange={setName} placeholder="Enter your full name" />}
        <Field label="Email Address" type="email" value={email} onChange={setEmail} placeholder="you@email.com" />
        <Field label="Password" type="password" value={password} onChange={setPassword} placeholder="••••••••" />
      </div>

      {mode === "login" && (
        <button className="self-end mt-3 text-xs font-semibold text-brand">Forgot Password?</button>
      )}

      <div className="mt-6">
        <Button onClick={submit}>{mode === "login" ? "Login" : "Create Account"}</Button>
      </div>

      <div className="flex items-center gap-3 my-6">
        <div className="h-px flex-1 bg-gray-200" />
        <span className="text-xs text-gray-400">or continue with</span>
        <div className="h-px flex-1 bg-gray-200" />
      </div>
      <div className="grid grid-cols-3 gap-3">
        {["G", "", "f"].map((g, i) => (
          <button key={i} onClick={submit} className="border border-gray-200 rounded-xl py-3 font-bold text-ink text-lg active:scale-95">
            {g || "🍎"}
          </button>
        ))}
      </div>

      <p className="text-center text-sm text-gray-500 mt-8">
        {mode === "login" ? "Don't have an account? " : "Already have an account? "}
        <button onClick={() => setMode(mode === "login" ? "signup" : "login")} className="font-semibold text-brand">
          {mode === "login" ? "Sign Up" : "Login"}
        </button>
      </p>
    </div>
  );
}
