import { useNavigate, useParams } from "react-router-dom";
import { proById, naira } from "../data";
import { Avatar, Stars, VerifiedBadge, PortfolioTile, Button } from "../components/ui";
import { useStore } from "../store";

const sampleReviews = [
  { name: "Amaka O.", grad: ["#DB2777", "#7C3AED"], rating: 5, text: "Absolutely stunning work! Booking was so easy and she arrived on time. 10/10.", when: "2 weeks ago" },
  { name: "Bola T.", grad: ["#4C1D95", "#9F6FF0"], rating: 5, text: "Professional and talented. Paid securely through the app, no stress.", when: "1 month ago" },
  { name: "Ngozi K.", grad: ["#6C2BD9", "#FF6AB4"], rating: 4, text: "Loved the result. Would definitely book again for my next event.", when: "1 month ago" },
];

export default function Provider() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { seedThread } = useStore();
  const p = proById(id);
  if (!p) return <div className="p-8 text-center text-gray-500">Professional not found.</div>;

  const startChat = () => {
    seedThread(p.id, [
      { text: `Hi! Thanks for reaching out about ${p.categoryLabel.toLowerCase()} services 💜`, from: "them", at: Date.now() },
    ]);
    navigate(`/chat/${p.id}`);
  };

  return (
    <div className="min-h-full bg-white">
      {/* cover */}
      <div className="relative h-44" style={{ background: `linear-gradient(135deg, ${p.grad[0]}, ${p.grad[1]})` }}>
        <button onClick={() => navigate(-1)} className="absolute top-10 left-4 w-9 h-9 rounded-full bg-white/25 backdrop-blur text-white text-lg">‹</button>
        <button className="absolute top-10 right-4 w-9 h-9 rounded-full bg-white/25 backdrop-blur text-white">♡</button>
        <div className="absolute -bottom-8 left-5">
          <Avatar name={p.name} grad={p.grad} size={80} ring />
        </div>
      </div>

      <div className="pt-11 px-5">
        <div className="flex items-center gap-1.5">
          <h1 className="text-xl font-extrabold text-ink" style={{ fontFamily: "Poppins, sans-serif" }}>{p.name}</h1>
          {p.verified && <VerifiedBadge />}
        </div>
        <p className="text-sm text-gray-500">{p.categoryLabel} · 📍 {p.location}</p>

        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          <Stat label="Rating" value={p.rating.toFixed(1)} sub="★" />
          <Stat label="Reviews" value={p.reviews} />
          <Stat label="Bookings" value={p.bookings} />
        </div>

        <h2 className="mt-6 font-bold text-ink text-[15px]">About Me</h2>
        <p className="text-sm text-gray-500 mt-1 leading-relaxed">{p.about}</p>

        {/* services */}
        <h2 className="mt-6 font-bold text-ink text-[15px]">Services</h2>
        <div className="mt-2 space-y-2">
          {p.services.map((s) => (
            <div key={s.name} className="flex items-center justify-between bg-mist rounded-xl px-4 py-3">
              <span className="text-sm font-medium text-ink">{s.name}</span>
              <span className="text-sm font-bold text-brand">{naira(s.price)}</span>
            </div>
          ))}
        </div>

        {/* portfolio */}
        <h2 className="mt-6 font-bold text-ink text-[15px]">Portfolio</h2>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {p.portfolio.map((label, i) => (
            <PortfolioTile key={i} label={label} grad={p.grad} i={i} h={88} />
          ))}
        </div>

        {/* reviews */}
        <h2 className="mt-6 font-bold text-ink text-[15px]">Reviews</h2>
        <div className="mt-2 space-y-3">
          {sampleReviews.map((r, i) => (
            <div key={i} className="bg-mist/60 rounded-xl p-3">
              <div className="flex items-center gap-2">
                <Avatar name={r.name} grad={r.grad} size={34} />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-ink">{r.name}</p>
                  <p className="text-[10px] text-gray-400">{r.when}</p>
                </div>
                <span className="text-amber-400 text-xs">{"★".repeat(r.rating)}</span>
              </div>
              <p className="text-xs text-gray-500 mt-2">{r.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* sticky CTA */}
      <div className="sticky bottom-0 inset-x-0 bg-white border-t border-gray-100 p-4 flex gap-3 z-20 mt-6">
        <button onClick={startChat} className="flex-1 rounded-full border-2 border-brand text-brand font-semibold py-3.5 active:scale-95">
          Message
        </button>
        <button onClick={() => navigate(`/booking/${p.id}`)} className="flex-[1.4] rounded-full bg-brand text-white font-semibold py-3.5 shadow-lg shadow-brand/30 active:scale-95">
          Book Now
        </button>
      </div>
    </div>
  );
}

function Stat({ label, value, sub }) {
  return (
    <div className="bg-mist rounded-xl py-2">
      <p className="font-extrabold text-ink">{value}<span className="text-amber-400 text-sm">{sub || ""}</span></p>
      <p className="text-[10px] text-gray-400">{label}</p>
    </div>
  );
}
