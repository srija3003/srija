import { useState } from "react";

const navItems = [
  { label: "Enterprise Solution", key: "enterprise" },
  { label: "CRM", key: "crm" },
  { label: "Advanced Analytics", key: "analytics" },
  { label: "Business Intelligence", key: "bi" },
  { label: "Staff Augmentation", key: "staff" },
];

// Edit this data object to customize the section title, cards, and icons.
const servicesData = {
  enterprise: {
    title: "Our Services",
    items: [
      {
        icon: "🏢",
        title: "Enterprise Solutions",
        desc: "End-to-end solutions tailored for large-scale operations",
      },
      {
        icon: "🔗",
        title: "System Integration",
        desc: "Seamlessly connect your enterprise systems and workflows",
      },
      {
        icon: "☁️",
        title: "Cloud Migration",
        desc: "Modernize your infrastructure with secure cloud transitions",
      },
    ],
  },
  crm: {
    title: "Our Services",
    items: [
      {
        icon: "🤝",
        title: "Customer Management",
        desc: "Centralize and optimize all customer interactions",
      },
      {
        icon: "📊",
        title: "Sales Pipeline",
        desc: "Streamline your sales process from lead to close",
      },
      {
        icon: "📧",
        title: "Marketing Automation",
        desc: "Automate campaigns and nurture leads at scale",
      },
    ],
  },
  analytics: {
    title: "Our Services",
    items: [
      {
        icon: "📈",
        title: "Predictive Analytics",
        desc: "Forecast trends and outcomes with AI-powered models",
      },
      {
        icon: "🔍",
        title: "Data Exploration",
        desc: "Uncover hidden patterns in your complex datasets",
      },
      {
        icon: "⚡",
        title: "Real-time Insights",
        desc: "Monitor and respond to live data streams instantly",
      },
    ],
  },
  bi: {
    title: "Our Services",
    items: [
      {
        icon: "📉",
        title: "Interactive Dashboards",
        desc: "Visual command centers for your business metrics",
      },
      {
        icon: "📋",
        title: "Reporting Suite",
        desc: "Automated, scheduled, and on-demand business reports",
      },
      {
        icon: "🧠",
        title: "Decision Intelligence",
        desc: "Data-backed frameworks to guide strategic decisions",
      },
    ],
  },
  staff: {
    title: "Our Services",
    items: [
      {
        icon: "👥",
        title: "Resource Capabilities",
        desc: "Skilled professionals to strengthen your internal teams",
      },
      {
        icon: "🏭",
        title: "Industry Verticals",
        desc: "Specialized talent across multiple industries",
      },
      {
        icon: "🚀",
        title: "Rapid Onboarding",
        desc: "Pre-vetted experts ready to contribute from day one",
      },
    ],
  },
};

export default function ServicesSection() {
  const [activeKey, setActiveKey] = useState("enterprise");

  // Active data displayed in the right panel
  const activeData = servicesData[activeKey] || servicesData.enterprise;

  return (
    <div style={styles.page}>
      <style>{cssAnimations}</style>
      <nav style={styles.navbar}>
        <div style={styles.logo}>
          <span style={styles.logoIcon}>◈</span>
          <span style={styles.logoText}>Nexus</span>
        </div>

        <div style={styles.navLinks}>
          {['Home', 'About', 'Services', 'Contact'].map((link) => (
            <button key={link} type="button" style={styles.navLink}>
              {link}
            </button>
          ))}
        </div>
      </nav>

      <div style={styles.dropdownWrapper}>
        <div style={styles.sidebar}>
          {navItems.map((item) => (
            <button
              key={item.key}
              style={{
                ...styles.sidebarItem,
                ...(activeKey === item.key ? styles.sidebarItemActive : {}),
              }}
              onMouseEnter={() => setActiveKey(item.key)}
              onClick={() => setActiveKey(item.key)}
            >
              <span style={styles.sidebarLabel}>{item.label}</span>
              <span
                style={{
                  ...styles.sidebarArrow,
                  ...(activeKey === item.key ? styles.sidebarArrowActive : {}),
                }}
              >
                ›
              </span>
            </button>
          ))}
        </div>

        <div style={styles.contentPanel}>
          <div style={styles.contentHeader}>
            <div style={styles.headerLine} />
            <h2 style={styles.contentTitle}>{activeData.title}</h2>
          </div>

          <div style={styles.servicesGrid}>
            {activeData.items.map((service, i) => (
              <div
                key={`${activeKey}-${i}`}
                style={{
                  ...styles.serviceCard,
                  animationDelay: `${i * 60}ms`,
                }}
                className="service-card-animate"
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow =
                    '0 8px 32px rgba(59,130,246,0.13)';
                  e.currentTarget.style.borderColor = 'rgba(59,130,246,0.35)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow =
                    '0 2px 12px rgba(0,0,0,0.06)';
                  e.currentTarget.style.borderColor =
                    'rgba(226, 232, 240, 0.8)';
                }}
              >
                <div style={styles.iconWrap}>
                  <span style={styles.serviceIcon}>{service.icon}</span>
                </div>
                <div style={styles.serviceText}>
                  <p style={styles.serviceTitle}>{service.title}</p>
                  <p style={styles.serviceDesc}>{service.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={styles.talkBtn}>
            <button style={styles.ctaButton}>
              Talk to an Expert
              <span style={styles.ctaArrow}>→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const cssAnimations = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Sora:wght@600;700&display=swap');

  @keyframes fadeSlideIn {
    from { opacity: 0; transform: translateX(12px); }
    to   { opacity: 1; transform: translateX(0); }
  }

  .service-card-animate {
    animation: fadeSlideIn 0.3s ease both;
    transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  }
`;

const styles = {
  page: {
    fontFamily: "'DM Sans', sans-serif",
    background: "linear-gradient(135deg, #f0f4ff 0%, #fafbff 100%)",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    paddingTop: 0,
  },
  navbar: {
    width: "100%",
    background: "#0f172a",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 48px",
    height: 60,
    boxShadow: "0 2px 20px rgba(0,0,0,0.18)",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  logoIcon: {
    color: "#3b82f6",
    fontSize: 22,
  },
  logoText: {
    fontFamily: "'Sora', sans-serif",
    color: "#fff",
    fontSize: 20,
    fontWeight: 700,
    letterSpacing: "0.03em",
  },
  navLinks: {
    display: "flex",
    gap: 32,
  },
  navLink: {
    color: "rgba(255,255,255,0.7)",
    textDecoration: "none",
    fontSize: 14,
    fontWeight: 500,
    letterSpacing: "0.02em",
    transition: "color 0.2s",
  },
  dropdownWrapper: {
    display: "flex",
    width: "100%",
    maxWidth: 900,
    marginTop: 32,
    borderRadius: 16,
    overflow: "hidden",
    boxShadow: "0 8px 48px rgba(15,23,42,0.13)",
    background: "#fff",
    border: "1px solid rgba(226,232,240,0.9)",
  },
  sidebar: {
    width: 220,
    background: "#0f172a",
    display: "flex",
    flexDirection: "column",
    padding: "12px 0",
    flexShrink: 0,
  },
  sidebarItem: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "13px 22px",
    border: "none",
    background: "transparent",
    color: "rgba(255,255,255,0.62)",
    fontSize: 13.5,
    fontWeight: 500,
    cursor: "pointer",
    textAlign: "left",
    transition: "background 0.18s, color 0.18s",
    borderLeft: "3px solid transparent",
    fontFamily: "'DM Sans', sans-serif",
    letterSpacing: "0.01em",
  },
  sidebarItemActive: {
    background: "rgba(59,130,246,0.16)",
    color: "#fff",
    borderLeft: "3px solid #3b82f6",
    boxShadow: "0 0 24px rgba(59,130,246,0.12)",
  },
  sidebarLabel: {
    flex: 1,
  },
  sidebarArrow: {
    fontSize: 18,
    color: "rgba(255,255,255,0.3)",
    transition: "color 0.18s, transform 0.18s",
    lineHeight: 1,
  },
  sidebarArrowActive: {
    color: "#3b82f6",
    transform: "translateX(2px)",
  },
  contentPanel: {
    flex: 1,
    padding: "28px 32px 24px",
    display: "flex",
    flexDirection: "column",
    gap: 20,
    background: "#fff",
  },
  contentHeader: {
    display: "flex",
    alignItems: "center",
    gap: 14,
  },
  headerLine: {
    width: 4,
    height: 22,
    borderRadius: 2,
    background: "linear-gradient(180deg, #3b82f6, #6366f1)",
  },
  contentTitle: {
    fontFamily: "'Sora', sans-serif",
    fontSize: 18,
    fontWeight: 700,
    color: "#0f172a",
    margin: 0,
    letterSpacing: "-0.01em",
  },
  servicesGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 14,
  },
  serviceCard: {
    display: "flex",
    alignItems: "flex-start",
    gap: 14,
    padding: "16px 18px",
    borderRadius: 12,
    border: "1px solid rgba(226, 232, 240, 0.8)",
    background: "#fafbff",
    cursor: "pointer",
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 10,
    background: "linear-gradient(135deg, #eff6ff, #e0e7ff)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  serviceIcon: {
    fontSize: 20,
  },
  serviceText: {
    display: "flex",
    flexDirection: "column",
    gap: 3,
  },
  serviceTitle: {
    margin: 0,
    fontSize: 13.5,
    fontWeight: 600,
    color: "#1e293b",
    letterSpacing: "-0.005em",
  },
  serviceDesc: {
    margin: 0,
    fontSize: 12,
    color: "#64748b",
    lineHeight: 1.5,
  },
  talkBtn: {
    display: "flex",
    justifyContent: "flex-end",
  },
  ctaButton: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "10px 22px",
    borderRadius: 8,
    border: "1.5px solid #3b82f6",
    background: "transparent",
    color: "#3b82f6",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "'DM Sans', sans-serif",
    letterSpacing: "0.01em",
    transition: "background 0.18s, color 0.18s",
  },
  ctaArrow: {
    fontSize: 15,
    transition: "transform 0.18s",
  },
};
