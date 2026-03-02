import ReactECharts from 'echarts-for-react';

export const GaugeChart = ({ pct }: { pct: number }) => {
  const color = pct >= 85 ? '#34d399' : pct >= 70 ? '#fbbf24' : '#f87171'; // var(--ok), var(--wn), var(--ng)
  
  const option = {
    series: [
      {
        type: 'gauge',
        startAngle: 180,
        endAngle: 0,
        min: 0,
        max: 100,
        radius: '100%',
        center: ['50%', '90%'],
        pointer: { show: false },
        axisLine: {
          lineStyle: {
            width: 7,
            color: [
              [pct / 100, color],
              [1, '#2d3e5c'] // var(--bd-h)
            ]
          }
        },
        axisTick: { show: false },
        splitLine: { show: false },
        axisLabel: { show: false },
        detail: { show: false }
      }
    ]
  };

  return <ReactECharts option={option} style={{ width: 64, height: 38 }} opts={{ renderer: 'svg' }} />;
};
