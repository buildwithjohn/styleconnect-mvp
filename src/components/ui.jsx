import { useNavigate, useLocation } from "react-router-dom";

// ---------- Brand logo ----------
export function Logo({ light = false, size = 26 }) {
  return (
    <div className="flex items-center gap-2 select-none" style={{ fontFamily: "Poppins, sans-serif" }}>
      <span style={{ fontSize: size }}>✦</span>
      <span className="font-extrabold tracking-tight" style={{ fontSize: size * 0.8 }}>
        <span className={light ? "text-white" : "text-ink"}>Style</span>
        <span className="text-brand">Connect</span>
      </span>
    </div>
  );
}

// ---------- Gradient avatar with initials ----------
export function Avatar({ name, grad = ["#6C2BD9", "#FF6AB4"], size = 48, ring = false }) {
  const initials = name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  return (
    <div
      className="flex items-center justify-center font-bold text-white shrink-0"
      style={{
        width: size, height: size, borderRadius: "50%",
        background: `linear-gradient(135deg, ${grad[0]}, ${grad[1]})`,
        fontSize: size * 0.36,
        boxShadow: ring ? "0 0 0 3px white, 0 0 0 5px #E5D9FA" : "none",
      }}
    >
      {initials}
    </div>
  );
}

// ---------- Portfolio tile ----------
export function PortfolioTile({ label, grad, i = 0, h = 96 }) {
  const angle = 120 + i * 25;
  return (
    <div
      className="relative rounded-2xl overflow-hidden flex items-end p-2"
      style={{ height: h, background: `linear-gradient(${angle}deg, ${grad[0]}, ${grad[1]})` }}
    >
      <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 70% 20%, rgba(255,255,255,.25), transparent 60%)" }} />
      <span className="relative text-[10px] font-semibold text-white/95 leading-tight drop-shadow">{label}</span>
    </div>
  );
}

// ---------- Star rating ----------
export function Stars({ rating, reviews, small = false }) {
  return (
    <span className={`inline-flex items-center gap-1 ${small ? "text-xs" : "text-sm"}`}>
      <span className="text-amber-400">★</span>
      <span className="font-semibold text-ink">{rating.toFixed(1)}</span>
      {reviews != null && <span className="text-gray-400">({reviews})</span>}
    </span>
  );
}

export function VerifiedBadge({ small = false }) {
  return (
    <span
      title="Verified professional"
      className={`inline-flex items-center justify-center rounded-full bg-brand text-white ${small ? "w-4 h-4 text-[9px]" : "w-5 h-5 text-[11px]"}`}
    >
      ✓
    </span>
  );
}

// ---------- Primary button ----------
export function Button({ children, onClick, variant = "primary", full = true, className = "", ...rest }) {
  const base = "rounded-full font-semibold py-3.5 px-6 text-[15px] transition active:scale-[.98]";
  const styles = {
    primary: "bg-brand text-white shadow-lg shadow-brand/30 hover:bg-brand-dark",
    outline: "border-2 border-brand text-brand hover:bg-mist",
    ghost: "bg-mist text-brand hover:bg-[#E9DEFB]",
    dark: "bg-ink text-white",
  };
  return (
    <button onClick={onClick} className={`${base} ${styles[variant]} ${full ? "w-full" : ""} ${className}`} {...rest}>
      {children}
    </button>
  );
}

// ---------- Top bar with back button ----------
export function TopBar({ title, right = null, onBack }) {
  const navigate = useNavigate();
  return (
    <div className="sticky top-0 z-20 bg-white/90 backdrop-blur flex items-center gap-3 px-4 pt-9 pb-3 border-b border-gray-100">
      <button
        onClick={onBack || (() => navigate(-1))}
        className="w-9 h-9 rounded-full bg-mist flex items-center justify-center text-brand text-lg active:scale-95"
      >
        ‹
      </button>
      <h1 className="font-bold text-ink text-[17px] flex-1 truncate">{title}</h1>
      {right}
    </div>
  );
}

// ---------- Bottom navigation ----------
const navItems = [
  { to: "/home", icon: "🏠", label: "Home" },
  { to: "/bookings", icon: "📅", label: "Bookings" },
  { to: "/messages", icon: "💬", label: "Messages" },
  { to: "/profile", icon: "👤", label: "Profile" },
];

export function BottomNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return (
    <nav className="sticky bottom-0 inset-x-0 h-16 bg-white border-t border-gray-100 flex items-stretch z-20">
      {navItems.map((it) => {
        const active = pathname.startsWith(it.to);
        return (
          <button
            key={it.to}
            onClick={() => navigate(it.to)}
            className="flex-1 flex flex-col items-center justify-center gap-0.5"
          >
            <span className={`text-xl transition ${active ? "scale-110" : "opacity-50 grayscale"}`}>{it.icon}</span>
            <span className={`text-[10px] font-medium ${active ? "text-brand" : "text-gray-400"}`}>{it.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

// ---------- Section header ----------
export function SectionHeader({ title, action, onAction }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h2 className="font-bold text-ink text-[15px]">{title}</h2>
      {action && (
        <button onClick={onAction} className="text-xs font-semibold text-brand">{action}</button>
      )}
    </div>
  );
}
