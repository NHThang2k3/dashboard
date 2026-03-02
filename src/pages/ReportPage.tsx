export const ReportPage = () => (
  <div className="sec">
    <div className="sh"><div className="st">Xuất báo cáo Excel tự động</div></div>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
      {[{t:'Báo cáo Ngày',d:'Sản lượng, lỗi, hiệu suất theo ngày',icon:'📅',f:'daily'},{t:'Báo cáo Tuần',d:'Tổng hợp 7 ngày, so sánh ca',icon:'📆',f:'weekly'},{t:'Báo cáo Tháng',d:'KPI tháng, bảo trì, chi phí',icon:'🗓️',f:'monthly'}].map(r => (
        <div key={r.f} className="cd" style={{ cursor: 'pointer' }}>
          <div className="cd-b" style={{ textAlign: 'center', padding: '24px 16px' }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{r.icon}</div>
            <div style={{ font: '600 13px var(--fs)', color: 'var(--t1)', marginBottom: 4 }}>{r.t}</div>
            <div style={{ font: '400 10px var(--fs)', color: 'var(--t3)', marginBottom: 12 }}>{r.d}</div>
            <button className="fb-btn export" style={{ margin: '0 auto', padding: '6px 16px' }}>📥 Tải Excel</button>
          </div>
        </div>
      ))}
    </div>
  </div>
);
