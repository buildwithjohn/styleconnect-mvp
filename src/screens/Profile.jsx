import { useNavigate } from "react-router-dom";
import { Avatar, BottomNav } from "../components/ui";
import { useStore } from "../store";

const items = [
  { icon: "📅", label: "My Bookings", to: "/bookings" },
  { icon: "💬", label: "Messages", to: "/messages" },
  { icon: "❤️", label: "Saved Providers" },
  { icon: "⭐", label: "My Reviews" },
  { icon: "💳", label: "Payment Methods" },
  { icon: "📍", label: "Addresses" },
  { icon: "🔔", label: "Notifications" },
  { icon: "🏪", label: "Switch to Provider Mode", to: "/provider-dashboard" },
  { icon: "⚙️", label: "Settings" },
];

export default function Profile() {
  const navigate = useNavigate();
  const { user, logout, bookings } = useStore();

  return (
    <div className="min-h-full pb-20 bg-mist">
      {/* header */}
      <div className="px-5 pt-12 pb-8 text-white rounded-b-[28px]" style={{ background: "linear-gradient(150deg, #4C1D95, #6C2BD9)" }}>
        <div className="flex items-center gap-4">
          <Avatar name={user?.name || "Jessica Brown"} grad={["#FF6AB4", "#6C2BD9"]} size={64} ring />
          <div>
            <p className="font-bold text-lg">{user?.name || "Jessica Brown"}</p>
            <p className="text-white/70 text-xs">{user?.email || "jessica@styleconnect.ng"}</p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2 text-center">
          <HStat value={bookings.length + 5} label="Bookings" />
          <HStat value={12} label="Reviews" />
          <HStat value={4} label="Saved" />
        </div>
      </div>

      <div className="px-5 mt-5 bg-white rounded-2xl mx-4 overflow-hidden divide-y divide-gray-50 shadow-sm">
        {items.map((it) => (
          <button key={it.label} onClick={() => it.to && navigate(it.to)}
            className="w-full flex items-center gap-3 px-4 py-3.5 text-left active:bg-mist/40">
            <span className="w-9 h-9 rounded-full bg-mist flex items-center justify-center">{it.icon}</span>
            <span className="flex-1 text-sm font-medium text-ink">{it.label}</span>
            <span className="text-gray-300">›</span>
          </button>
        ))}
      </div>

      <div className="px-5 mt-5">
        <button onClick={() => { logout(); navigate("/"); }}
          className="w-full text-sm font-semibold text-red-500 py-3">Log Out</button>
      </div>

      <BottomNav />
    </div>
  );
}

function HStat({ value, label }) {
  return (
    <div className="bg-white/15 rounded-xl py-2">
      <p className="font-extrabold">{value}</p>
      <p className="text-[10px] text-white/70">{label}</p>
    </div>
  );
}
