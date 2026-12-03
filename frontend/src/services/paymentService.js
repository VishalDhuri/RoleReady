// Payment logic (demo mode). In production, move verification to the backend.
export const PRICE = 10;
export const STATUS = { PENDING: 'Pending Verification', OK: 'Payment Successful', FAILED: 'Payment Failed' };
export const STATUS_CLASS = { [STATUS.PENDING]: 'wait', [STATUS.OK]: 'ok', [STATUS.FAILED]: 'bad' };

export const upiLink = (u) =>
  `upi://pay?pa=${encodeURIComponent(u.id)}&pn=${encodeURIComponent(u.name)}&am=${PRICE}&cu=INR&tn=RoleReady`;

export function validateUtr(utr, orders) {
  if (!/^\d{12}$/.test(utr)) return 'Enter the 12-digit UTR shown in your UPI app after paying.';
  if (orders.some((o) => o.utr === utr)) return 'This UTR was already submitted. Check the number and try again.';
  return '';
}

export const newOrder = (orders, role, set, utr, proof) => ({
  id: orders.length + 1, role, set, utr, proof, st: STATUS.PENDING, date: new Date().toLocaleDateString('en-IN'),
});

export const findOrder = (orders, role, set) =>
  orders.find((o) => o.role === role && o.set === set && o.st !== STATUS.FAILED);

export const reviewOrder = (orders, id, approve) =>
  orders.map((o) => (o.id === id ? { ...o, st: approve ? STATUS.OK : STATUS.FAILED } : o));
