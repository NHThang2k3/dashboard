import { FilterBar, type FilterProps } from '../components/FilterBar';
import { SHIFT_DATA, M, SM, SC, SN } from '../data';
import { GaugeChart } from '../components/GaugeChart';

interface Props extends FilterProps {
  setDetailIdx: (idx: number) => void;
}

export const OverviewPage = (props: Props) => {
  const { currentShift, selectedMachines, setDetailIdx } = props;
  const sd = SHIFT_DATA[currentShift];
  const shLabel = currentShift === 0 ? 'Tất cả' : 'Ca ' + currentShift;
  const filteredM = M.filter((_, i) => selectedMachines.has(i));

  return (
    <div>
      <FilterBar {...props} pageId="overview" />
      <div className="kpi-grid">
        <div className="kpi-box k-ok"><div className="kb-label"><div className="dot" style={{background:'var(--ok)'}}></div>Hiệu Suất {shLabel}</div><div className="kb-value v-ok">{sd.eff}%</div><div className="kb-unit">availability</div></div>
        <div className="kpi-box k-ac"><div className="kb-label"><div className="dot" style={{background:'var(--ac)'}}></div>Sản Lượng {shLabel}</div><div className="kb-value v-ac">{sd.prod.toLocaleString()} kg</div><div className="kb-unit">ước tính</div></div>
        <div className="kpi-box k-in"><div className="kb-label"><div className="dot" style={{background:'var(--in)'}}></div>UKG</div><div className="kb-value v-t1">{sd.ukg} <span style={{fontSize:14}}>kWh/kg</span></div><div className="kb-unit">năng lượng / sản phẩm</div></div>
        <div className="kpi-box k-wn"><div className="kb-label"><div className="dot" style={{background:'var(--wn)'}}></div>Giá Điện</div><div className="kb-value v-t1">{sd.price.toLocaleString()} <span style={{fontSize:14}}>đ/kWh</span></div><div className="kb-unit">đơn giá điện công nghiệp</div></div>
      </div>
      <div className="kpi-grid">
        <div className="kpi-box k-in"><div className="kb-label"><div className="dot" style={{background:'var(--in)'}}></div>Tổng Sự Kiện</div><div className="kb-value v-in">{sd.events.toLocaleString()}</div><div className="kb-unit">{shLabel}</div></div>
        <div className="kpi-box k-ng"><div className="kb-label"><div className="dot" style={{background:'var(--ng)'}}></div>Malfunction</div><div className="kb-value v-ng">{sd.mal}</div><div className="kb-unit">sự cố dừng máy</div></div>
        <div className="kpi-box k-wn"><div className="kb-label"><div className="dot" style={{background:'var(--wn)'}}></div>Warning</div><div className="kb-value v-wn">{sd.wrn}</div><div className="kb-unit">cảnh báo vận hành</div></div>
        <div className="kpi-box k-pu"><div className="kb-label"><div className="dot" style={{background:'var(--pu)'}}></div>No Entry</div><div className="kb-value v-pu">{sd.ne}</div><div className="kb-unit">sự kiện bị chặn</div></div>
      </div>

      <div className="sec">
        <div className="sh">
          <div className="st">Trạng thái đội máy{selectedMachines.size < M.length ? ` (đã lọc ${selectedMachines.size}/${M.length})` : ''}</div>
          <div className="tg">Click xem chi tiết</div>
        </div>
        <div className="fleet">
          {filteredM.map(m => {
            const origIdx = M.indexOf(m);
            const efc = m.eff >= 85 ? 'var(--ok)' : m.eff >= 70 ? 'var(--wn)' : 'var(--ng)';
            return (
              <div key={origIdx} className={`mc ${SM[m.s as keyof typeof SM]}`} onClick={() => setDetailIdx(origIdx)}>
                <div className="mc-head"><div><div className="mc-name">{m.sh}</div><div className="mc-model">{m.id.split(' ')[0]}</div></div><span className={`chip ${SC[m.s as keyof typeof SC]}`}>{SN[m.s as keyof typeof SN]}</span></div>
                <div className="mc-gauge">
                  <GaugeChart pct={m.eff} />
                  <div><div className="mc-pct" style={{ color: efc }}>{m.eff}%</div><div className="mc-pct-lbl">Hiệu suất</div></div>
                </div>
                <div className="mc-stats">
                  <div className="mc-st"><div className="mc-st-l">Sản lượng</div><div className="mc-st-v">{m.ap} kg/h</div></div>
                  <div className="mc-st"><div className="mc-st-l">Lỗi</div><div className="mc-st-v" style={{color: m.mal>35?'var(--ng)':m.mal>25?'var(--wn)':'var(--ok)'}}>{m.mal}</div></div>
                </div>
                <div className="mc-bar"><div className="mc-bar-f" style={{ width: m.eff + '%', background: efc }}></div></div>
                <div className="mc-foot"><div className="mc-op"><div className="mc-av" style={{ background: m.opC }}>{m.op.split(' ').pop()?.[0]}</div>{m.op.split(' ').slice(-2).join(' ')}</div><span style={{ font: '500 9px var(--fm)', color: 'var(--t3)' }}>{m.en} kWh</span></div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
