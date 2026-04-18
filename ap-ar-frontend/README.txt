AR/AP Compass Frontend Starter

What is included:
- React + Vite starter
- Router and sidebar layout
- Pages: Login, Dashboard, Invoices, Invoice Detail, Payments, Customers, Vendors, Reports, Audit Logs, Users, Profile, AI Chat
- Axios API layer with placeholder endpoints
- Mock fallback data so the UI still renders before backend wiring is complete

What your friend may need to change:
- base URL in src/api/client.js
- endpoint names in src/api/services.js
- response field names from backend
- auth token field name in LoginPage.jsx
- invoice/payment/customer/vendor schema names

Suggested install:
1. npm install
2. npm run dev
3. set VITE_API_BASE_URL in .env if needed


Branding added:
- public/logo-ar-ap-compass.png
- Sidebar, topbar, login page, and browser tab title/favicon updated to AR/AP Compass
