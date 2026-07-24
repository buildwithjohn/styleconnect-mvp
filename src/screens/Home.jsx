import { useNavigate } from "react-router-dom";
import { categories, professionals, naira } from "../data";
import { Avatar, Stars, VerifiedBadge, BottomNav, SectionHeader } from "../components/ui";
import { useStore } from "../store";

export default function Home() {
  const navigate = useNavigate();
  const { user } = useStore();
  const topRated = [...professionals].sort((a, b) => b.rating - a.rating).slice(0, 4);

  return (
    <div className="min-h-full pb-20 bg-mist">
      {/* header */}
      <div className="px-5 pt-12 pb-5 text-white rounded-b-[28px]"
        style={{ background: "linear-gradient(150deg, #4C1D95, #6C2BD9)" }}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/70 text-xs">📍 Lagos, Nigeria</p>
            <p className="font-bold text-lg">Hello, {(user?.name || "Jessica").split(" ")[0]} 👋</p>
          </div>
          <button onClick={() => navigate("/messages")} className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center text-lg">🔔</button>
        </div>

        <button
          onClick={() => navigate("/search")}
          className="mt-4 w-full bg-white rounded-2xl px-4 py-3.5 flex items-center gap-3 text-left"
        >
          <span className="text-gray-400">🔍</span>
          <span className="text-gray-400 text-sm">Search services, stylists...</span>
        </button>
      </div>

      {/* promo */}
      <div className="px-5 mt-5">
        <div className="rounded-2xl p-4 text-white flex items-center justify-between"
          style={{ background: "linear-gradient(120deg, #FF6AB4, #6C2BD9)" }}>
          <div className="max-w-[70%]">
            <p className="font-bold text-[15px]">Find your perfect style ✨</p>
            <p className="text-white/85 text-xs mt-1">Not sure what you need? Take the quick style quiz.</p>
          </div>
          <button onClick={() => navigate("/categories")} className="bg-white text-brand text-xs font-bold rounded-full px-3 py-2 shrink-0">Take Quiz</button>
        </div>
      </div>

      {/* categories */}
      <div className="px-5 mt-6">
        <SectionHeader title="Categories" action="See all" onAction={() => navigate("/categories")} />
        <div className="grid grid-cols-4 gap-3">
          {categories.slice(0, 8).map((c) => (
            <button key={c.id} onClick={() => navigate(`/search?cat=${c.id}`)} className="flex flex-col items-center gap-1.5">
              <span className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-2xl">{c.icon}</span>
              <span className="text-[10px] text-center leading-tight text-gray-600 font-medium">{c.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* top rated */}
      <div className="px-5 mt-7">
        <SectionHeader title="Top Rated Professionals" action="See all" onAction={() => navigate("/search")} />
        <div className="space-y-3">
          {topRated.map((p) => (
            <button key={p.id} onClick={() => navigate(`/provider/${p.id}`)}
              className="w-full bg-white rounded-2xl p-3 flex items-center gap-3 shadow-sm active:scale-[.99] text-left">
              <Avatar name={p.name} grad={p.grad} size={52} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-ink text-sm truncate">{p.name}</span>
                  {p.verified && <VerifiedBadge small />}
                </div>
                <p className="text-xs text-gray-400">{p.categoryLabel} · {p.location.split(",")[0]}</p>
                <div className="mt-1 flex items-center gap-2">
                  <Stars rating={p.rating} reviews={p.reviews} small />
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-[10px] text-gray-400">from</p>
                <p className="font-bold text-brand text-sm">{naira(p.priceFrom)}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
