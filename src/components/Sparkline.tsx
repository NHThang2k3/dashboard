import ReactECharts from 'echarts-for-react';

export const Sparkline = ({ data }: { data: number[] }) => {
  if (!data || !data.length) return null;

  const option = {
    xAxis: { type: 'category', show: false },
    yAxis: { type: 'value', show: false, min: 'dataMin', max: 'dataMax' },
    series: [
      {
        data,
        type: 'line',
        smooth: true,
        showSymbol: false,
        lineStyle: {
          color: '#60a5fa', // var(--in)
          width: 1.5,
        }
      }
    ],
    grid: { left: 0, right: 0, top: 0, bottom: 0 }
  };

  return <ReactECharts option={option} style={{ width: 56, height: 20 }} opts={{ renderer: 'svg' }} />;
};
