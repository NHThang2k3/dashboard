import { FilterBar, type FilterProps } from '../components/FilterBar';
import { SHIFT_DATA, STAFF } from '../data';

export const ShiftPage = (props: FilterProps) => {
  const { currentShift, staffFilter } = props;
  const allShifts = [
    { n: 'Ca 1', t: '06:00 — 14:00', d: SHIFT_DATA[1], c: 'var(--ok)', idx: 1, staff: STAFF.filter(s => s.ca.includes(1)) },
    { n: 'Ca 2', t: '14:00 — 22:00', d: SHIFT_DATA[2], c: 'var(--in)', idx: 2, staff: STAFF.filter(s => s.ca.includes(2)) },
    { n: 'Ca 3', t: '22:00 — 06:00', d: SHIFT_DATA[3], c: 'var(--pu)', idx: 3, staff: STAFF.filter(s => s.ca.includes(3)) },
  ];
  const shifts = currentShift > 0 ? allShifts.filter(s => s.idx === currentShift) : allShifts;
  const filteredStaff = staffFilter === 'all' ? STAFF : STAFF.filter(s => s.n === staffFilter);

  return (
    <div>
      <FilterBar {...props} pageId="shift" />
      <div className="sec" style={{ marginTop: 14 }}>
        <div className="sh"><div className="st">Quản lý 3 ca — 7 ngày/tuần</div><div className="tg">{shifts.length} ca hiển thị{staffFilter !== 'all' ? ' · lọc: ' + staffFilter : ''}</div></div>
        <div style={{ display: 'grid', gridTemplateColumns: shifts.length === 1 ? '1fr' : `repeat(${shifts.length},1fr)`, gap: 12 }}>
          {shifts.map(s => {
            const sStaff = staffFilter === 'all' ? s.staff : s.staff.filter(st => st.n === staffFilter);
            return (
              <div key={s.idx} className="cd">
                <div className="cd-h" style={{ borderLeft: '3px solid ' + s.c }}><div className="cd-t">{s.n}</div><div style={{ font: '400 9px var(--fm)', color: 'var(--t3)' }}>{s.t}</div></div>
                <div className="cd-b">
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: 10 }}>
                    <div className="kpm"><div className="kpm-l">Hiệu suất</div><div className="kpm-v" style={{ color: s.c }}>{s.d.eff}%</div></div>
                    <div className="kpm"><div className="kpm-l">Sản lượng</div><div className="kpm-v" style={{ color: 'var(--ac)' }}>{s.d.prod.toLocaleString()} kg</div></div>
                    <div className="kpm"><div className="kpm-l">Malfunction</div><div className="kpm-v" style={{ color: 'var(--ng)' }}>{s.d.mal}</div></div>
                    <div className="kpm"><div className="kpm-l">Warning</div><div className="kpm-v" style={{ color: 'var(--wn)' }}>{s.d.wrn}</div></div>
                  </div>
                  <div style={{ font: '500 9px var(--fs)', color: 'var(--t3)', marginBottom: 6 }}>Nhân sự ({sStaff.length})</div>
                  {sStaff.map(p => (
                    <div key={p.n} className="per">
                      <div className="per-av" style={{ background: p.c }}>{p.n.split(' ').pop()?.[0]}</div>
                      <div style={{ flex: 1 }}><div className="per-n">{p.n}</div><div className="per-r">{p.r}</div></div>
                      <div style={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>{p.m.map(t => <span key={t} className="mtg">{t}</span>)}</div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {staffFilter !== 'all' && (
        <div className="ins"><div className="ins-i">👤</div><div className="ins-b" dangerouslySetInnerHTML={{__html: `Đang xem nhân viên: <strong>${staffFilter}</strong> — ${filteredStaff[0]?.r || ''}, phụ trách máy: ${filteredStaff[0]?.m.join(', ') || '—'}`}}></div></div>
      )}
    </div>
  );
};
