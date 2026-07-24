import { BrowserRouter, Routes, Route } from "react-router-dom";
import { StoreProvider } from "./store";
import { Logo } from "./components/ui";

import Splash from "./screens/Splash";
import Onboarding from "./screens/Onboarding";
import Auth from "./screens/Auth";
import Home from "./screens/Home";
import Categories from "./screens/Categories";
import Search from "./screens/Search";
import Provider from "./screens/Provider";
import Booking from "./screens/Booking";
import Payment from "./screens/Payment";
import Confirmation from "./screens/Confirmation";
import Bookings from "./screens/Bookings";
import Messages from "./screens/Messages";
import Chat from "./screens/Chat";
import Profile from "./screens/Profile";
import ProviderDashboard from "./screens/ProviderDashboard";

function PhoneFrame({ children }) {
  return (
    <div className="min-h-full w-full flex flex-col items-center justify-center py-6 px-4 gap-5">
      <div className="hidden sm:flex flex-col items-center gap-1 text-center">
        <Logo size={30} />
        <p className="text-sm text-gray-500">Connect. Style. Shine. — live MVP prototype</p>
      </div>

      <div
        className="relative bg-black rounded-[44px] p-[10px] shadow-2xl shrink-0"
        style={{ width: 390, maxWidth: "100%" }}
      >
        <div className="absolute top-[10px] left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-30" />
        <div
          className="relative bg-mist rounded-[36px] overflow-hidden"
          style={{ height: 800, maxHeight: "82vh" }}
        >
          <div className="absolute inset-0 overflow-y-auto no-scrollbar">{children}</div>
        </div>
      </div>

      <p className="hidden sm:block text-xs text-gray-400">
        Tip: Splash → Sign in → Book a professional → Pay → Confirm
      </p>
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <PhoneFrame>
          <Routes>
            <Route path="/" element={<Splash />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/home" element={<Home />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/search" element={<Search />} />
            <Route path="/provider/:id" element={<Provider />} />
            <Route path="/booking/:id" element={<Booking />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/confirmation" element={<Confirmation />} />
            <Route path="/bookings" element={<Bookings />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/chat/:id" element={<Chat />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/provider-dashboard" element={<ProviderDashboard />} />
          </Routes>
        </PhoneFrame>
      </BrowserRouter>
    </StoreProvider>
  );
}
