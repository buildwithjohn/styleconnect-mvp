import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { professionals, categories, popularSearches, naira } from "../data";
import { Avatar, Stars, VerifiedBadge, TopBar, BottomNav } from "../components/ui";

export default function Search() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const initialCat = params.get("cat") || "all";
  const [cat, setCat] = useState(initialCat);
  const [q, setQ] = useState("");

  const filterCats = [{ id: "all", name: "All", icon: "✨" }, ...categories];

  const results = useMemo(() => {
    return professionals.filter((p) => {
      const matchCat = cat === "all" || p.category === cat;
      const text = (p.name + p.categoryLabel + p.location + p.services.map((s) => s.name).join(" ")).toLowerCase();
      const matchQ = !q.trim() || text.includes(q.toLowerCase());
      return matchCat && matchQ;
    });
  }, [cat, q]);

  return (
    <div className="min-h-full pb-20 bg-mist">
      <TopBar title="Search" onBack={() => navigate("/home")} />

      <div className="px-5 pt-4">
        <div className="bg-white rounded-2xl px-4 py-3 flex items-center gap-3 shadow-sm">
          <span className="text-gray-400">🔍</span>
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)}
            placeholder="Search services, stylists in Lagos"
            className="flex-1 text-sm outline-none bg-transparent" />
          {q && <button onClick={() => setQ("")} className="text-gray-300 text-lg">×</button>}
        </div>

        {!q && (
          <div className="mt-4">
            <p className="text-xs font-semibold text-gray-500 mb-2">Popular searches</p>
            <div className="flex flex-wrap gap-2">
              {popularSearches.map((s) => (
                <button key={s} onClick={() => setQ(s)}
                  className="text-xs bg-white border border-gray-200 rounded-full px-3 py-1.5 text-gray-600">{s}</button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* category chips */}
      <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar px-5">
        {filterCats.map((c) => (
          <button key={c.id} onClick={() => setCat(c.id)}
            className={`shrink-0 text-xs font-semibold rounded-full px-3.5 py-2 transition ${
              cat === c.id ? "bg-brand text-white shadow" : "bg-white text-gray-600 border border-gray-200"
            }`}>
            {c.icon} {c.name}
          </button>
        ))}
      </div>

      {/* results */}
      <div className="px-5 mt-4">
        <p className="text-xs text-gray-400 mb-3">{results.length} professional{results.length !== 1 && "s"} found</p>
        <div className="space-y-3">
          {results.map((p) => (
            <button key={p.id} onClick={() => navigate(`/provider/${p.id}`)}
              className="w-full bg-white rounded-2xl p-3 flex items-center gap-3 shadow-sm active:scale-[.99] text-left">
              <Avatar name={p.name} grad={p.grad} size={54} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-ink text-sm truncate">{p.name}</span>
                  {p.verified && <VerifiedBadge small />}
                </div>
                <p className="text-xs text-gray-400">{p.categoryLabel} · {p.location.split(",")[0]}</p>
                <div className="mt-1 flex items-center gap-2">
                  <Stars rating={p.rating} reviews={p.reviews} small />
                  {p.sameDay && <span className="text-[9px] bg-mist text-brand font-semibold rounded-full px-2 py-0.5">Same-day</span>}
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-[10px] text-gray-400">from</p>
                <p className="font-bold text-brand text-sm">{naira(p.priceFrom)}</p>
              </div>
            </button>
          ))}
          {results.length === 0 && (
            <div className="text-center text-gray-400 text-sm py-12">No matches. Try another category or keyword.</div>
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
