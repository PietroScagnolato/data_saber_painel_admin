import { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import type { EChartsType } from 'echarts';
import { useUIStore } from '@/store/ui';

interface CompanyStatusChartProps {
  data: Array<{ name: string; value: number; color: string }>;
}

export function CompanyStatusChart({ data }: CompanyStatusChartProps) {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstanceRef = useRef<EChartsType | null>(null);
  const theme = useUIStore((state) => state.theme);

  useEffect(() => {
    if (!chartRef.current) return;

    // Dispose do gráfico existente se o tema mudar
    if (chartInstanceRef.current) {
      chartInstanceRef.current.dispose();
      chartInstanceRef.current = null;
    }

    // Inicializa com o tema correto
    chartInstanceRef.current = echarts.init(chartRef.current, theme);

    const isDark = theme === 'dark';

    const option = {
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow',
        },
        backgroundColor: isDark ? '#1f2937' : '#ffffff',
        borderColor: isDark ? '#374151' : '#e5e7eb',
        textStyle: {
          color: isDark ? '#f3f4f6' : '#111827',
        },
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true,
      },
      xAxis: {
        type: 'category',
        data: data.map((item) => item.name),
        axisTick: {
          alignWithLabel: true,
        },
        axisLabel: {
          color: isDark ? '#d1d5db' : '#374151',
        },
        axisLine: {
          lineStyle: {
            color: isDark ? '#374151' : '#e5e7eb',
          },
        },
      },
      yAxis: {
        type: 'value',
        axisLabel: {
          color: isDark ? '#d1d5db' : '#374151',
        },
        axisLine: {
          lineStyle: {
            color: isDark ? '#374151' : '#e5e7eb',
          },
        },
        splitLine: {
          lineStyle: {
            color: isDark ? '#374151' : '#e5e7eb',
          },
        },
      },
      series: [
        {
          name: 'Empresas',
          type: 'bar',
          barWidth: '60%',
          data: data.map((item) => ({
            value: item.value,
            itemStyle: { color: item.color },
          })),
          label: {
            show: true,
            position: 'top',
            fontWeight: 'bold',
            color: isDark ? '#f3f4f6' : '#111827',
          },
        },
      ],
    };

    chartInstanceRef.current.setOption(option);

    const handleResize = () => {
      chartInstanceRef.current?.resize();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [data, theme]);

  useEffect(() => {
    return () => {
      chartInstanceRef.current?.dispose();
    };
  }, []);

  return <div ref={chartRef} className="w-full h-64 md:h-80" />;
}
