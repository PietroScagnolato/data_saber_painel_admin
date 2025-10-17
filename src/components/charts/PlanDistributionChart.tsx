import { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import type { EChartsType } from 'echarts';
import { useUIStore } from '@/store/ui';

interface PlanDistributionChartProps {
  data: Array<{ name: string; value: number }>;
}

export function PlanDistributionChart({ data }: PlanDistributionChartProps) {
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
        trigger: 'item',
        formatter: '{b}: {c} ({d}%)',
        backgroundColor: isDark ? '#1f2937' : '#ffffff',
        borderColor: isDark ? '#374151' : '#e5e7eb',
        textStyle: {
          color: isDark ? '#f3f4f6' : '#111827',
        },
      },
      legend: {
        bottom: '5%',
        left: 'center',
        textStyle: {
          color: isDark ? '#d1d5db' : '#374151',
        },
      },
      series: [
        {
          name: 'Distribuição de Planos',
          type: 'pie',
          radius: ['40%', '70%'],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 10,
            borderColor: isDark ? '#111827' : '#fff',
            borderWidth: 2,
          },
          label: {
            show: false,
            position: 'center',
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 20,
              fontWeight: 'bold',
              color: isDark ? '#f3f4f6' : '#111827',
            },
          },
          labelLine: {
            show: false,
          },
          data: data,
        },
      ],
      color: ['#3b82f6', '#8b5cf6', '#ec4899'],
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
