import { createContext, useContext, useState, useCallback } from 'react';

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

// Toggles one flag inside { [orderId]: { [questionIndex]: boolean } }
const flip = (setter) => (id, i) =>
  setter((s) => ({ ...s, [id]: { ...s[id], [i]: !(s[id] || {})[i] } }));

// Demo mode: all state lives in memory and resets on reload.
// Replace with Supabase/Firebase calls inside the service files for production.
export function AppProvider({ children }) {
  const [orders, setOrders] = useState([]);
  const [done, setDone] = useState({});
  const [bookmarks, setBookmarks] = useState({});
  const [upi, setUpi] = useState({ id: 'vishaldhuri57@okicici', name: 'Vishal Dhuri', help: 'support@roleready.example' });
  const [toastMsg, setToastMsg] = useState('');
  const toast = useCallback((m) => { setToastMsg(m); setTimeout(() => setToastMsg(''), 2400); }, []);
  const value = { orders, setOrders, done, bookmarks, upi, setUpi, toast, toastMsg, toggleDone: flip(setDone), toggleBookmark: flip(setBookmarks) };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
