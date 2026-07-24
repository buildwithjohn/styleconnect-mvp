import { useLocation, useNavigate, Navigate } from "react-router-dom";
import { naira } from "../data";
import { Avatar, Button } from "../components/ui";

export default function Confirmation() {
  const navigate = useNavigate();
  const { state } = useLocation();
  if (!state?.booking) return <Navigate to="/home" replace />;
  const b = state.booking;

  return (
    <div className="min-h-full bg-white flex flex-col px-6 pt-20 pb-8">
      <div className="flex-1 flex flex-col items-center text-center">
        <div className="pop w-24 h-24 rounded-full flex items-center justify-center text-white text-5xl shadow-xl"
          style={{ background: "linear-gradient(135deg, #6C2BD9, #FF6AB4)" }}>✓</div>
        <h1 className="mt-6 text-2xl font-extrabold text-ink" style={{ fontFamily: "Poppins, sans-serif" }}>Booking Confirmed! 🎉</h1>
        <p className="text-gray-500 text-sm mt-2 max-w-[260px]">Your appointment has been successfully booked. A confirmation has been sent to you.</p>

        <div className="fade-up mt-8 w-full bg-mist rounded-2xl p-4 text-left">
          <div className="flex items-center gap-3">
            <Avatar name={b.proName} grad={b.grad} size={46} />
            <div>
              <p className="font-semibold text-ink text-sm">{b.proName}</p>
              <p className="text-xs text-gray-400">{b.service}</p>
            </div>
          </div>
          <div className="mt-3 border-t border-dashed border-gray-300 pt-3 space-y-1.5 text-sm">
            <Row label="Date & Time" value={`${b.date} · ${b.time}`} />
            <Row label="Payment" value={b.method} />
            <Row label="Total Paid" value={naira(b.price)} bold />
          </div>
        </div>
      </div>

      <div className="space-y-3 mt-8">
        <Button onClick={() => navigate("/bookings")}>View My Bookings</Button>
        <Button variant="ghost" onClick={() => navigate("/home")}>Back to Home</Button>
      </div>
    </div>
  );
}

function Row({ label, value, bold }) {
  return (
    <div className="flex justify-between">
      <span className="text-gray-400">{label}</span>
      <span className={`text-ink ${bold ? "font-extrabold text-brand" : "font-medium"}`}>{value}</span>
    </div>
  );
}
