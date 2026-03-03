import { useState } from 'react';

interface HomePageProps {
  onNavigate: (module: string) => void;
}

const MODULES = [
  {
    id: 'tron-bong',
    icon: '🌿',
    label: 'Trộn Bông',
    color: '#34d399',
    gradient: 'linear-gradient(135deg, #059669, #34d399)',
    shadow: 'rgba(52, 211, 153, 0.3)',
    available: false,
  },
  {
    id: 'xu-ly',
    icon: '⚙️',
    label: 'Xử Lý',
    color: '#60a5fa',
    gradient: 'linear-gradient(135deg, #3b82f6, #60a5fa)',
    shadow: 'rgba(96, 165, 250, 0.3)',
    available: false,
  },
  {
    id: 'chai',
    icon: '🔄',
    label: 'Chải',
    color: '#c084fc',
    gradient: 'linear-gradient(135deg, #7c3aed, #c084fc)',
    shadow: 'rgba(192, 132, 252, 0.3)',
    available: true,
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="home-page">
      {/* Animated background particles */}
      <div className="home-particles">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="home-particle" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${6 + Math.random() * 8}s`,
            width: `${2 + Math.random() * 4}px`,
            height: `${2 + Math.random() * 4}px`,
          }} />
        ))}
      </div>

      <div className="home-content">
        {/* Hero Section */}
        <div className="home-hero">
          <div className="home-logo-wrapper">
            <div className="home-logo">
              <span className="home-logo-text">C</span>
            </div>
            <div className="home-logo-ring" />
          </div>
          <h1 className="home-title">Hệ Thống Quản Lý Sản Xuất</h1>
          <p className="home-subtitle">
            Giám sát và quản lý toàn bộ quy trình sản xuất
          </p>
        </div>

        {/* Module Cards — compact */}
        <div className="home-modules">
          {MODULES.map((mod, idx) => (
            <div
              key={mod.id}
              className={`home-module-card ${hoveredId === mod.id ? 'hovered' : ''} ${!mod.available ? 'disabled' : ''}`}
              onMouseEnter={() => setHoveredId(mod.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => mod.available && onNavigate(mod.id)}
              style={{
                '--mod-color': mod.color,
                '--mod-gradient': mod.gradient,
                '--mod-shadow': mod.shadow,
                animationDelay: `${idx * 0.15}s`,
              } as React.CSSProperties}
            >
              {/* Icon + Label */}
              <div className="home-card-icon">
                <span>{mod.icon}</span>
              </div>
              <h2 className="home-card-title">{mod.label}</h2>

              {/* Arrow for available modules */}
              {mod.available && (
                <div className="home-card-enter">
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer info */}
        <div className="home-footer">
          <p>Phiên bản 1.0 — Hệ thống Giám sát Sản xuất Thông minh</p>
        </div>
      </div>
    </div>
  );
}
