import { useState, useRef, useEffect } from "react";

// ─── DATA ───────────────────────────────────────────────────────────────────

const productsNav = [
  { label: "Quotemind", key: "quotemind" },
  { label: "Drag to Dynamics", key: "drag" },
  { label: "E-Invoicing", key: "einvoicing" },
  { label: "Smartclient", key: "smartclient" },
  { label: "Sharpchat", key: "sharpchat" },
  { label: "Visionmind", key: "visionmind" },
];

const productsData = {
  quotemind: {
    title: "Our Products",
    items: [
      { icon: "💬", title: "Quotemind", desc: "AI quoting automation" },
      { icon: "🔄", title: "Drag to Dynamics", desc: "Move data into Dynamics" },
      { icon: "🧾", title: "E-Invoicing", desc: "Fast invoice compliance" },
      { icon: "🖥️", title: "Smartclient", desc: "Modern client portal" },
      { icon: "🤖", title: "Sharpchat", desc: "Chat AI for support" },
      { icon: "👁️", title: "Visionmind", desc: "AI-powered image insights" },
    ],
  },
  drag: {
    title: "Our Products",
    items: [
      { icon: "🔄", title: "Drag & Drop Migration", desc: "Seamlessly move data into Microsoft Dynamics 365" },
      { icon: "🔗", title: "Live Sync", desc: "Real-time synchronization between your existing systems and Dynamics" },
    ],
  },
  einvoicing: {
    title: "Our Products",
    items: [
      { icon: "🧾", title: "GST E-Invoicing", desc: "Compliant e-invoicing integrated with your ERP system" },
      { icon: "⚡", title: "Auto Reconciliation", desc: "Automatically match invoices and payments without manual effort" },
    ],
  },
  smartclient: {
    title: "Our Products",
    items: [
      { icon: "🖥️", title: "Client Portal", desc: "A branded self-service portal for your customers" },
      { icon: "📊", title: "Smart Reports", desc: "Insightful dashboards accessible to every client" },
    ],
  },
  sharpchat: {
    title: "Our Products",
    items: [
      { icon: "🤖", title: "AI Chat Assistant", desc: "24/7 intelligent support bot for your business queries" },
      { icon: "📱", title: "Omni-Channel", desc: "Connect on WhatsApp, Web, and Teams from one platform" },
    ],
  },
  visionmind: {
    title: "Our Products",
    items: [
      { icon: "👁️", title: "Visual Intelligence", desc: "Extract actionable data from images and documents with AI" },
      { icon: "🧠", title: "Predictive Insights", desc: "Forecast trends using computer vision and ML models" },
    ],
  },
};

const servicesNav = [
  { label: "Enterprise Solution", key: "enterprise" },
  { label: "CRM", key: "crm" },
  { label: "Advanced Analytics", key: "analytics" },
  { label: "Business Intelligence", key: "bi" },
  { label: "Staff Augmentation", key: "staff" },
];

const servicesData = {
  enterprise: {
    title: "Our Services",
    items: [
      { icon: "🏢", title: "Enterprise Solutions", desc: "End-to-end solutions tailored for large-scale operations" },
      { icon: "🔗", title: "System Integration", desc: "Seamlessly connect your enterprise systems and workflows" },
      { icon: "☁️", title: "Cloud Migration", desc: "Modernize your infrastructure with secure cloud transitions" },
    ],
  },
  crm: {
    title: "Our Services",
    items: [
      { icon: "🤝", title: "Customer Management", desc: "Centralize and optimize all customer interactions" },
      { icon: "📊", title: "Sales Pipeline", desc: "Streamline your sales process from lead to close" },
      { icon: "📧", title: "Marketing Automation", desc: "Automate campaigns and nurture leads at scale" },
    ],
  },
  analytics: {
    title: "Our Services",
    items: [
      { icon: "📈", title: "Predictive Analytics", desc: "Forecast trends and outcomes with AI-powered models" },
      { icon: "🔍", title: "Data Exploration", desc: "Uncover hidden patterns in your complex datasets" },
      { icon: "⚡", title: "Real-time Insights", desc: "Monitor and respond to live data streams instantly" },
    ],
  },
  bi: {
    title: "Our Services",
    items: [
      { icon: "📉", title: "Interactive Dashboards", desc: "Visual command centers for your business metrics" },
      { icon: "📋", title: "Reporting Suite", desc: "Automated, scheduled, and on-demand business reports" },
      { icon: "🧠", title: "Decision Intelligence", desc: "Data-backed frameworks to guide strategic decisions" },
    ],
  },
  staff: {
    title: "Our Services",
    items: [
      { icon: "👥", title: "Resource Capabilities", desc: "Skilled professionals to strengthen your internal teams" },
      { icon: "🏭", title: "Industry Verticals", desc: "Specialized talent across multiple industries" },
      { icon: "🚀", title: "Rapid Onboarding", desc: "Pre-vetted experts ready to contribute from day one" },
    ],
  },
};

function MegaDropdown({ data, navItems, defaultKey }) {
  const [activeKey, setActiveKey] = useState(
    defaultKey || (navItems && navItems[0] && navItems[0].key) || Object.keys(data)[0]
  );
  const activeData = data[activeKey] || Object.values(data)[0];

  return (
    <div style={s.megaWrapper}>
      <div style={s.contentPanel}>
        <div style={s.tabRow}>
          {navItems?.map((item) => (
            <button
              key={item.key}
              style={{
                ...s.tabButton,
                ...(activeKey === item.key ? s.tabButtonActive : {}),
              }}
              onClick={() => setActiveKey(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div style={s.contentHeader}>
          <div style={s.headerLine} />
          <h2 style={s.contentTitle}>{activeData.title}</h2>
        </div>

        <div style={s.servicesGrid}>
          {activeData.items.map((item, i) => (
            <div
              key={`${item.title}-${i}`}
              style={{ ...s.serviceCard, animationDelay: `${i * 60}ms` }}
              className="card-animate"
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow =
                  "0 8px 32px rgba(59,130,246,0.13)";
                e.currentTarget.style.borderColor = "rgba(59,130,246,0.35)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 2px 12px rgba(0,0,0,0.06)";
                e.currentTarget.style.borderColor =
                  "rgba(226,232,240,0.8)";
              }}
            >
              <div style={s.iconWrap}>
                <span style={s.serviceIcon}>{item.icon}</span>
              </div>
              <div style={s.serviceText}>
                <p style={s.serviceTitle}>{item.title}</p>
                <p style={s.serviceDesc}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={s.talkBtn}>
          <button style={s.ctaButton}>
            Talk to an Expert <span style={s.ctaArrow}>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function ServiceMegaDropdown({ data, navItems, defaultKey }) {
  const [activeKey, setActiveKey] = useState(
    defaultKey || (navItems && navItems[0] && navItems[0].key) || Object.keys(data)[0]
  );
  const activeData = data[activeKey] || Object.values(data)[0];

  return (
    <div style={s.megaWrapper}>
      <div style={s.serviceDropdownGrid}>
        <div style={s.sidebar}>
          <p style={s.sidebarLabel}>Our Services</p>
          {navItems.map((item) => (
            <button
              key={item.key}
              style={{
                ...s.sidebarButton,
                ...(activeKey === item.key ? s.sidebarButtonActive : {}),
              }}
              onMouseEnter={() => setActiveKey(item.key)}
              onClick={() => setActiveKey(item.key)}
            >
              <span>{item.label}</span>
              <span
                style={{
                  ...s.sidebarArrow,
                  ...(activeKey === item.key ? s.sidebarArrowActive : {}),
                }}
              >
                ›
              </span>
            </button>
          ))}
        </div>

        <div style={s.panel}>
          <div style={s.contentHeader}>
            <div style={s.headerLine} />
            <h2 style={s.contentTitle}>{activeData.title}</h2>
          </div>

          <div style={s.servicesGrid}>
            {activeData.items.map((item, i) => (
              <div
                key={`${item.title}-${i}`}
                style={{ ...s.serviceCard, animationDelay: `${i * 60}ms` }}
                className="card-animate"
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.boxShadow =
                    "0 8px 32px rgba(59,130,246,0.13)";
                  e.currentTarget.style.borderColor = "rgba(59,130,246,0.35)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 2px 12px rgba(0,0,0,0.06)";
                  e.currentTarget.style.borderColor =
                    "rgba(226,232,240,0.8)";
                }}
              >
                <div style={s.iconWrap}>
                  <span style={s.serviceIcon}>{item.icon}</span>
                </div>
                <div style={s.serviceText}>
                  <p style={s.serviceTitle}>{item.title}</p>
                  <p style={s.serviceDesc}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={s.talkBtn}>
            <button style={s.ctaButton}>
              Talk to an Expert <span style={s.ctaArrow}>→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavDropdownItem({ label, navItems, data, defaultKey }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} style={s.navItemWrapper}>
      <button
        style={{ ...s.navBtn, ...(open ? s.navBtnActive : {}) }}
        onClick={() => setOpen((v) => !v)}
      >
        {label}
        <span style={{ ...s.chevron, ...(open ? s.chevronOpen : {}) }}>
          ⌄
        </span>
      </button>

      {open && (
        <div style={s.dropdownPopover}>
          {label === "Services" ? (
            <ServiceMegaDropdown data={data} navItems={navItems} defaultKey={defaultKey} />
          ) : (
            <MegaDropdown data={data} navItems={navItems} defaultKey={defaultKey} />
          )}
        </div>
      )}
    </div>
  );
}

export default function SharpsysNavbar() {
  return (
    <div style={s.page}>
      <style>{css}</style>

      <nav style={s.navbar}>
        {/* Logo */}
        <a href="https://sharpsys.com" target="_blank" rel="noreferrer" style={s.logo}>
          <span style={s.logoText}>Sharpsys</span>
        </a>

        {/* Nav items */}
        <div style={s.navCenter}>
          <NavDropdownItem
            label="Services"
            navItems={servicesNav}
            data={servicesData}
            defaultKey="enterprise"
          />
          <NavDropdownItem
            label="Products"
            navItems={productsNav}
            data={productsData}
            defaultKey="quotemind"
          />
          <NavDropdownItem
            label="Resources"
            navItems={[
              { label: "Blog", key: "blog" },
              { label: "Case Studies", key: "cases" },
              { label: "Whitepapers", key: "white" },
            ]}
            data={{
              blog:  { title: "Resources", items: [{ icon: "✍️", title: "Blog & Articles", desc: "Insights, trends and best practices from our experts" }] },
              cases: { title: "Resources", items: [{ icon: "📁", title: "Case Studies", desc: "Real-world success stories from our clients" }] },
              white: { title: "Resources", items: [{ icon: "📄", title: "Whitepapers", desc: "In-depth research and strategic frameworks" }] },
            }}
            defaultKey="blog"
          />
          <NavDropdownItem
            label="Company"
            navItems={[
              { label: "About Us",  key: "about" },
              { label: "Careers",   key: "careers" },
              { label: "Partners",  key: "partners" },
            ]}
            data={{
              about:   { title: "Company", items: [{ icon: "🌐", title: "About Sharpsys", desc: "Our story, mission, and the team behind it all" }] },
              careers: { title: "Company", items: [{ icon: "🎯", title: "Careers", desc: "Join us and build the future of business software" }] },
              partners:{ title: "Company", items: [{ icon: "🤝", title: "Partners", desc: "Collaborate with us to expand your reach" }] },
            }}
            defaultKey="about"
          />
        </div>

        {/* CTA buttons */}
        <div style={s.navRight}>
          <button style={s.loginBtn}>Login</button>
          <button style={s.scheduleBtn}>Schedule a Call</button>
        </div>
      </nav>
    </div>
  );
}

const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Sora:wght@600;700&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  @keyframes fadeSlideDown {
    from { opacity: 0; transform: translateY(-8px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes cardIn {
    from { opacity: 0; transform: translateX(10px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  .card-animate {
    animation: cardIn 0.28s ease both;
    transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  }
`;

const s = {
  page: {
    fontFamily: "'DM Sans', sans-serif",
    background: "#f0f4ff",
  },

  navbar: {
    width: "100%",
    background: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    padding: "0 32px",
    height: 64,
    boxShadow: "0 1px 0 rgba(0,0,0,0.08)",
    position: "relative",
    zIndex: 100,
  },
  logo: { display: "flex", alignItems: "center" },
  logoText: {
    fontFamily: "'Sora', sans-serif",
    fontSize: 20,
    fontWeight: 700,
    color: "#0f172a",
    letterSpacing: "-0.01em",
  },
  navCenter: { display: "flex", alignItems: "center", gap: 4, marginLeft: 24 },
  navRight:  { display: "flex", alignItems: "center", gap: 10, marginLeft: "auto" },

  navItemWrapper: { position: "relative" },
  navBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: 5,
    padding: "8px 10px",
    background: "transparent",
    border: "none",
    borderRadius: 0,
    fontSize: 15,
    fontWeight: 500,
    color: "#334155",
    cursor: "pointer",
    fontFamily: "'DM Sans', sans-serif",
    transition: "color 0.15s, transform 0.15s",
  },
  navBtnActive: {
    color: "#3b82f6",
    transform: "translateY(-1px)",
  },
  chevron: {
    fontSize: 14,
    lineHeight: 1,
    transition: "transform 0.2s",
    display: "inline-block",
    marginTop: 1,
  },
  chevronOpen: { transform: "rotate(180deg)" },

  loginBtn: {
    padding: "8px 20px",
    borderRadius: 8,
    border: "none",
    background: "#e2e8f0",
    color: "#0f172a",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "'DM Sans', sans-serif",
  },
  scheduleBtn: {
    padding: "8px 20px",
    borderRadius: 8,
    border: "none",
    background: "#ef4444",
    color: "#fff",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "'DM Sans', sans-serif",
  },

  dropdownPopover: {
    position: "absolute",
    top: "calc(100% + 10px)",
    left: 0,
    zIndex: 200,
    borderRadius: 16,
    overflow: "hidden",
    boxShadow: "0 12px 48px rgba(15,23,42,0.14)",
    border: "1px solid rgba(226,232,240,0.9)",
    background: "#fff",
    animation: "fadeSlideDown 0.22s ease both",
    minWidth: 1140,
    width: 1140,
  },

  megaWrapper: { width: "100%" },

  serviceDropdownGrid: {
    display: "flex",
    width: "100%",
    minHeight: 420,
  },

  sidebar: {
    width: 260,
    background: "#f8fafc",
    borderRight: "1px solid rgba(226,232,240,0.9)",
    display: "flex",
    flexDirection: "column",
    gap: 8,
    padding: 24,
  },
  sidebarLabel: {
    margin: 0,
    color: "#64748b",
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: "0.16em",
    textTransform: "uppercase",
    marginBottom: 12,
  },
  sidebarButton: {
    all: "unset",
    cursor: "pointer",
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    padding: "14px 12px",
    borderRadius: 12,
    background: "transparent",
    color: "#475569",
    fontSize: 14,
    fontWeight: 500,
    textAlign: "left",
    transition: "background 0.18s, color 0.18s, transform 0.18s",
  },
  sidebarButtonActive: {
    background: "#eff6ff",
    color: "#1e40af",
    transform: "translateX(1px)",
  },
  sidebarArrow: {
    fontSize: 14,
    color: "#94a3b8",
  },
  sidebarArrowActive: {
    color: "#1e40af",
  },

  contentPanel: {
    flex: 1,
    width: "100%",
    padding: "28px 32px 24px",
    display: "flex",
    flexDirection: "column",
    gap: 20,
    background: "#fff",
  },
  tabRow: {
    display: "flex",
    gap: 12,
    flexWrap: "wrap",
    marginBottom: 14,
  },
  tabButton: {
    background: "transparent",
    border: "1px solid rgba(148,163,184,0.35)",
    borderRadius: 9999,
    padding: "10px 16px",
    fontSize: 13,
    fontWeight: 600,
    color: "#475569",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  tabButtonActive: {
    background: "#EFF6FF",
    borderColor: "#3B82F6",
    color: "#1D4ED8",
  },
  contentHeader: { display: "flex", alignItems: "center", gap: 14 },
  headerLine: {
    width: 4,
    height: 20,
    borderRadius: 2,
    background: "linear-gradient(180deg, #3b82f6, #6366f1)",
    flexShrink: 0,
  },
  contentTitle: {
    fontFamily: "'Sora', sans-serif",
    fontSize: 20,
    fontWeight: 700,
    color: "#0f172a",
    letterSpacing: "-0.01em",
  },
  servicesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: 16,
  },
  serviceCard: {
    display: "flex",
    alignItems: "flex-start",
    gap: 14,
    padding: "20px 22px",
    minHeight: 120,
    borderRadius: 16,
    border: "1px solid rgba(148,163,184,0.2)",
    background: "#ffffff",
    cursor: "pointer",
    boxShadow: "0 10px 25px rgba(15,23,42,0.08)",
    transition: "transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease",
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 9,
    background: "#fff",
    border: "1px solid rgba(226,232,240,0.9)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  serviceIcon: { fontSize: 18 },
  serviceText: { display: "flex", flexDirection: "column", gap: 3 },
  serviceTitle: { margin: 0, fontSize: 16, fontWeight: 600, color: "#1e293b" },
  serviceDesc:  { margin: 0, fontSize: 14, color: "#475569", lineHeight: 1.7 },

  talkBtn: { display: "flex", justifyContent: "flex-end" },
  ctaButton: {
    display: "flex",
    alignItems: "center",
    gap: 7,
    padding: "9px 20px",
    borderRadius: 8,
    border: "1.5px solid #3b82f6",
    background: "transparent",
    color: "#3b82f6",
    fontSize: 12.5,
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "'DM Sans', sans-serif",
  },
  ctaArrow: { fontSize: 14 },
};
