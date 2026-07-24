import { useState } from "react";
import { useLocation, useNavigate, Navigate } from "react-router-dom";
import { naira } from "../data";
import { Avatar, TopBar, Button } from "../components/ui";
import { useStore } from "../store";

const methods = [
  { id: "card", label: "Card Payment", icon: "💳" },
  { id: "paystack", label: "Paystack", icon: "⚡" },
  { id: "transfer", label: "Bank Transfer", icon: "🏦" },
  { id: "wallet", label: "Wallet Balance", icon: "👛", sub: "₦9,000 available" },
];

export default function Payment() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { addBooking } = useStore();
  const [method, setMethod] = useState("card");
  const [processing, setProcessing] = useState(false);

  if (!state) return <Navigate to="/home" replace />;

  const serviceFee = Math.round(state.price * 0.05);
  const total = state.price + serviceFee;

  const pay = () => {
    setProcessing(true);
    setTimeout(() => {
      const booking = addBooking({
        proId: state.proId, proName: state.proName, grad: state.grad,
        service: state.service, price: total, date: state.date, time: state.time,
        method: methods.find((m) => m.id === method).label,
      });
      navigate("/confirmation", { state: { booking } });
    }, 1400);
  };

  return (
    <div className="min-h-full bg-mist flex flex-col">
      <TopBar title="Payment" />

      {/* summary */}
      <div className="px-5 pt-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <Avatar name={state.proName} grad={state.grad} size={46} />
            <div className="flex-1">
              <p className="font-semibold text-ink text-sm">{state.proName}</p>
              <p className="text-xs text-gray-400">{state.service}</p>
            </div>
          </div>
          <div className="mt-3 border-t border-dashed border-gray-200 pt-3 space-y-1.5 text-sm">
            <Row label="Date" value={state.date} />
            <Row label="Time" value={state.time} />
            <Row label="Service" value={naira(state.price)} />
            <Row label="Service fee (5%)" value={naira(serviceFee)} />
            <div className="flex justify-between pt-2 border-t border-gray-100 mt-2">
              <span className="font-bold text-ink">Total</span>
              <span className="font-extrabold text-brand">{naira(total)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* methods */}
      <div className="px-5 mt-5">
        <p className="font-bold text-ink text-sm mb-2">Payment Method</p>
        <div className="space-y-2">
          {methods.map((m) => (
            <button key={m.id} onClick={() => setMethod(m.id)}
              className={`w-full flex items-center gap-3 rounded-xl px-4 py-3.5 border-2 transition text-left ${
                method === m.id ? "border-brand bg-white" : "border-transparent bg-white"
              }`}>
              <span className="text-xl">{m.icon}</span>
              <div className="flex-1">
                <p className="text-sm font-medium text-ink">{m.label}</p>
                {m.sub && <p className="text-[11px] text-gray-400">{m.sub}</p>}
              </div>
              <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${method === m.id ? "border-brand" : "border-gray-300"}`}>
                {method === m.id && <span className="w-2.5 h-2.5 rounded-full bg-brand" />}
              </span>
            </button>
          ))}
        </div>
        <p className="text-[11px] text-gray-400 text-center mt-4">🔒 Secured — funds held until service is confirmed</p>
      </div>

      <div className="sticky bottom-0 inset-x-0 bg-white border-t border-gray-100 p-4 z-20 mt-6">
        <Button onClick={pay} disabled={processing}>
          {processing ? "Processing…" : `Pay ${naira(total)}`}
        </Button>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between">
      <span className="text-gray-400">{label}</span>
      <span className="text-ink font-medium">{value}</span>
    </div>
  );
}
