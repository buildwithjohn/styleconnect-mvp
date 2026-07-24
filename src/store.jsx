import { createContext, useContext, useEffect, useState } from "react";

const StoreContext = createContext(null);

const load = (key, fallback) => {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
};

export function StoreProvider({ children }) {
  const [user, setUser] = useState(() => load("sc_user", null));
  const [bookings, setBookings] = useState(() => load("sc_bookings", []));
  const [threads, setThreads] = useState(() => load("sc_threads", {}));

  useEffect(() => localStorage.setItem("sc_user", JSON.stringify(user)), [user]);
  useEffect(() => localStorage.setItem("sc_bookings", JSON.stringify(bookings)), [bookings]);
  useEffect(() => localStorage.setItem("sc_threads", JSON.stringify(threads)), [threads]);

  const login = (name) => setUser({ name: name || "Jessica Brown", email: "jessica@styleconnect.ng" });
  const logout = () => setUser(null);

  const addBooking = (booking) => {
    const b = { ...booking, id: "bk_" + Date.now(), status: "Upcoming", createdAt: Date.now() };
    setBookings((prev) => [b, ...prev]);
    return b;
  };

  const sendMessage = (proId, text, from = "me") => {
    setThreads((prev) => {
      const existing = prev[proId] || [];
      return { ...prev, [proId]: [...existing, { text, from, at: Date.now() }] };
    });
  };

  const seedThread = (proId, starter) => {
    setThreads((prev) => {
      if (prev[proId]) return prev;
      return { ...prev, [proId]: starter };
    });
  };

  return (
    <StoreContext.Provider
      value={{ user, login, logout, bookings, addBooking, threads, sendMessage, seedThread }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);
