import { useNavigate } from "react-router-dom";
import { naira } from "../data";
import { Avatar, TopBar } from "../components/ui";

const upcoming = [
  { name: "Jessica B.", grad: ["#FF6AB4", "#6C2BD9"], service: "Bridal Makeup", when: "Today · 3:00 PM", price: 45000 },
  { name: "Chioma O.", grad: ["#4C1D95", "#9F6FF0"], service: "Soft Glam", when: "Tomorrow · 11:00 AM", price: 20000 },
  { name: "Amara P.", grad: ["#DB2777", "#7C3AED"], service: "Gele & Makeup", when: "May 24 · 9:00 AM", price: 30000 },
];

export default function ProviderDashboard() {
  const navigate = useNavigate();
  return (
    <div className="min-h-full pb-8 bg-mist">
      <TopBar title="Provider Dashboard" onBack={() => navigate("/profile")} />

      {/* header */}
      <div className="px-5 pt-4 pb-6 mx-4 mt-4 rounded-2xl text-white" style={{ background: "linear-gradient(150deg, #6C2BD9, #4C1D95)" }}>
        <div className="flex items-center gap-3">
          <Avatar name="Zara Beauty" grad={["#FF6AB4", "#6C2BD9"]} size={48} ring />
          <div>
            <p className="text-white/70 text-xs">Welcome back,</p>
            <p className="font-bold">Zara Beauty ✓</p>
          </div>
        </div>
      </div>

      {/* stats */}
      <div className="px-5 grid grid-cols-3 gap-3 -mt-4">
        <DStat value="23" label="Total Bookings" />
        <DStat value="18" label="Completed" />
        <DStat value="5" label="Upcoming" />
      </div>

      {/* earnings */}
      <div className="px-5 mt-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400">This month's earnings</p>
            <p className="text-2xl font-extrabold text-brand">{naira(485000)}</p>
          </div>
          <span className="text-xs font-semibold bg-green-50 text-green-600 rounded-full px-3 py-1">▲ 18%</span>
        </div>
      </div>

      {/* upcoming bookings */}
      <div className="px-5 mt-5">
        <p className="font-bold text-ink text-sm mb-3">Upcoming Bookings</p>
        <div className="space-y-3">
          {upcoming.map((b, i) => (
            <div key={i} className="bg-white rounded-2xl p-3 flex items-center gap-3 shadow-sm">
              <Avatar name={b.name} grad={b.grad} size={46} />
              <div className="flex-1">
                <p className="font-semibold text-ink text-sm">{b.name}</p>
                <p className="text-xs text-gray-400">{b.service}</p>
                <p className="text-xs text-brand font-medium">📅 {b.when}</p>
              </div>
              <p className="font-bold text-ink text-sm">{naira(b.price)}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="px-5 mt-6">
        <button onClick={() => navigate("/home")} className="w-full rounded-full bg-mist text-brand font-semibold py-3">
          ← Switch to Customer Mode
        </button>
      </div>
    </div>
  );
}

function DStat({ value, label }) {
  return (
    <div className="bg-white rounded-2xl py-3 text-center shadow-sm">
      <p className="text-xl font-extrabold text-ink">{value}</p>
      <p className="text-[10px] text-gray-400">{label}</p>
    </div>
  );
}
