import ReactECharts from 'echarts-for-react';

export const HourlyChart = ({ data }: { data: number[] }) => {
  const option = {
    grid: { left: 5, right: 5, top: 10, bottom: 20 },
    xAxis: {
      type: 'category',
      data: Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0')),
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: '#566b8a', // var(--t3)
        fontSize: 8,
        fontFamily: 'IBM Plex Mono'
      }
    },
    yAxis: { show: false, type: 'value' },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      backgroundColor: 'rgba(20, 27, 42, 0.9)',
      borderColor: 'rgba(59, 130, 246, 0.5)',
      textStyle: {
        color: '#f0f4fa',
        fontSize: 12,
        fontFamily: 'Sora, sans-serif'
      },
      formatter: (params: any) => {
        const val = params[0].value;
        const hour = params[0].axisValue;
        return `<div style="padding: 4px; text-align: center;">
          <div style="font-size: 10px; color: #94a3c0; margin-bottom: 4px;">Giờ: ${hour}:00 - ${hour}:59</div>
          <div style="font-weight: 700; font-size: 14px; color: ${val > 25 ? '#f87171' : val > 15 ? '#fbbf24' : '#60a5fa'}">
            ${val} sự kiện
          </div>
        </div>`;
      }
    },
    series: [
      {
        data: data.map(v => ({
          value: v,
          itemStyle: {
            color: v > 25 ? '#f87171' : v > 15 ? '#fbbf24' : v > 5 ? '#60a5fa' : '#566b8a',
            borderRadius: [3, 3, 0, 0]
          }
        })),
        type: 'bar',
        barWidth: '70%',
      }
    ]
  };

  return <ReactECharts option={option} style={{ height: 100, width: '100%' }} />;
};
