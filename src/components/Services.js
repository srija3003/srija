import { useState } from "react";
 
/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const NAV_ITEMS = [
  { id: "enterprise", label: "Enterprise Solution" },
  { id: "crm", label: "CRM" },
  { id: "analytics", label: "Advanced Analytics" },
  { id: "bi", label: "Business Intelligence" },
  { id: "staffing", label: "Staff Augmentation" },
];
 
const SERVICES = {
  enterprise: [
    {
      svg: <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="8" fill="#EDE9FE"/><path d="M18 8L28 14V22L18 28L8 22V14L18 8Z" fill="#7C3AED" opacity="0.8"/><path d="M18 12L24 15.5V22.5L18 26L12 22.5V15.5L18 12Z" fill="#A78BFA"/></svg>,
      name: "Microsoft Dynamics 365 Finance & Operations",
      desc: "All-in-one ERP for supply chain, finance, operations, and production.",
    },
    {
      svg: <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="8" fill="#DBEAFE"/><circle cx="18" cy="18" r="10" fill="#3B82F6" opacity="0.2"/><circle cx="18" cy="18" r="6" fill="#3B82F6" opacity="0.5"/><circle cx="18" cy="18" r="3" fill="#1D4ED8"/></svg>,
      name: "Microsoft Dynamics 365 Business Central",
      desc: "Unified ERP for finance, operations, sales, and customer service.",
    },
    {
      svg: <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="8" fill="#D1FAE5"/><rect x="8" y="14" width="8" height="14" rx="2" fill="#059669"/><rect x="19" y="8" width="8" height="20" rx="2" fill="#34D399"/></svg>,
      name: "Microsoft Power Platform",
      desc: "We deliver tailored, tech-driven solutions.",
    },
  ],
  crm: [
    {
      svg: <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="8" fill="#E0F2FE"/><path d="M18 10C14.13 10 11 13.13 11 17C11 19.38 12.19 21.47 14 22.74V26H22V22.74C23.81 21.47 25 19.38 25 17C25 13.13 21.87 10 18 10Z" fill="#0284C7"/><rect x="15" y="25" width="6" height="2" rx="1" fill="#0284C7"/></svg>,
      name: "Microsoft 365 Customer Engagement",
      desc: "Cloud Solution to boost customer retention.",
    },
    {
      svg: <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="8" fill="#E0F2FE"/><path d="M18 9C13.03 9 9 13.03 9 18C9 22.97 13.03 27 18 27C22.97 27 27 22.97 27 18C27 13.03 22.97 9 18 9Z" fill="#00A1E0"/><path d="M14 18C14 15.79 15.79 14 18 14C20.21 14 22 15.79 22 18C22 20.21 20.21 22 18 22C15.79 22 14 20.21 14 18Z" fill="white" opacity="0.6"/></svg>,
      name: "Salesforce",
      desc: "Centralized platform that integrates data from various departments for CRM.",
    },
  ],
  analytics: [
    {
      svg: <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="8" fill="#FEF3C7"/><circle cx="18" cy="18" r="8" stroke="#D97706" strokeWidth="2" fill="none"/><circle cx="18" cy="18" r="3" fill="#D97706"/><line x1="18" y1="10" x2="18" y2="14" stroke="#D97706" strokeWidth="2"/></svg>,
      name: "Consulting",
      desc: "Expert advice to harness the full potential of your data.",
    },
    {
      svg: <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="8" fill="#ECFDF5"/><circle cx="18" cy="18" r="9" stroke="#10B981" strokeWidth="2" fill="none"/><circle cx="18" cy="18" r="4" fill="#10B981"/><line x1="24" y1="24" x2="28" y2="28" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round"/></svg>,
      name: "Data Analytics",
      desc: "Meaningful insights for data-driven decision making.",
    },
    {
      svg: <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="8" fill="#FEE2E2"/><path d="M10 18H16L19 11L23 25L26 18H10Z" fill="none" stroke="#EF4444" strokeWidth="2" strokeLinejoin="round"/></svg>,
      name: "ETL Migration",
      desc: "Move, transform, and load data with minimal disruption.",
    },
    {
      svg: <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="8" fill="#F0FDF4"/><rect x="9" y="13" width="18" height="11" rx="2" fill="none" stroke="#16A34A" strokeWidth="2"/><path d="M13 13V11M23 13V11" stroke="#16A34A" strokeWidth="2" strokeLinecap="round"/><path d="M14 18H22M14 21H19" stroke="#16A34A" strokeWidth="1.5" strokeLinecap="round"/></svg>,
      name: "Data Migration",
      desc: "Risk-free migration strategies for your archiving and migration needs.",
    },
    {
      svg: <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="8" fill="#EFF6FF"/><rect x="9" y="9" width="18" height="5" rx="2" fill="#2563EB" opacity="0.5"/><rect x="9" y="16" width="18" height="5" rx="2" fill="#2563EB" opacity="0.7"/><rect x="9" y="23" width="18" height="4" rx="2" fill="#2563EB"/></svg>,
      name: "Data Warehousing",
      desc: "Data warehousing services to manage, store, and access large volumes of data.",
    },
    {
      svg: <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="8" fill="#FDF4FF"/><rect x="9" y="20" width="4" height="7" rx="1" fill="#9333EA"/><rect x="16" y="15" width="4" height="12" rx="1" fill="#A855F7"/><rect x="23" y="9" width="4" height="18" rx="1" fill="#C084FC"/><path d="M11 20L18 15L25 9" stroke="#9333EA" strokeWidth="1.5" strokeLinecap="round"/></svg>,
      name: "Machine Learning",
      desc: "Improve performances with machine learning algorithms.",
    },
  ],
  bi: [
    {
      svg: <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="8" fill="#FFF7ED"/><rect x="9" y="22" width="4" height="5" rx="1" fill="#F59E0B"/><rect x="16" y="16" width="4" height="11" rx="1" fill="#FBBF24"/><rect x="23" y="10" width="4" height="17" rx="1" fill="#FCD34D"/></svg>,
      name: "Power BI",
      desc: "Comprehensive Power BI solutions and services for data management and reporting.",
    },
    {
      svg: <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="8" fill="#EFF6FF"/><rect x="9" y="11" width="18" height="14" rx="2" fill="none" stroke="#3B82F6" strokeWidth="2"/><line x1="9" y1="16" x2="27" y2="16" stroke="#3B82F6" strokeWidth="1.5"/><circle cx="14" cy="20" r="2" fill="#3B82F6"/><circle cx="22" cy="19" r="2" fill="#93C5FD"/><circle cx="18" cy="22" r="2" fill="#60A5FA"/></svg>,
      name: "Tableau",
      desc: "Intuitive cloud platform for actionable insights.",
    },
  ],
  staffing: [
    {
      svg: <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="8" fill="#FFF1F2"/><circle cx="18" cy="14" r="4" fill="#F43F5E"/><path d="M10 28C10 23.58 13.58 20 18 20C22.42 20 26 23.58 26 28" stroke="#F43F5E" strokeWidth="2" fill="none" strokeLinecap="round"/><rect x="22" y="21" width="2" height="5" rx="1" fill="#FB7185"/><rect x="20" y="23" width="6" height="2" rx="1" fill="#FB7185"/></svg>,
      name: "Resource Capabilities",
      desc: "Skilled professionals to strengthen your internal teams.",
    },
    {
      svg: <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="8" fill="#F0FDF4"/><circle cx="13" cy="15" r="3" fill="#22C55E"/><circle cx="23" cy="15" r="3" fill="#16A34A"/><path d="M7 27C7 23.69 9.69 21 13 21" stroke="#22C55E" strokeWidth="2" fill="none" strokeLinecap="round"/><path d="M17 27C17 23.69 19.69 21 23 21C26.31 21 29 23.69 29 27" stroke="#16A34A" strokeWidth="2" fill="none" strokeLinecap="round"/></svg>,
      name: "Industry Verticals",
      desc: "Specialized talent across multiple industries.",
    },
  ],
};
 
/* ─────────────────────────────────────────────
   MAIN
───────────────────────────────────────────── */
export default function SharpsysPage() {
  const [activeSection, setActiveSection] = useState("enterprise");
 
  const sectionItems = SERVICES[activeSection];
 
  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans','Segoe UI',sans-serif", background: "#fff", minHeight: "100vh", color: "#111" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
 
        /* ══ SERVICES SECTION ══ */
        .services-section { display: flex; min-height: 520px; }
 
        .sidebar {
          width: 240px; flex-shrink: 0;
          background: #FAFAFA; border-right: 1px solid #F1F3F5;
          padding: 8px 0;
        }
        .sidebar-label {
          font-size: 10px; font-weight: 700; letter-spacing: 0.12em;
          text-transform: uppercase; color: #9CA3AF; padding: 16px 20px 8px;
        }
        .s-nav-item {
          all: unset; cursor: pointer;
          display: flex; align-items: center; justify-content: space-between;
          width: 100%; padding: 12px 20px;
          font-size: 14px; font-weight: 500; color: #555;
          border-left: 3px solid transparent; transition: all 0.15s;
        }
        .s-nav-item:hover { color: #111; background: #F3F4F6; }
        .s-nav-item.active { color: #E8233A; background: #FFF1F2; border-left-color: #E8233A; font-weight: 600; }
        .s-nav-arrow { font-size: 11px; color: #ccc; }
        .s-nav-item.active .s-nav-arrow { color: #E8233A; }
 
        .panel { flex: 1; padding: 36px 40px; background: #fff; }
        .panel-heading {
          font-size: 20px; font-weight: 800; color: #111; margin-bottom: 24px;
        }
        .cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 20px;
        }
        .card {
          display: flex; align-items: flex-start; gap: 16px;
          padding: 20px; border: 1px solid #F1F3F5; border-radius: 12px;
          background: #fff; cursor: pointer; transition: all 0.2s;
          text-decoration: none; color: inherit;
        }
        .card:hover { border-color: #E8233A; box-shadow: 0 4px 20px rgba(232,35,58,0.08); transform: translateY(-2px); }
        .card-icon { flex-shrink: 0; margin-top: 2px; }
        .card-name { font-size: 14px; font-weight: 700; color: #111; margin-bottom: 6px; line-height: 1.35; }
        .card-desc { font-size: 13px; color: #6B7280; line-height: 1.6; }
 
        @media (max-width: 768px) {
          .services-section { flex-direction: column; }
          .sidebar { width: 100%; border-right: none; border-bottom: 1px solid #F1F3F5; }
          .panel { padding: 24px 16px; }
        }
      `}</style>
 
      {/* ══ SERVICES SECTION ══ */}
      <section className="services-section">
        {/* sidebar */}
        <nav className="sidebar">
          <p className="sidebar-label">Our Services</p>
          {NAV_ITEMS.map((n) => (
            <button
              key={n.id}
              className={`s-nav-item ${activeSection === n.id ? "active" : ""}`}
              onClick={() => setActiveSection(n.id)}
            >
              {n.label}
              <span className="s-nav-arrow">›</span>
            </button>
          ))}
        </nav>
 
        {/* panel */}
        <div className="panel">
          <p className="panel-heading">Our Services</p>
          <div className="cards-grid">
            {sectionItems.map((item, i) => (
              <a key={i} className="card" href="#">
                <div className="card-icon">{item.svg}</div>
                <div>
                  <p className="card-name">{item.name}</p>
                  <p className="card-desc">{item.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
