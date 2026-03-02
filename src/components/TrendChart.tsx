import ReactECharts from 'echarts-for-react';

export const TrendChart = ({ data }: { data: number[] }) => {
  const ucl = 4.35, lcl = 4.10, tgt = 4.20;
  
  const option = {
    grid: { left: 5, right: 5, top: 10, bottom: 20 },
    xAxis: {
      type: 'category',
      data: data.map((_, i) => i.toString()),
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: '#566b8a', // var(--t3)
        fontSize: 7,
        fontFamily: 'IBM Plex Mono',
        formatter: (value: string) => data[Number(value)].toFixed(2)
      }
    },
    yAxis: { show: false, type: 'value', min: lcl, max: ucl },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: (params: any) => `${params[0].value.toFixed(3)} ktex`
    },
    series: [
      {
        data: data.map(v => {
          const diff = Math.abs(v - tgt);
          const color = diff > 0.08 ? '#f87171' : diff > 0.04 ? '#fbbf24' : '#34d399';
          return {
            value: v,
            itemStyle: {
              color,
              borderRadius: [2, 2, 0, 0],
              opacity: 0.6
            }
          };
        }),
        type: 'bar',
        barWidth: '75%',
      }
    ]
  };

  return <ReactECharts option={option} style={{ height: 60, width: '100%' }} />;
};
