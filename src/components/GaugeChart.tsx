import ReactECharts from 'echarts-for-react';

export const GaugeChart = ({ pct }: { pct: number }) => {
  const color = pct >= 85 ? '#34d399' : pct >= 70 ? '#fbbf24' : '#f87171';
  const bgTrack = 'rgba(45, 62, 92, 0.4)';
  
  const option = {
    series: [
      // Background track (ring)
      {
        type: 'gauge',
        startAngle: 220,
        endAngle: -40,
        min: 0,
        max: 100,
        radius: '100%',
        center: ['50%', '55%'],
        pointer: { show: false },
        axisLine: {
          lineStyle: {
            width: 8,
            color: [[1, bgTrack]],
            roundCap: true,
          }
        },
        axisTick: { show: false },
        splitLine: { show: false },
        axisLabel: { show: false },
        detail: { show: false },
      },
      // Active progress arc
      {
        type: 'gauge',
        startAngle: 220,
        endAngle: -40,
        min: 0,
        max: 100,
        radius: '100%',
        center: ['50%', '55%'],
        pointer: { show: false },
        axisLine: {
          lineStyle: {
            width: 8,
            color: [
              [pct / 100, {
                type: 'linear',
                x: 0, y: 0, x2: 1, y2: 0,
                colorStops: [
                  { offset: 0, color: color + 'AA' },
                  { offset: 1, color: color },
                ]
              }],
              [1, 'transparent']
            ],
            roundCap: true,
          }
        },
        axisTick: { show: false },
        splitLine: { show: false },
        axisLabel: { show: false },
        detail: { show: false },
      },
      // Decorative tick marks at key positions
      {
        type: 'gauge',
        startAngle: 220,
        endAngle: -40,
        min: 0,
        max: 100,
        radius: '88%',
        center: ['50%', '55%'],
        pointer: { show: false },
        axisLine: { show: false, lineStyle: { width: 0 } },
        axisTick: {
          show: true,
          length: 2,
          distance: 0,
          splitNumber: 5,
          lineStyle: {
            color: 'rgba(148, 163, 192, 0.15)',
            width: 1,
          }
        },
        splitLine: {
          show: true,
          length: 4,
          distance: 0,
          lineStyle: {
            color: 'rgba(148, 163, 192, 0.25)',
            width: 1,
          }
        },
        axisLabel: { show: false },
        detail: { show: false },
      },
    ]
  };

  return <ReactECharts option={option} style={{ width: 72, height: 48 }} opts={{ renderer: 'svg' }} />;
};
