import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { naira } from "../data";
import { Avatar, TopBar, BottomNav } from "../components/ui";
import { useStore } from "../store";

const tabs = ["Upcoming", "Completed", "Cancelled"];

// a couple of pre-seeded completed bookings so the screen isn't empty on first run
const seeded = [
  { id: "s1", proName: "Hair by Dami", grad: ["#FF6AB4", "#6C2BD9"], service: "Knotless Braids", date: "May 2, 2026", time: "1:30 PM", price: 15000, status: "Completed" },
  { id: "s2", proName: "Kunle Cuts", grad: ["#7C3AED", "#F472B6"], service: "Signature Fade", date: "Apr 18, 2026", time: "10:30 AM", price: 5000, status: "Completed" },
];

export default function Bookings() {
  const navigate = useNavigate();
  const { bookings } = useStore();
  const [tab, setTab] = useState("Upcoming");

  const all = [...bookings, ...seeded];
  const list = all.filter((b) => b.status === tab);

  return (
    <div className="min-h-full pb-20 bg-mist">
      <TopBar title="My Bookings" onBack={() => navigate("/home")} />

      <div className="px-5 pt-4 grid grid-cols-3 gap-2 bg-mist">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`py-2 rounded-full text-xs font-semibold transition ${
              tab === t ? "bg-brand text-white shadow" : "bg-white text-gray-500"
            }`}>{t}</button>
        ))}
      </div>

      <div className="px-5 mt-4 space-y-3">
        {list.map((b) => (
          <div key={b.id} className="bg-white rounded-2xl p-3.5 shadow-sm">
            <div className="flex items-center gap-3">
              <Avatar name={b.proName} grad={b.grad} size={48} />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-ink text-sm truncate">{b.proName}</p>
                <p className="text-xs text-gray-400">{b.service}</p>
                <p className="text-xs text-brand font-medium mt-0.5">📅 {b.date} · {b.time}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-ink text-sm">{naira(b.price)}</p>
                <span className={`text-[10px] font-semibold rounded-full px-2 py-0.5 ${
                  b.status === "Upcoming" ? "bg-mist text-brand" : b.status === "Completed" ? "bg-green-50 text-green-600" : "bg-red-50 text-red-500"
                }`}>{b.status}</span>
              </div>
            </div>
            {b.status === "Upcoming" && (
              <div className="mt-3 flex gap-2">
                <button onClick={() => navigate(`/chat/${b.proId}`)} className="flex-1 text-xs font-semibold text-brand border border-brand rounded-full py-2">Message</button>
                <button onClick={() => navigate(`/provider/${b.proId}`)} className="flex-1 text-xs font-semibold text-gray-500 border border-gray-200 rounded-full py-2">View Profile</button>
              </div>
            )}
          </div>
        ))}
        {list.length === 0 && (
          <div className="text-center text-gray-400 text-sm py-16">
            <p className="text-4xl mb-2">📭</p>
            No {tab.toLowerCase()} bookings yet.
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
