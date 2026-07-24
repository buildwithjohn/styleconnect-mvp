import { useNavigate } from "react-router-dom";
import { categories } from "../data";
import { TopBar, BottomNav } from "../components/ui";

export default function Categories() {
  const navigate = useNavigate();
  return (
    <div className="min-h-full pb-20 bg-mist">
      <TopBar title="Categories" onBack={() => navigate("/home")} />
      <div className="p-5 grid grid-cols-2 gap-4">
        {categories.map((c) => (
          <button key={c.id} onClick={() => navigate(`/search?cat=${c.id}`)}
            className="bg-white rounded-2xl p-4 shadow-sm flex flex-col items-center gap-2 active:scale-[.98]">
            <span className="w-16 h-16 rounded-2xl bg-mist flex items-center justify-center text-3xl">{c.icon}</span>
            <span className="font-semibold text-ink text-sm text-center">{c.name}</span>
            <span className="text-xs text-gray-400">{c.count}+ pros</span>
          </button>
        ))}
      </div>
      <BottomNav />
    </div>
  );
}
