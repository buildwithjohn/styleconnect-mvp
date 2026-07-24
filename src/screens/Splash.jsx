import { useNavigate } from "react-router-dom";

export default function Splash() {
  const navigate = useNavigate();
  return (
    <div
      className="h-full flex flex-col items-center justify-center text-center px-8 text-white"
      style={{ background: "linear-gradient(160deg, #4C1D95, #6C2BD9 55%, #9F6FF0)" }}
    >
      <div className="pop text-6xl mb-4">✦</div>
      <h1 className="pop text-4xl font-extrabold tracking-tight" style={{ fontFamily: "Poppins, sans-serif", animationDelay: ".05s" }}>
        Style<span className="text-brand-pink">Connect</span>
      </h1>
      <p className="fade-up mt-3 text-white/80" style={{ animationDelay: ".2s" }}>Connect. Style. Shine.</p>

      <p className="fade-up mt-10 text-sm text-white/70 max-w-[240px]" style={{ animationDelay: ".35s" }}>
        Your all-in-one platform to book verified fashion & beauty professionals.
      </p>

      <button
        onClick={() => navigate("/onboarding")}
        className="fade-up mt-8 bg-white text-brand font-semibold rounded-full py-3.5 px-10 shadow-lg active:scale-95"
        style={{ animationDelay: ".45s" }}
      >
        Get Started
      </button>
    </div>
  );
}
