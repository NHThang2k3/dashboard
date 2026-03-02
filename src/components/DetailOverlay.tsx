import { useState } from 'react';
import { M, SN, SC, SP_ALL, CV_ALL } from '../data';
import { GaugeChart } from './GaugeChart';
import { Sparkline } from './Sparkline';
import { TrendChart } from './TrendChart';

const SP_DEFAULT = new Set([1,2,4,5,12,14,15,17,19]);
const CV_DEFAULT = new Set([4,5,9,47,49,67]);

export function DetailOverlay({ idx, onClose }: { idx: number, onClose: () => void }) {
  const m = M[idx];
  const [tab, setTab] = useState('prod');
  const [spVisible, setSpVisible] = useState(new Set(SP_DEFAULT));
  const [cvVisible, setCvVisible] = useState(new Set(CV_DEFAULT));
  const [spEditMode, setSpEditMode] = useState(false);
  const [cvEditMode, setCvEditMode] = useState(false);
  const [spBackup, setSpBackup] = useState(new Set(spVisible));
  const [cvBackup, setCvBackup] = useState(new Set(cvVisible));

  const gc = m.eff >= 85 ? 'var(--ok)' : m.eff >= 70 ? 'var(--wn)' : 'var(--ng)';

  const toggleSp = (id: number) => {
    const s = new Set(spVisible);
    s.has(id) ? s.delete(id) : s.add(id);
    setSpVisible(s);
  };
  const toggleCv = (id: number) => {
    const s = new Set(cvVisible);
    s.has(id) ? s.delete(id) : s.add(id);
    setCvVisible(s);
  };

  return (
    <div className="detail-overlay open">
      <div className="detail-bg" onClick={onClose}></div>
      <div className="detail-panel">
        <div className="dp-head">
          <div><div className="dp-title">{m.id}</div><div className="dp-sub">Serial {m.ser} · {m.op} · {m.opR}</div></div>
          <div><span className={`chip ${SC[m.s as keyof typeof SC]}`}>{SN[m.s as keyof typeof SN]}</span></div>
          <button className="dp-close" onClick={onClose}>✕</button>
        </div>
        <div className="dp-tabs">
          <button className={`dp-tab ${tab === 'prod' ? 'on' : ''}`} onClick={() => setTab('prod')}>⚡ Sản lượng</button>
          <button className={`dp-tab ${tab === 'qual' ? 'on' : ''}`} onClick={() => setTab('qual')}>🎯 Chất lượng</button>
        </div>
        <div className="dp-body">
          {tab === 'prod' && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr', gap: 12, marginBottom: 14 }}>
                <div className="cd"><div className="cd-h"><div className="cd-t">Hiệu suất</div></div><div className="cd-b" style={{ textAlign: 'center' }}>
                  <div style={{ display: 'flex', justifyContent: 'center' }}><GaugeChart pct={m.eff} /></div>
                  <div style={{ font: '800 22px var(--fm)', color: gc }}>{m.eff}%</div>
                  <div style={{ font: '400 9px var(--fs)', color: 'var(--t3)' }}>Availability</div>
                </div></div>
                <div className="cd"><div className="cd-h"><div className="cd-t">Thông số sản xuất</div></div><div className="cd-b">
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 6, marginBottom: 10 }}>
                    {[{l:'SL Thực tế AP',v:m.ap+'kg/h',c:m.ap>0?'var(--ok)':'var(--ng)'},{l:'SL Mục tiêu TP',v:m.tp+'kg/h',c:'var(--in)'},{l:'SP Thiết lập',v:m.sp+'kg/h',c:'var(--t1)'},{l:'Điện',v:m.kw+'kW',c:'var(--pu)'},{l:'SL ca hiện tại',v:m.sProd+'kg',c:'var(--ac)'},{l:'MTBF',v:m.mtbf,c:'var(--in)'}].map((k, j) => <div key={j} className="kpm"><div className="kpm-l">{k.l}</div><div className="kpm-v" style={{color:k.c}}>{k.v}</div></div>)}
                  </div>
                  <div style={{ borderTop: '1px solid var(--bd)', paddingTop: 8, display: 'flex', gap: 20 }}>
                    <div><div style={{ font: '700 16px var(--fm)', color: 'var(--in)' }}>{m.p7d} t</div><div style={{ font: '400 9px var(--fs)', color: 'var(--t3)' }}>7 ngày</div></div>
                    <div><div style={{ font: '700 16px var(--fm)', color: 'var(--ac)' }}>{m.p24h} t</div><div style={{ font: '400 9px var(--fs)', color: 'var(--t3)' }}>24h</div></div>
                  </div>
                </div></div>
              </div>

              {spEditMode ? (
                <div className="sp-panel">
                  <div className="sp-head">
                    <div><div className="sp-head-t">⚙️ Chọn điểm thiết lập hiển thị</div><div className="sp-head-sub">Đã chọn {spVisible.size}/{SP_ALL.length}</div></div>
                  </div>
                  <div className="sp-th"><span></span><span>#</span><span>Kiểu giá trị</span></div>
                  <div className="sp-list">
                    {SP_ALL.map(sp => (
                      <div key={sp.id} className={`sp-row ${spVisible.has(sp.id) ? 'checked' : ''}`} onClick={() => toggleSp(sp.id)}>
                        <div className={`sp-cb ${spVisible.has(sp.id) ? 'on' : ''}`}></div>
                        <div className="sp-num">{sp.id}</div>
                        <div className="sp-name">{sp.n}</div>
                      </div>
                    ))}
                  </div>
                  <div className="sp-actions">
                    <button className="sp-btn default" onClick={() => setSpVisible(new Set(SP_DEFAULT))}>DEFAULT</button>
                    <button className="sp-btn cancel" onClick={() => { setSpVisible(new Set(spBackup)); setSpEditMode(false); }}>HỦY</button>
                    <button className="sp-btn save" onClick={() => { setSpBackup(new Set(spVisible)); setSpEditMode(false); }}>LƯU</button>
                  </div>
                </div>
              ) : (
                <div className="sp-panel">
                   <div className="sp-head">
                     <div><div className="sp-head-t">⚙️ Điểm thiết lập</div><div className="sp-head-sub">{Array.from(spVisible).length} thông số đang hiển thị</div></div>
                     <button className="sp-edit-btn" onClick={() => { setSpBackup(new Set(spVisible)); setSpEditMode(true); }}>✏️ Chỉnh sửa</button>
                   </div>
                   <div className="sp-saved">
                     {SP_ALL.filter(sp => spVisible.has(sp.id)).map(sp => (
                       <div key={sp.id} className="sp-sv-row">
                         <div className="sp-sv-name">{sp.n}</div>
                         <div className="sp-sv-val">{sp.v}</div>
                         <div className="sp-sv-unit">{sp.u}</div>
                       </div>
                     ))}
                   </div>
                </div>
              )}

              {cvEditMode ? (
                 <div className="sp-panel" style={{ marginTop: 14 }}>
                  <div className="sp-head">
                    <div><div className="sp-head-t">📈 Chọn giá trị hiện thời hiển thị</div><div className="sp-head-sub">Đã chọn {cvVisible.size}/{CV_ALL.length}</div></div>
                  </div>
                  <div className="sp-th"><span></span><span>#</span><span>Kiểu giá trị</span></div>
                  <div className="sp-list">
                    {CV_ALL.map(cv => (
                      <div key={cv.id} className={`sp-row ${cvVisible.has(cv.id) ? 'checked' : ''}`} onClick={() => toggleCv(cv.id)}>
                        <div className={`sp-cb ${cvVisible.has(cv.id) ? 'on' : ''}`}></div>
                        <div className="sp-num">{cv.id}</div>
                        <div className="sp-name">{cv.n}</div>
                      </div>
                    ))}
                  </div>
                  <div className="sp-actions">
                    <button className="sp-btn default" onClick={() => setCvVisible(new Set(CV_DEFAULT))}>DEFAULT</button>
                    <button className="sp-btn cancel" onClick={() => { setCvVisible(new Set(cvBackup)); setCvEditMode(false); }}>HỦY</button>
                    <button className="sp-btn save" onClick={() => { setCvBackup(new Set(cvVisible)); setCvEditMode(false); }}>LƯU</button>
                  </div>
                </div>
              ) : (
                <div className="sp-panel" style={{ marginTop: 14 }}>
                  <div className="sp-head">
                    <div><div className="sp-head-t">📈 Giá trị hiện thời</div><div className="sp-head-sub">{Array.from(cvVisible).length} thông số đang hiển thị</div></div>
                    <button className="sp-edit-btn" onClick={() => { setCvBackup(new Set(cvVisible)); setCvEditMode(true); }}>✏️ Chỉnh sửa</button>
                  </div>
                  <div className="sp-saved">
                     {CV_ALL.filter(cv => cvVisible.has(cv.id)).map(cv => {
                       const d = m.curV?.find(c => c.n === cv.n);
                       return (
                        <div key={cv.id} className="sp-sv-row">
                          <div className="sp-sv-name">{cv.n}</div>
                          <div className="sp-sv-val">{d ? d.v : '—'}</div>
                          <div className="cv-spark">{d && d.sp ? <Sparkline data={d.sp} /> : null}</div>
                        </div>
                       );
                     })}
                   </div>
                </div>
              )}

              {m.errs && m.errs.length > 0 && (
                <div className="cd" style={{ marginTop: 14 }}>
                  <div className="cd-h"><div className="cd-t">🚨 Sự kiện gần nhất</div></div>
                  <div className="cd-b" style={{ maxHeight: 200, overflowY: 'auto' }}>
                    {m.errs.map((e, i) => <div key={i} className="er"><div className="er-t">{e.t}</div><div className={`er-d ${e.s}`}></div><div className="er-m">{e.m}</div><div className="er-c">{e.c}</div></div>)}
                  </div>
                </div>
              )}
            </>
          )}

          {tab === 'qual' && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8, marginBottom: 12 }}>
                {[{l:'Chi số TB',v:m.slv?m.slv.toFixed(3):'—',c:'var(--in)'},{l:'Std Dev',v:m.std?.toFixed(3) || '—',c:(m.std||0)>.08?'var(--ng)':'var(--wn)'},{l:'CV% limit',v:'4.50%',c:'var(--ac)'},{l:'Samples',v:m.slvH?.length||0,c:'var(--t1)'}].map((k, i) => <div key={i} className="kpm"><div className="kpm-l">{k.l}</div><div className="kpm-v" style={{color:k.c}}>{k.v}</div></div>)}
              </div>
              
              {m.slvH && m.slvH.length > 0 ? (
                <div className="cd" style={{ marginBottom: 12 }}>
                  <div className="cd-h"><div className="cd-t">📈 Dữ liệu thùng cúi — Biểu đồ xu hướng</div></div>
                  <div className="cd-b">
                    <TrendChart data={m.slvH} />
                  </div>
                </div>
              ) : <div style={{ color: 'var(--t3)', font: '400 11px var(--fs)', marginBottom: 12 }}>Không có dữ liệu chi số cúi</div>}

              {m.canD && m.canD.length > 0 && (
                <div className="cd">
                  <div className="cd-h"><div className="cd-t">📋 Bảng dữ liệu thùng cúi</div></div>
                  <div className="cd-b">
                    <table className="tb">
                      <thead><tr><th>#</th><th>Số thùng</th><th>Ngày, Giờ</th><th style={{textAlign:'right'}}>Chi số [ktex]</th><th style={{textAlign:'right'}}>CV% [%]</th></tr></thead>
                      <tbody>
                        {m.canD.map((c, i) => <tr key={i}><td style={{font:'500 9px var(--fm)',color:'var(--t3)'}}>{i+1}</td><td style={{font:'600 11px var(--fm)',color:'var(--t1)'}}>{c.n}</td><td style={{color:'var(--t3)'}}>{c.t}</td><td style={{font:'600 11px var(--fm)',color:'var(--in)',textAlign:'right'}}>{c.k.toFixed(3)}</td><td style={{font:'600 11px var(--fm)',color:'var(--ac)',textAlign:'right'}}>{c.cv.toFixed(2)}</td></tr>)}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
