import { M, STAFF } from '../data';

export interface FilterProps {
  currentShift: number;
  setCurrentShift: (s: number) => void;
  selectedMachines: Set<number>;
  setSelectedMachines: (s: Set<number>) => void;
  logSevFilter: string;
  setLogSevFilter: (s: string) => void;
  staffFilter: string;
  setStaffFilter: (s: string) => void;
}

interface Props extends FilterProps {
  pageId: string;
}

export const FilterBar = ({
  pageId, currentShift, setCurrentShift, selectedMachines, setSelectedMachines,
  logSevFilter, setLogSevFilter, staffFilter, setStaffFilter
}: Props) => {
  const sDots = ['var(--t3)', 'var(--ok)', 'var(--in)', 'var(--pu)'];
  const sLbls = ['Tất cả', 'Ca 1 06-14h', 'Ca 2 14-22h', 'Ca 3 22-06h'];
  const scM = { run: 'sr', err: 'se', warn: 'sw', mnt: 'sm', off: 'so' };

  return (
    <div className="ov-filter">
      <div className="ov-f-row">
        <span className="fb-icon">📅</span>
        <div className="fb-group"><span className="fb-label">Từ</span><input type="date" className="fb-input" defaultValue="2026-02-27" /></div>
        <div className="fb-group"><span className="fb-label">Đến</span><input type="date" className="fb-input" defaultValue="2026-02-28" /></div>
        <div className="fb-sep"></div>
        <span className="fb-icon">🕐</span>
        <div className="shift-pills">
          {[0, 1, 2, 3].map(i => (
            <button key={i} className={`sp${currentShift === i ? ' on' : ''}`} onClick={() => setCurrentShift(i)}>
              <span className="sp-dot" style={{ background: sDots[i] }}></span>{sLbls[i]}
            </button>
          ))}
        </div>
        <div className="fb-sep"></div>
        <button className="fb-btn primary" onClick={() => {}}>🔍 Lọc</button>
        <button className="fb-btn" onClick={() => {
          setCurrentShift(1);
          setSelectedMachines(new Set(M.map((_, i) => i)));
          setLogSevFilter('all');
          setStaffFilter('all');
        }}>↻ Reset</button>
        <div style={{ flex: 1 }}></div>
        <button className="fb-btn export">📥 Excel</button>
      </div>

      <div className="ov-f-row">
        <span className="fb-icon">🏭</span><span className="fb-label">Máy</span>
        <div className="machine-pills">
          <button className={`mp${selectedMachines.size === M.length ? ' on' : ''}`} onClick={() => setSelectedMachines(new Set(M.map((_, i) => i)))}>✦ Tất cả</button>
          {M.map((m, i) => {
            const on = selectedMachines.has(i);
            return (
              <button key={i} className={`mp${on ? ' on s-' + m.s : ''}`} onClick={() => {
                const s = new Set(selectedMachines);
                if (on && s.size > 1) s.delete(i);
                else s.add(i);
                setSelectedMachines(s);
              }}>
                <span className={`mp-dot ${scM[m.s as keyof typeof scM]}`}></span>{m.sh}
              </button>
            );
          })}
        </div>

        {pageId === 'log' && (
          <>
            <div className="fb-sep"></div><span className="fb-label">Mức độ</span>
            <div className="shift-pills">
              {[{id:'all',l:'Tất cả',c:'var(--t3)'},{id:'c',l:'Lỗi',c:'var(--ng)'},{id:'w',l:'Cảnh báo',c:'var(--wn)'},{id:'i',l:'Thông tin',c:'var(--in)'}].map(f => (
                <button key={f.id} className={`sp${logSevFilter === f.id ? ' on' : ''}`} onClick={() => setLogSevFilter(f.id)}>
                  <span className="sp-dot" style={{ background: f.c }}></span>{f.l}
                </button>
              ))}
            </div>
          </>
        )}

        {pageId === 'shift' && (
          <>
            <div className="fb-sep"></div><span className="fb-label">Nhân viên</span>
            <select className="fb-select" value={staffFilter} onChange={(e) => setStaffFilter(e.target.value)}>
              <option value="all">Tất cả nhân sự</option>
              {STAFF.map(s => <option key={s.n} value={s.n}>{s.n}</option>)}
            </select>
          </>
        )}

        {selectedMachines.size < M.length && (
          <div style={{ marginLeft: 'auto' }}>
            <span className="fs-tag">🏭 {selectedMachines.size}/{M.length} máy</span>
          </div>
        )}
      </div>
    </div>
  );
};
