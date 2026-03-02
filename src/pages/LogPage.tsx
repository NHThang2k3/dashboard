import { FilterBar, type FilterProps } from '../components/FilterBar';
import { M, HR } from '../data';
import { HourlyChart } from '../components/HourlyChart';

export const LogPage = (props: FilterProps) => {
  const { selectedMachines, logSevFilter } = props;
  const filteredM = M.filter((_, i) => selectedMachines.has(i));
  let all = filteredM.flatMap(m => m.errs.map(e => ({ ...e, machine: m.sh }))).sort((a, b) => b.t.localeCompare(a.t));
  
  if (logSevFilter !== 'all') all = all.filter(e => e.s === logSevFilter);
  
  const cntC = all.filter(e => e.s === 'c').length;
  const cntW = all.filter(e => e.s === 'w').length;
  const cntI = all.filter(e => e.s === 'i').length;

  return (
    <div>
      <FilterBar {...props} pageId="log" />
      <div className="sec" style={{ marginTop: 14 }}>
        <div className="sh"><div className="st">Nhật ký sự kiện — Tổng hợp</div><div className="tg">{all.length} sự kiện</div></div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginBottom: 14 }}>
          <div className="kpi-box k-ng"><div className="kb-label"><div className="dot" style={{background:'var(--ng)'}}></div>Lỗi nghiêm trọng</div><div className="kb-value v-ng">{cntC}</div></div>
          <div className="kpi-box k-wn"><div className="kb-label"><div className="dot" style={{background:'var(--wn)'}}></div>Cảnh báo</div><div className="kb-value v-wn">{cntW}</div></div>
          <div className="kpi-box k-in"><div className="kb-label"><div className="dot" style={{background:'var(--in)'}}></div>Thông tin</div><div className="kb-value v-in">{cntI}</div></div>
        </div>
        <div className="ins"><div className="ins-i">📋</div><div className="ins-b" dangerouslySetInnerHTML={{__html: `${logSevFilter==='all'?'Nhật ký tổng hợp từ tất cả máy.':logSevFilter==='c'?'Đang lọc: <span class="bad">chỉ lỗi nghiêm trọng</span>.':logSevFilter==='w'?'Đang lọc: <span class="hl">chỉ cảnh báo</span>.':'Đang lọc: chỉ thông tin.'} ${selectedMachines.size<M.length?' Đã lọc <span class="hl">'+selectedMachines.size+'/'+M.length+' máy</span>.':''} <span class="bad">IDF Đứt cúi</span> là lỗi lặp nhiều nhất. Peak: <span class="hl">12h-14h</span>.`}}></div></div>
        <div className="g2">
          <div className="cd">
            <div className="cd-h"><div className="cd-t">🚨 Sự kiện{logSevFilter !== 'all' ? ' (đã lọc)' : ''}</div></div>
            <div className="cd-b" style={{ maxHeight: 400, overflowY: 'auto' }}>
              {all.length ? all.map((e, i) => (
                <div key={i} className="er"><div className="er-t">{e.t}</div><div className={`er-d ${e.s}`}></div><div className="er-m">{e.m}</div><div style={{ font: '600 9px var(--fm)', color: 'var(--in)', width: 28 }}>{e.machine}</div><div className="er-c">{e.c}</div></div>
              )) : <div style={{ color: 'var(--t3)', padding: 20, textAlign: 'center', font: '400 11px var(--fs)' }}>Không có sự kiện phù hợp bộ lọc</div>}
            </div>
          </div>
          <div className="cd">
            <div className="cd-h"><div className="cd-t">📊 Phân bố lỗi theo giờ</div></div>
            <div className="cd-b"><HourlyChart data={HR} /></div>
          </div>
        </div>
      </div>
    </div>
  );
};
