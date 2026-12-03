# RoleReady

Interview preparation marketplace: pick a role, pay ₹10 per set by UPI QR, and practise after an admin verifies the payment.

## Run the frontend
Requires Node.js 18 or newer.

```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in frontend/dist
npm run preview    # serve the production build
```

## Structure
- `frontend/src/pages` – one file per screen (Home, ExploreRoles, RoleDetails, Payment, MyPurchases, Practice, AdminDashboard)
- `frontend/src/components` – Sidebar, JobCard, PaymentCard, QuestionCard
- `frontend/src/data` – categories, job roles, questions (no UI code)
- `frontend/src/services` – payment and question logic
- `frontend/src/context` – in-memory app state
- `frontend/src/styles` – global, layout, components and responsive CSS

## Demo mode
State lives in memory and resets on reload. Use the Admin page to approve a submitted UTR, then open My library to practise.
See `backend/README.md` for the production plan.
