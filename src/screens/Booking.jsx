import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { proById, naira } from "../data";
import { Avatar, Stars, TopBar, Button } from "../components/ui";

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const times = ["9:00 AM", "10:30 AM", "12:00 PM", "1:30 PM", "3:00 PM", "4:30 PM"];

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const p = proById(id);
  const [service, setService] = useState(p?.services[0]?.name || "");
  const [dateIdx, setDateIdx] = useState(3);
  const [time, setTime] = useState("3:00 PM");
  const [notes, setNotes] = useState("");

  if (!p) return <div className="p-8 text-center text-gray-500">Not found.</div>;

  // build next 10 days from a fixed reference for stable demo
  const base = new Date(2026, 4, 1); // May 2026
  const dates = Array.from({ length: 10 }, (_, i) => {
    const d = new Date(base);
    d.setDate(base.getDate() + 20 + i);
    return d;
  });
  const selectedService = p.services.find((s) => s.name === service);

  const proceed = () => {
    const d = dates[dateIdx];
    navigate("/payment", {
      state: {
        proId: p.id, proName: p.name, grad: p.grad,
        service, price: selectedService.price,
        date: d.toLocaleDateString("en-NG", { month: "short", day: "numeric", year: "numeric" }),
        time, notes,
      },
    });
  };

  return (
    <div className="min-h-full bg-mist flex flex-col">
      <TopBar title="Book Appointment" />

      {/* pro card */}
      <div className="px-5 pt-4">
        <div className="bg-white rounded-2xl p-3 flex items-center gap-3 shadow-sm">
          <Avatar name={p.name} grad={p.grad} size={48} />
          <div className="flex-1">
            <p className="font-semibold text-ink text-sm">{p.name}</p>
            <p className="text-xs text-gray-400">{p.categoryLabel}</p>
          </div>
          <Stars rating={p.rating} small />
        </div>
      </div>

      {/* service */}
      <Section title="Select Service">
        <select value={service} onChange={(e) => setService(e.target.value)}
          className="w-full bg-white rounded-xl px-4 py-3 text-sm outline-none border border-gray-200">
          {p.services.map((s) => (
            <option key={s.name} value={s.name}>{s.name} — {naira(s.price)}</option>
          ))}
        </select>
      </Section>

      {/* date */}
      <Section title="Select Date">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {dates.map((d, i) => (
            <button key={i} onClick={() => setDateIdx(i)}
              className={`shrink-0 w-14 py-2.5 rounded-xl flex flex-col items-center transition ${
                dateIdx === i ? "bg-brand text-white shadow" : "bg-white text-gray-600 border border-gray-200"
              }`}>
              <span className="text-[10px]">{days[d.getDay()]}</span>
              <span className="font-bold text-lg leading-none mt-0.5">{d.getDate()}</span>
            </button>
          ))}
        </div>
      </Section>

      {/* time */}
      <Section title="Select Time">
        <div className="grid grid-cols-3 gap-2">
          {times.map((t) => (
            <button key={t} onClick={() => setTime(t)}
              className={`py-2.5 rounded-xl text-xs font-semibold transition ${
                time === t ? "bg-brand text-white shadow" : "bg-white text-gray-600 border border-gray-200"
              }`}>{t}</button>
          ))}
        </div>
      </Section>

      {/* notes */}
      <Section title="Add Notes (Optional)">
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3}
          placeholder="Tell us about your request..."
          className="w-full bg-white rounded-xl px-4 py-3 text-sm outline-none border border-gray-200 resize-none" />
      </Section>

      <div className="sticky bottom-0 inset-x-0 bg-white border-t border-gray-100 p-4 z-20 mt-6">
        <div className="flex items-center justify-between mb-2 px-1">
          <span className="text-xs text-gray-400">Total</span>
          <span className="font-extrabold text-ink">{naira(selectedService.price)}</span>
        </div>
        <Button onClick={proceed}>Continue to Payment</Button>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="px-5 mt-5">
      <p className="font-bold text-ink text-sm mb-2">{title}</p>
      {children}
    </div>
  );
}
