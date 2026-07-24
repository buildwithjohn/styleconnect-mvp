import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { proById } from "../data";
import { Avatar, VerifiedBadge } from "../components/ui";
import { useStore } from "../store";

const autoReplies = [
  "Sure, I'd love to help with that! 💜",
  "Yes, I'm available then. Want me to hold the slot?",
  "My prices are on my profile — tap Book Now whenever you're ready!",
  "Thank you! Looking forward to working with you ✨",
];

export default function Chat() {
  const { id } = useParams();
  const navigate = useNavigate();
  const p = proById(id);
  const { threads, sendMessage, seedThread } = useStore();
  const [text, setText] = useState("");
  const endRef = useRef(null);

  useEffect(() => {
    seedThread(id, [{ text: `Hi! Thanks for reaching out about ${p?.categoryLabel?.toLowerCase() || "my"} services 💜`, from: "them", at: Date.now() }]);
  }, [id]);

  const msgs = threads[id] || [];

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs.length]);

  if (!p) return <div className="p-8 text-center text-gray-500">Not found.</div>;

  const send = () => {
    if (!text.trim()) return;
    const t = text.trim();
    sendMessage(id, t, "me");
    setText("");
    setTimeout(() => {
      sendMessage(id, autoReplies[Math.floor(Math.random() * autoReplies.length)], "them");
    }, 900);
  };

  return (
    <div className="min-h-full flex flex-col bg-mist">
      {/* header */}
      <div className="sticky top-0 z-20 bg-white flex items-center gap-3 px-4 pt-9 pb-3 border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-full bg-mist text-brand text-lg">‹</button>
        <Avatar name={p.name} grad={p.grad} size={40} />
        <div className="flex-1">
          <div className="flex items-center gap-1">
            <span className="font-semibold text-ink text-sm">{p.name}</span>
            {p.verified && <VerifiedBadge small />}
          </div>
          <span className="text-[11px] text-green-500">● Online</span>
        </div>
        <button onClick={() => navigate(`/booking/${p.id}`)} className="text-xs font-semibold bg-brand text-white rounded-full px-3 py-1.5">Book</button>
      </div>

      {/* messages */}
      <div className="flex-1 p-4 space-y-2 overflow-y-auto no-scrollbar">
        {msgs.map((m, i) => (
          <div key={i} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[75%] px-3.5 py-2.5 text-sm rounded-2xl ${
              m.from === "me" ? "bg-brand text-white rounded-br-md" : "bg-white text-ink rounded-bl-md shadow-sm"
            }`}>{m.text}</div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* input */}
      <div className="sticky bottom-0 bg-white border-t border-gray-100 p-3 flex items-center gap-2">
        <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Type a message…"
          className="flex-1 bg-mist rounded-full px-4 py-3 text-sm outline-none" />
        <button onClick={send} className="w-11 h-11 rounded-full bg-brand text-white text-lg shrink-0 active:scale-95">➤</button>
      </div>
    </div>
  );
}
