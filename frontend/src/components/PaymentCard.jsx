import { QRCodeSVG } from 'qrcode.react';
import { useApp } from '../context/AppContext.jsx';
import { upiLink } from '../services/paymentService.js';

export default function PaymentCard() {
  const { upi } = useApp();
  return (
    <div className="card">
      <h3>Scan and pay</h3>
      <div style={{ background: '#fff', padding: 10, display: 'inline-block', borderRadius: 10 }}>
        <QRCodeSVG value={upiLink(upi)} size={170} />
      </div>
      <p style={{ marginTop: 10 }}>UPI ID: <b>{upi.id}</b><br />Payee: <b>{upi.name}</b></p>
    </div>
  );
}
