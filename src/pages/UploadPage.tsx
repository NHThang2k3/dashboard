import { useState, useMemo } from 'react';

// ── Static data matching tconreport.xlsx structure ──
const GROUP_HEADERS = [
  { label: 'Machine', colSpan: 1 },
  { label: 'Machine heating status', colSpan: 1 },
  { label: 'T-CON Status', colSpan: 1 },
  { label: 'Setpoint [1/1000"]', colSpan: 5 },
  { label: 'Current values', colSpan: 5 },
  { label: 'Recommendation', colSpan: 5 },
  { label: 'Current temp. [°C]', colSpan: 4 },
  { label: 'Rel. temp. change [%]', colSpan: 2 },
  { label: 'Reference Data,Time', colSpan: 1 },
  { label: 'Speed of cylinder [rpm]', colSpan: 1 },
  { label: 'Production [kg/h]', colSpan: 1 },
];

const SUB_HEADERS = [
  '', // Machine
  '', // Machine heating status
  '', // T-CON Status
  'Licker-in', 'MTT (Licker-in side)', 'Flats', 'MTT (Doffer side)', 'Doffer',
  'Licker-in', 'MTT (Licker-in side)', 'Flats', 'MTT (Doffer side)', 'Doffer',
  'Licker-in', 'MTT (Licker-in side)', 'Flats', 'MTT (Doffer side)', 'Doffer',
  'Ambient', 'Cylinder', 'Shield temp left', 'Shield temp right',
  'Lateral shield left', 'Lateral shield right',
  '', // Reference Data,Time
  '', // Speed
  '', // Production
];

interface TconRow {
  machine: string;
  heatingStatus: string;
  tconStatus: string;
  setpoint: number[];    // 5 values
  currentVal: number[];  // 5 values
  recommendation: number[]; // 5 values
  currentTemp: number[]; // 4 values
  relTempChange: number[]; // 2 values
  referenceTime: string;
  speed: number;
  production: number;
}

const SAMPLE_DATA: TconRow[] = [
  { machine: 'TC19i 01', heatingStatus: 'Warm', tconStatus: 'Active', setpoint: [12,16,0,13,10], currentVal: [5.38,10.8,2.05,6.28,5.43], recommendation: [0,2,2,1,0], currentTemp: [29.8,45.8,35.7,36.7], relTempChange: [36,43], referenceTime: '21.11.2025 08:57:11', speed: 520, production: 80.1 },
  { machine: 'TC19i 02', heatingStatus: 'Warm', tconStatus: 'Active', setpoint: [12,14,0,12,10], currentVal: [8.6,10.52,2.02,7.05,7.14], recommendation: [0,2,2,0,-1], currentTemp: [30.4,46.3,36.9,37.1], relTempChange: [40,42], referenceTime: '21.11.2025 14:20:09', speed: 520, production: 80.1 },
  { machine: 'TC19i 03', heatingStatus: 'Warm', tconStatus: 'Active', setpoint: [10,14,0,12,10], currentVal: [6.72,10,2.09,6.32,6.7], recommendation: [0,2,1,0,-1], currentTemp: [30,47.7,34.8,36.4], relTempChange: [27,36], referenceTime: '27.12.2025 11:27:06', speed: 520, production: 80.1 },
  { machine: 'TC19i 04', heatingStatus: 'Warm', tconStatus: 'Active', setpoint: [11,14,0,12,11], currentVal: [6.49,10.39,2,6.77,7.88], recommendation: [0,2,1,0,-1], currentTemp: [29.7,46.8,38.1,36.4], relTempChange: [49,39], referenceTime: '28.12.2025 11:00:27', speed: 522, production: 80.1 },
  { machine: 'TC19i 05', heatingStatus: 'Warm', tconStatus: 'Active', setpoint: [11,14,0,12,11], currentVal: [7.45,10.3,1.96,6.81,7.89], recommendation: [0,2,2,0,-1], currentTemp: [30,46,36.1,36.4], relTempChange: [38,40], referenceTime: '27.12.2025 14:32:43', speed: 520, production: 80.1 },
  { machine: 'TC19i 06', heatingStatus: 'Warm', tconStatus: 'Active', setpoint: [11,14,0,12,11], currentVal: [7.59,10.09,2.01,6.39,7.81], recommendation: [0,3,2,0,-1], currentTemp: [30.3,47.7,36.6,36.8], relTempChange: [36,37], referenceTime: '28.12.2025 09:46:35', speed: 514, production: 66 },
  { machine: 'TC19i 07', heatingStatus: 'Warm', tconStatus: 'Active', setpoint: [11,14,0,12,11], currentVal: [5.27,8.9,1.97,5.35,6.81], recommendation: [0,4,2,1,-1], currentTemp: [30.5,46.9,37.9,37], relTempChange: [45,39], referenceTime: '21.08.2025 08:36:01', speed: 520, production: 77.4 },
  { machine: 'TC19i 08', heatingStatus: 'Warm', tconStatus: 'Active', setpoint: [11,14,0,12,11], currentVal: [7.65,9.93,1.83,6.25,7.7], recommendation: [0,3,2,0,-1], currentTemp: [30.8,48,35.7,38.6], relTempChange: [28,45], referenceTime: '27.12.2025 17:13:16', speed: 521, production: 80.1 },
  { machine: 'TC19i 09', heatingStatus: 'Warm', tconStatus: 'Active', setpoint: [11,14,0,12,11], currentVal: [5.13,8.71,1.92,5.04,6.65], recommendation: [0,4,2,1,-1], currentTemp: [29.9,47.6,37.3,38.1], relTempChange: [41,46], referenceTime: '20.08.2025 23:37:10', speed: 522, production: 80.1 },
];

// Flatten a data row into cell values matching the column structure
function flattenRow(row: TconRow): (string | number)[] {
  return [
    row.machine,
    row.heatingStatus,
    row.tconStatus,
    ...row.setpoint,
    ...row.currentVal,
    ...row.recommendation,
    ...row.currentTemp,
    ...row.relTempChange,
    row.referenceTime,
    row.speed,
    row.production,
  ];
}

export const UploadPage = () => {
  const [machineFilter, setMachineFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');

  // Get unique machine names for dropdown
  const machineNames = useMemo(() => {
    const names = SAMPLE_DATA.map(r => r.machine);
    return [...new Set(names)].sort();
  }, []);

  // Filtered data
  const filteredData = useMemo(() => {
    return SAMPLE_DATA.filter(row => {
      // Machine filter
      if (machineFilter !== 'all' && row.machine !== machineFilter) return false;
      // Date filter
      if (dateFilter) {
        // Parse date from referenceTime (format: DD.MM.YYYY HH:MM:SS)
        const parts = row.referenceTime.split(' ')[0].split('.');
        if (parts.length === 3) {
          const rowDate = `${parts[2]}-${parts[1]}-${parts[0]}`; // YYYY-MM-DD format
          if (rowDate !== dateFilter) return false;
        }
      }
      return true;
    });
  }, [machineFilter, dateFilter]);

  const clearFilters = () => {
    setMachineFilter('all');
    setDateFilter('');
  };

  const hasActiveFilter = machineFilter !== 'all' || dateFilter !== '';

  return (
    <div className="sec">
      <div className="sh">
        <div className="st">Dữ liệu T-CON Report</div>
        <div className="tg">Báo cáo thông số máy chải TC19i</div>
      </div>

      {/* Filter Bar */}
      <div className="cd" style={{ marginBottom: 16 }}>
        <div className="cd-h" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div className="cd-t">🔍 Bộ lọc tìm kiếm</div>
          {hasActiveFilter && (
            <button 
              className="fb-btn" 
              onClick={clearFilters}
              style={{ padding: '4px 12px', fontSize: 11 }}
            >
              ✕ Xóa lọc
            </button>
          )}
        </div>
        <div className="cd-b" style={{ display: 'flex', gap: 16, alignItems: 'flex-end', flexWrap: 'wrap' }}>
          {/* Machine Filter */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ font: '600 11px var(--fm)', color: 'var(--t3)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Machine
            </label>
            <select
              value={machineFilter}
              onChange={e => setMachineFilter(e.target.value)}
              style={{
                padding: '8px 14px',
                borderRadius: 8,
                border: '1px solid var(--bd-h)',
                background: 'var(--bg-r)',
                color: 'var(--t1)',
                font: '500 12px var(--fs)',
                cursor: 'pointer',
                minWidth: 160,
                outline: 'none',
                transition: 'border-color 0.2s',
              }}
            >
              <option value="all">Tất cả máy</option>
              {machineNames.map(name => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </div>

          {/* Date Filter */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ font: '600 11px var(--fm)', color: 'var(--t3)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Ngày
            </label>
            <input
              type="date"
              value={dateFilter}
              onChange={e => setDateFilter(e.target.value)}
              style={{
                padding: '8px 14px',
                borderRadius: 8,
                border: '1px solid var(--bd-h)',
                background: 'var(--bg-r)',
                color: 'var(--t1)',
                font: '500 12px var(--fs)',
                cursor: 'pointer',
                minWidth: 160,
                outline: 'none',
                transition: 'border-color 0.2s',
              }}
            />
          </div>

          {/* Result count */}
          <div style={{ 
            padding: '8px 14px', 
            borderRadius: 8, 
            background: 'var(--ac2)', 
            border: '1px solid var(--ac3)',
            font: '600 11px var(--fm)',
            color: 'var(--ac)',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            height: 'fit-content',
          }}>
            <span style={{ fontSize: 14 }}>📊</span>
            {filteredData.length} / {SAMPLE_DATA.length} dòng
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="cd" style={{ marginTop: 0 }}>
        <div className="cd-h" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div className="cd-t">📊 Bảng dữ liệu T-CON</div>
          <a href="/tconreport.xlsx" download style={{ textDecoration: 'none' }}>
            <button className="fb-btn export" style={{ padding: '5px 14px', fontSize: 11, display: 'flex', alignItems: 'center', gap: 6 }}>
              <span>📥</span> Tải Excel mẫu
            </button>
          </a>
        </div>

        <div className="cd-b" style={{ padding: 0, overflow: 'auto', maxHeight: 600 }}>
          <table className="excel-table" style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid var(--bd)' }}>
            <thead style={{ position: 'sticky', top: 0, zIndex: 10 }}>
              {/* Row 1: Group Headers */}
              <tr style={{ background: 'var(--bg-r)' }}>
                <th rowSpan={2} style={thStyleBase({ width: 40, textAlign: 'center' })}>#</th>
                {GROUP_HEADERS.map((g, i) => (
                  <th 
                    key={i}
                    colSpan={g.colSpan}
                    rowSpan={g.colSpan === 1 && SUB_HEADERS[getColIndex(i)] === '' ? 2 : 1}
                    style={thStyleGroup()}
                  >
                    {g.label}
                  </th>
                ))}
              </tr>
              {/* Row 2: Sub Headers */}
              <tr style={{ background: 'var(--bg-c)' }}>
                {SUB_HEADERS.filter(h => h !== '').map((h, i) => (
                  <th key={i} style={thStyleSub()}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan={28} style={{ textAlign: 'center', padding: 40, color: 'var(--t3)', font: '400 13px var(--fs)' }}>
                    <div style={{ fontSize: 32, marginBottom: 8 }}>🔍</div>
                    Không tìm thấy dữ liệu phù hợp với bộ lọc
                  </td>
                </tr>
              ) : (
                filteredData.map((row, ri) => {
                  const cells = flattenRow(row);
                  return (
                    <tr 
                      key={ri} 
                      style={{ 
                        borderBottom: '1px solid var(--bd)',
                        background: ri % 2 === 1 ? 'var(--bg-r)' : 'transparent',
                      }}
                      className="tcon-row"
                    >
                      <td style={tdStyleIdx()}>{ri + 1}</td>
                      {cells.map((val, ci) => {
                        const isNum = typeof val === 'number';
                        const isStatus = ci === 1 || ci === 2;
                        const isNegative = isNum && (val as number) < 0;
                        
                        let cellStyle: React.CSSProperties = {
                          padding: '7px 12px',
                          borderRight: '1px solid var(--bd-h)',
                          font: isNum ? '500 11px var(--fm)' : '400 11px var(--fs)',
                          color: isNegative ? 'var(--ng)' : isNum ? 'var(--ac)' : 'var(--t1)',
                          textAlign: isNum ? 'right' : 'left',
                          whiteSpace: 'nowrap',
                        };

                        // Status badges
                        if (isStatus) {
                          return (
                            <td key={ci} style={{ ...cellStyle, padding: '5px 8px' }}>
                              <span style={{
                                display: 'inline-block',
                                padding: '2px 10px',
                                borderRadius: 12,
                                font: '600 10px var(--fs)',
                                background: val === 'Warm' ? 'var(--wn2)' : val === 'Active' ? 'var(--ok2)' : 'var(--in2)',
                                color: val === 'Warm' ? 'var(--wn)' : val === 'Active' ? 'var(--ok)' : 'var(--in)',
                                border: `1px solid ${val === 'Warm' ? 'rgba(251,191,36,0.2)' : val === 'Active' ? 'rgba(52,211,153,0.2)' : 'rgba(96,165,250,0.2)'}`,
                              }}>
                                {String(val)}
                              </span>
                            </td>
                          );
                        }

                        return (
                          <td key={ci} style={cellStyle}>
                            {String(val)}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Helper: get the starting column index for a group header
function getColIndex(groupIdx: number): number {
  let idx = 0;
  for (let i = 0; i < groupIdx; i++) {
    idx += GROUP_HEADERS[i].colSpan;
  }
  return idx;
}

// Style helpers
function thStyleBase(extra: React.CSSProperties = {}): React.CSSProperties {
  return {
    border: '1px solid var(--bd)',
    padding: '10px',
    background: 'var(--bg-c)',
    font: '700 11px var(--fs)',
    color: 'var(--ac)',
    ...extra,
  };
}

function thStyleGroup(): React.CSSProperties {
  return {
    border: '1px solid var(--bd)',
    padding: '6px 12px',
    textAlign: 'center',
    font: '700 11px var(--fs)',
    color: 'var(--ac)',
    background: 'var(--bg-c)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    whiteSpace: 'nowrap',
  };
}

function thStyleSub(): React.CSSProperties {
  return {
    border: '1px solid var(--bd)',
    padding: '6px 12px',
    font: '600 10px var(--fm)',
    color: 'var(--t2)',
    textAlign: 'left',
    whiteSpace: 'nowrap',
    background: 'var(--bg-c)',
  };
}

function tdStyleIdx(): React.CSSProperties {
  return {
    textAlign: 'center',
    font: '500 9px var(--fm)',
    color: 'var(--t3)',
    borderRight: '1px solid var(--bd)',
    padding: '4px',
  };
}
