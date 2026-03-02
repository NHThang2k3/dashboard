import React, { useState, useRef } from 'react';
import * as XLSX from 'xlsx';

interface SheetData {
  name: string;
  groupHeaders: (string | number | null)[];
  fieldHeaders: (string | number | null)[];
  rows: (string | number | null)[][];
}

export const UploadPage = () => {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [sheets, setSheets] = useState<SheetData[]>([]);
  const [activeSheet, setActiveSheet] = useState(0);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (uploadedFile: File) => {
    if (!uploadedFile.name.endsWith('.xlsx') && !uploadedFile.name.endsWith('.xls')) {
      alert('Vui lòng chọn file Excel (.xlsx hoặc .xls)');
      return;
    }
    setFile(uploadedFile);
    setLoading(true);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });

        const parsed: SheetData[] = workbook.SheetNames.map(name => {
          const ws = workbook.Sheets[name];
          const json: (string | number | null)[][] = XLSX.utils.sheet_to_json(ws, { 
            header: 1
          });
          let fieldHeaderIdx = 1;
          for (let i = 0; i < Math.min(json.length, 5); i++) {
            const rowText = (json[i] || []).map(c => String(c || '').toLowerCase()).join(' ');
            if (rowText.includes('licker-in') || rowText.includes('machine t-con')) {
              fieldHeaderIdx = i;
              break;
            }
          }

          const groupHeaderIdx = Math.max(0, fieldHeaderIdx - 1);

          // Find max columns by checking header rows and some data rows
          let maxCols = Math.max(json[groupHeaderIdx]?.length || 0, json[fieldHeaderIdx]?.length || 0);
          for (let i = fieldHeaderIdx + 1; i < Math.min(json.length, fieldHeaderIdx + 10); i++) {
            maxCols = Math.max(maxCols, json[i]?.length || 0);
          }

          const rawGroupHeaders = json[groupHeaderIdx] || [];
          const rawFieldHeaders = json[fieldHeaderIdx] || [];

          const merges = ws['!merges'] || [];
          const groupHeaders: (string | number | null)[] = [];
          
          for (let i = 0; i < maxCols; i++) {
            // Check if this cell is within any merge
            const merge = merges.find(m => m.s.r <= groupHeaderIdx && m.e.r >= groupHeaderIdx && m.s.c <= i && m.e.c >= i);
            
            if (merge) {
              // If it's part of a merge, we assign the value of the start cell of the merge
              const startVal = json[merge.s.r]?.[merge.s.c];
              groupHeaders.push(startVal !== undefined ? startVal : null);
            } else {
              // Not merged, just take its own value
              const current = rawGroupHeaders[i];
              groupHeaders.push(current !== undefined && current !== '' ? current : null);
            }
          }

          const fieldHeaders: (string | number | null)[] = [];
          for (let i = 0; i < maxCols; i++) {
            fieldHeaders.push(rawFieldHeaders[i] === undefined ? null : rawFieldHeaders[i]);
          }

          const rows = json.slice(fieldHeaderIdx + 1).filter(r => r.some(c => c !== null && c !== undefined && c !== ''));
          
          return { name, groupHeaders, fieldHeaders, rows };
        });

        setSheets(parsed);
        setActiveSheet(0);
      } catch (err) {
        console.error(err);
        alert('Không thể đọc file. Vui lòng kiểm tra lại định dạng.');
      } finally {
        setLoading(false);
      }
    };
    reader.readAsArrayBuffer(uploadedFile);
  };

  const resetFile = () => {
    setFile(null);
    setSheets([]);
    setActiveSheet(0);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const currentSheet = sheets[activeSheet];

  // Helper to calculate colspans for group headers
  const getGroupSpans = (headers: (string | number | null)[]) => {
    const spans: { value: string | number | null; count: number }[] = [];
    if (headers.length === 0) return spans;

    let current = headers[0];
    let count = 1;

    for (let i = 1; i < headers.length; i++) {
      if (headers[i] === current) {
        count++;
      } else {
        spans.push({ value: current, count });
        current = headers[i];
        count = 1;
      }
    }
    spans.push({ value: current, count });
    return spans;
  };

  return (
    <div className="sec">
      <div className="sh">
        <div className="st">Tải lên dữ liệu báo cáo</div>
        <div className="tg">Xem trước định dạng Excel tconreport</div>
      </div>

      {/* Row 1: Upload + Template */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: 16, marginBottom: 16 }}>
        <div className="cd">
          <div className="cd-h"><div className="cd-t">📂 Khu vực Upload</div></div>
          <div className="cd-b" style={{ padding: '24px 16px' }}>
            {file ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ fontSize: 36 }}>📄</div>
                <div style={{ flex: 1 }}>
                  <div style={{ font: '600 14px var(--fs)', color: 'var(--t1)' }}>{file.name}</div>
                  <div style={{ font: '400 11px var(--fm)', color: 'var(--t3)', marginTop: 4 }}>
                    {(file.size / 1024).toFixed(1)} KB · {sheets.length} sheet{sheets.length > 1 ? 's' : ''} · {sheets.reduce((a, s) => a + s.rows.length, 0)} dòng dữ liệu
                  </div>
                </div>
                <button className="fb-btn" onClick={resetFile} style={{ padding: '6px 14px' }}>✕ Xóa file</button>
              </div>
            ) : (
              <form
                onDragEnter={handleDrag}
                onSubmit={(e) => e.preventDefault()}
                style={{
                  border: `2px dashed ${dragActive ? 'var(--ac)' : 'var(--bd-h)'}`,
                  borderRadius: 14,
                  padding: '48px 32px',
                  backgroundColor: dragActive ? 'var(--ac2)' : 'transparent',
                  textAlign: 'center',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onClick={() => fileInputRef.current?.click()}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".xlsx,.xls"
                  onChange={handleChange}
                  style={{ display: 'none' }}
                />
                <div style={{ fontSize: 40, marginBottom: 12 }}>☁️</div>
                <div style={{ font: '600 14px var(--fs)', color: 'var(--t1)', marginBottom: 6 }}>
                  Kéo thả file vào đây hoặc click để chọn
                </div>
                <div style={{ color: 'var(--t3)', fontSize: 12 }}>
                  Tải lên file tconreport.xlsx để xem chi tiết
                </div>
              </form>
            )}

            {loading && (
              <div style={{ textAlign: 'center', padding: 20, color: 'var(--ac)' }}>
                ⏳ Đang xử lý bảng tính…
              </div>
            )}
          </div>
        </div>

        <div className="cd">
          <div className="cd-h"><div className="cd-t">📋 Template Mẫu</div></div>
          <div className="cd-b" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="ins">
              <div className="ins-i">💡</div>
              <div className="ins-b">File <strong>tconreport.xlsx</strong> chứa cấu trúc đa tầng tiêu chuẩn.</div>
            </div>
            <a href="/tconreport.xlsx" download style={{ textDecoration: 'none' }}>
              <div className="kpi-box k-ac" style={{ cursor: 'pointer', margin: 0 }}>
                <div className="kb-label"><div className="dot" style={{ background: 'var(--ac)' }}></div>Download</div>
                <div className="kb-value" style={{ fontSize: 14, color: 'var(--ac)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span>tconreport.xlsx</span><span style={{ fontSize: 22 }}>📥</span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Row 2: Sheet tabs + Data table */}
      {sheets.length > 0 && currentSheet && (
        <div className="cd" style={{ marginTop: 0 }}>
          <div className="cd-h" style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <div className="cd-t" style={{ marginRight: 'auto' }}>📊 Preview: {file?.name}</div>
          </div>

          {/* Sheet tabs */}
          {sheets.length > 1 && (
            <div style={{ display: 'flex', gap: 4, padding: '8px 14px', borderBottom: '1px solid var(--bd)', overflowX: 'auto' }}>
              {sheets.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setActiveSheet(i)}
                  style={{
                    padding: '5px 14px',
                    borderRadius: 6,
                    border: '1px solid ' + (i === activeSheet ? 'var(--ac)' : 'var(--bd)'),
                    background: i === activeSheet ? 'var(--ac2)' : 'transparent',
                    color: i === activeSheet ? 'var(--ac)' : 'var(--t3)',
                    font: '600 11px var(--fs)',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {s.name}
                </button>
              ))}
            </div>
          )}

          {/* Data table */}
          <div className="cd-b" style={{ padding: 0, overflow: 'auto', maxHeight: 600 }}>
            <table className="excel-table" style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid var(--bd)' }}>
              <thead style={{ position: 'sticky', top: 0, zIndex: 10 }}>
                {/* Row 1: Groups */}
                <tr style={{ background: 'var(--bg-r)' }}>
                  <th rowSpan={2} style={{ border: '1px solid var(--bd)', padding: '10px', width: 40, background: 'var(--bg-c)' }}>#</th>
                  {getGroupSpans(currentSheet.groupHeaders).map((span, i) => (
                    <th 
                      key={i} 
                      colSpan={span.count} 
                      style={{ 
                        border: '1px solid var(--bd)', 
                        padding: '6px 12px', 
                        textAlign: 'center',
                        font: '700 11px var(--fs)',
                        color: 'var(--ac)',
                        background: 'var(--bg-c)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em'
                      }}
                    >
                      {span.value || ''}
                    </th>
                  ))}
                </tr>
                {/* Row 2: Fields */}
                <tr style={{ background: 'var(--bg-c)' }}>
                  {currentSheet.fieldHeaders.map((h, i) => (
                    <th 
                      key={i} 
                      style={{ 
                        border: '1px solid var(--bd)', 
                        padding: '6px 12px', 
                        font: '600 10px var(--fm)', 
                        color: 'var(--t2)',
                        textAlign: 'left',
                        whiteSpace: 'nowrap',
                        background: 'var(--bg-c)'
                      }}
                    >
                      {h || ''}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {currentSheet.rows.map((row, ri) => (
                  <tr key={ri} style={{ borderBottom: '1px solid var(--bd)' }}>
                    <td style={{ textAlign: 'center', font: '500 9px var(--fm)', color: 'var(--t3)', borderRight: '1px solid var(--bd)', padding: '4px' }}>{ri + 1}</td>
                    {currentSheet.fieldHeaders.map((_, ci) => {
                      const val = row[ci];
                      const headerName = String(currentSheet.fieldHeaders[ci] || '').toLowerCase();
                      const groupHeaderName = String(currentSheet.groupHeaders[ci] || '').toLowerCase();
                      
                      let display = val !== undefined && val !== null ? String(val) : '';
                      let isNum = typeof val === 'number';

                      // Format Excel Date serials
                      // Note: We use XLSX.SSF.format to handle Excel dates
                      const isDateCol = headerName.includes('date') || headerName.includes('time') || headerName.includes('reference') || 
                                        groupHeaderName.includes('date') || groupHeaderName.includes('time') || groupHeaderName.includes('reference');
                      
                      if (isNum && isDateCol) {
                        try {
                          display = XLSX.SSF.format('dd/mm/yyyy hh:mm:ss', val as number);
                          isNum = false; // Treat as text for styling after formatting
                        } catch (e) {
                          // fallback
                        }
                      }

                      return (
                        <td key={ci} style={{
                          padding: '6px 12px',
                          borderRight: '1px solid var(--bd-h)',
                          font: isNum ? '500 11px var(--fm)' : '400 11px var(--fs)',
                          color: isNum ? 'var(--ac)' : 'var(--t1)',
                          textAlign: isNum ? 'right' : 'left',
                          whiteSpace: 'nowrap'
                        }}>
                          {display}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
