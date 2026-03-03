import { useState } from 'react';

interface HomePageProps {
  onNavigate: (module: string) => void;
}

const MODULES = [
  {
    id: 'tron-bong',
    icon: '🌿',
    label: 'Trộn Bông',
    desc: 'Quản lý quy trình trộn bông, theo dõi tỉ lệ phối trộn và chất lượng nguyên liệu đầu vào.',
    color: '#34d399',
    gradient: 'linear-gradient(135deg, #059669, #34d399)',
    shadow: 'rgba(52, 211, 153, 0.3)',
    status: 'Đang phát triển',
    statusColor: '#fbbf24',
    available: false,
  },
  {
    id: 'xu-ly',
    icon: '⚙️',
    label: 'Xử Lý',
    desc: 'Giám sát các công đoạn xử lý sợi, kiểm soát nhiệt độ, áp suất và thông số kỹ thuật.',
    color: '#60a5fa',
    gradient: 'linear-gradient(135deg, #3b82f6, #60a5fa)',
    shadow: 'rgba(96, 165, 250, 0.3)',
    status: 'Đang phát triển',
    statusColor: '#fbbf24',
    available: false,
  },
  {
    id: 'chai',
    icon: '🔄',
    label: 'Chải',
    desc: 'Theo dõi hiệu suất máy chải, quản lý ca làm việc, tải dữ liệu và xuất báo cáo vận hành.',
    color: '#c084fc',
    gradient: 'linear-gradient(135deg, #7c3aed, #c084fc)',
    shadow: 'rgba(192, 132, 252, 0.3)',
    status: 'Hoạt động',
    statusColor: '#34d399',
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
            Giám sát và quản lý toàn bộ quy trình sản xuất — từ trộn bông, xử lý đến chải sợi
          </p>
        </div>

        {/* Module Cards */}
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
              {/* Glow effect */}
              <div className="home-card-glow" />

              {/* Card header with icon */}
              <div className="home-card-header">
                <div className="home-card-icon">
                  <span>{mod.icon}</span>
                </div>
                <div className="home-card-status" style={{
                  color: mod.statusColor,
                  background: `${mod.statusColor}15`,
                  borderColor: `${mod.statusColor}30`,
                }}>
                  <span className="home-status-dot" style={{ background: mod.statusColor }} />
                  {mod.status}
                </div>
              </div>

              {/* Card body */}
              <div className="home-card-body">
                <h2 className="home-card-title">{mod.label}</h2>
                <p className="home-card-desc">{mod.desc}</p>
              </div>

              {/* Card footer */}
              <div className="home-card-footer">
                {mod.available ? (
                  <div className="home-card-enter">
                    <span>Truy cập</span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                ) : (
                  <div className="home-card-coming">Sắp ra mắt</div>
                )}
              </div>

              {/* Decorative corner lines */}
              <div className="home-card-corner-tl" />
              <div className="home-card-corner-br" />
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
