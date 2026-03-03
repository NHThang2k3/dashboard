import { useState, useEffect } from 'react';
import { M } from './data';
import { format } from 'date-fns';
import { OverviewPage } from './pages/OverviewPage';
import { UploadPage } from './pages/UploadPage';
import { LogPage } from './pages/LogPage';
import { ShiftPage } from './pages/ShiftPage';
import { ReportPage } from './pages/ReportPage';
import { HomePage } from './pages/HomePage';
import { DetailOverlay } from './components/DetailOverlay';

const PAGES = [
  {id:'overview',icon:'📊',label:'Tổng quan',title:'Tổng Quan Hiệu Suất Vận Hành',crumb:'Chải → Realtime Overview'},
  {id:'upload',icon:'🔧',label:'Tcon',title:'Dữ Liệu T-CON Report',crumb:'Chải → T-CON Report'},
  {id:'log',icon:'📋',label:'Nhật ký',title:'Nhật Ký Hoạt Động',crumb:'Chải → Activity Log'},
  {id:'shift',icon:'👥',label:'Quản lý Ca',title:'Quản Lý 3 Ca Làm Việc',crumb:'Chải → Shift Management'},
  {id:'report',icon:'📥',label:'Báo cáo',title:'Xuất Báo Cáo',crumb:'Chải → Export'},
];

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [currentView, setCurrentView] = useState<'home' | 'chai'>('home');
  const [page, setPage] = useState('overview');
  const [currentShift, setCurrentShift] = useState(1);
  const [selectedMachines, setSelectedMachines] = useState(new Set(M.map((_, i) => i)));
  const [logSevFilter, setLogSevFilter] = useState('all');
  const [staffFilter, setStaffFilter] = useState('all');

  const [detailIdx, setDetailIdx] = useState<number | null>(null);

  // Time effect
  const [timeStr, setTimeStr] = useState('');
  useEffect(() => {
    const tick = () => setTimeStr(format(new Date(), 'dd/MM/yyyy HH:mm:ss'));
    tick();
    const iv = setInterval(tick, 1000);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const activePageData = PAGES.find(p => p.id === page);

  const filterProps = {
    currentShift,
    setCurrentShift,
    selectedMachines,
    setSelectedMachines,
    logSevFilter,
    setLogSevFilter,
    staffFilter,
    setStaffFilter
  };

  const handleModuleNavigate = (moduleId: string) => {
    if (moduleId === 'chai') {
      setCurrentView('chai');
      setPage('overview');
    }
  };

  const handleBackToHome = () => {
    setCurrentView('home');
  };

  // HOME VIEW
  if (currentView === 'home') {
    return (
      <div className="app-home" data-theme={theme}>
        <div className="home-topbar">
          <div className="home-topbar-left">
            <div className="ck">{timeStr}</div>
          </div>
          <div className="home-topbar-right">
            <button
              id="theme-toggle-home"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="home-theme-btn"
              style={{
                background: theme === 'dark' ? 'rgba(59, 130, 246, 0.1)' : 'rgba(79, 70, 229, 0.1)',
                color: theme === 'dark' ? '#60a5fa' : '#4f46e5',
                border: `1px solid ${theme === 'dark' ? 'rgba(96, 165, 250, 0.2)' : 'rgba(79, 70, 229, 0.2)'}`,
              }}
              title={`Chuyển sang chế độ ${theme === 'dark' ? 'Sáng' : 'Tối'}`}
            >
              <span style={{ fontSize: '16px' }}>{theme === 'dark' ? '☀️' : '🌙'}</span>
              <span style={{ fontSize: '10px' }}>{theme === 'dark' ? 'SÁNG' : 'TỐI'}</span>
            </button>
          </div>
        </div>
        <HomePage onNavigate={handleModuleNavigate} />
      </div>
    );
  }

  // CHAI (DASHBOARD) VIEW
  return (
    <div className="app">
      <header className="topbar">
        <div className="top-l">
          <button className="back-home-btn" onClick={handleBackToHome} title="Về Trang chủ">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M11 4L6 9L11 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <div><div className="tt">{activePageData?.title}</div><div className="tc">{activePageData?.crumb}</div></div>
        </div>
        <div className="top-r">
          <div className="lv">LIVE</div>
          <div className="ck">{timeStr}</div>
        </div>
      </header>

      <aside className="sidebar">
        <div className="s-logo" onClick={handleBackToHome} style={{ cursor: 'pointer' }} title="Về Trang chủ">C</div><div className="s-dv"></div>
        <div className="nvs">
          {PAGES.map(p => (
            <div key={p.id} className={`nv ${page === p.id ? 'on' : ''}`} onClick={() => { setPage(p.id); document.querySelector('.cnt')?.scrollTo(0,0); }}>
              <div className="nv-i">{p.icon}</div>
              <div className="nv-l">{p.label}</div>
            </div>
          ))}
          {/* Theme Toggle Button inside Sidebar */}
          <div style={{ marginTop: 'auto', marginBottom: '16px', display: 'flex', justifyContent: 'center' }}>
            <button
              id="theme-toggle"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              style={{
                background: theme === 'dark' ? 'rgba(59, 130, 246, 0.1)' : 'rgba(79, 70, 229, 0.1)',
                color: theme === 'dark' ? '#60a5fa' : '#4f46e5',
                border: `1px solid ${theme === 'dark' ? 'rgba(96, 165, 250, 0.2)' : 'rgba(79, 70, 229, 0.2)'}`,
                borderRadius: '8px',
                padding: '8px 12px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '12px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                transition: 'all 0.2s ease',
                width: '56px'
              }}
              title={`Chuyển sang chế độ ${theme === 'dark' ? 'Sáng' : 'Tối'}`}
            >
              <span style={{ fontSize: '16px' }}>{theme === 'dark' ? '☀️' : '🌙'}</span>
              <span style={{ fontSize: '9px', textAlign: 'center' }}>{theme === 'dark' ? 'SÁNG' : 'TỐI'}</span>
            </button>
          </div>
        </div>
      </aside>

      <div className="cnt">
        {page === 'overview' && <OverviewPage {...filterProps} setDetailIdx={setDetailIdx} />}
        {page === 'upload' && <UploadPage />}
        {page === 'log' && <LogPage {...filterProps} />}
        {page === 'shift' && <ShiftPage {...filterProps} />}
        {page === 'report' && <ReportPage />}
      </div>

      {detailIdx !== null && (
        <DetailOverlay idx={detailIdx} onClose={() => setDetailIdx(null)} />
      )}
    </div>
  );
}
