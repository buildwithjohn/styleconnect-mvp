import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, PortfolioTile } from "../components/ui";

const slides = [
  {
    title: "Find the perfect style expert",
    body: "Search verified makeup artists, hairstylists, designers, barbers & more near you.",
    grad: ["#6C2BD9", "#FF6AB4"], label: "Discover",
  },
  {
    title: "Book & pay in seconds",
    body: "See prices upfront, check reviews, book instantly and pay securely in-app.",
    grad: ["#4C1D95", "#9F6FF0"], label: "Book",
  },
  {
    title: "Trusted, verified professionals",
    body: "Every pro is verified. Read real reviews and chat before you confirm.",
    grad: ["#DB2777", "#7C3AED"], label: "Trust",
  },
];

export default function Onboarding() {
  const navigate = useNavigate();
  const [i, setI] = useState(0);
  const last = i === slides.length - 1;
  const s = slides[i];

  return (
    <div className="h-full flex flex-col bg-white p-6">
      <div className="flex justify-end">
        <button onClick={() => navigate("/auth")} className="text-sm font-semibold text-gray-400">Skip</button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div key={i} className="fade-up w-56 h-56 rounded-3xl mb-8 flex items-center justify-center text-white text-2xl font-bold shadow-xl"
          style={{ background: `linear-gradient(135deg, ${s.grad[0]}, ${s.grad[1]})` }}>
          <span className="text-5xl">{["✨", "📅", "✓"][i]}</span>
        </div>
        <h2 key={"t" + i} className="fade-up text-2xl font-extrabold text-ink px-4" style={{ fontFamily: "Poppins, sans-serif" }}>
          {s.title}
        </h2>
        <p key={"b" + i} className="fade-up mt-3 text-gray-500 max-w-[280px]">{s.body}</p>
      </div>

      <div className="flex justify-center gap-2 mb-6">
        {slides.map((_, idx) => (
          <span key={idx} className={`h-2 rounded-full transition-all ${idx === i ? "w-6 bg-brand" : "w-2 bg-gray-300"}`} />
        ))}
      </div>

      <Button onClick={() => (last ? navigate("/auth") : setI(i + 1))}>
        {last ? "Get Started" : "Next"}
      </Button>
    </div>
  );
}
