import { useNavigate } from "react-router-dom";
import { professionals } from "../data";
import { Avatar, VerifiedBadge, TopBar, BottomNav } from "../components/ui";
import { useStore } from "../store";

const previews = {
  "zara-beauty": "Perfect! See you then 💜",
  "tolu-adebayo": "I'll send the fabric options shortly.",
  "hair-by-dami": "Thank you so much!",
};

export default function Messages() {
  const navigate = useNavigate();
  const { threads } = useStore();

  // show pros that have an active thread first, then a few suggested
  const active = professionals.filter((p) => threads[p.id]);
  const rest = professionals.filter((p) => !threads[p.id]).slice(0, 3);
  const list = [...active, ...rest];

  return (
    <div className="min-h-full pb-20 bg-white">
      <TopBar title="Messages" onBack={() => navigate("/home")} />
      <div className="divide-y divide-gray-50">
        {list.map((p) => {
          const thread = threads[p.id];
          const last = thread?.[thread.length - 1]?.text || previews[p.id] || "Say hi to book a session!";
          return (
            <button key={p.id} onClick={() => navigate(`/chat/${p.id}`)}
              className="w-full flex items-center gap-3 px-5 py-3.5 text-left active:bg-mist/40">
              <Avatar name={p.name} grad={p.grad} size={52} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-ink text-sm">{p.name}</span>
                  {p.verified && <VerifiedBadge small />}
                </div>
                <p className="text-xs text-gray-400 truncate">{last}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-gray-300">now</p>
                {thread && <span className="inline-block mt-1 w-2 h-2 rounded-full bg-brand" />}
              </div>
            </button>
          );
        })}
      </div>
      <BottomNav />
    </div>
  );
}
