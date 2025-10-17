import { useEffect, useRef } from "react";
import * as echarts from "echarts";
import { useUIStore } from '@/store/ui';

interface UsageChartProps {
  data: { day: string; users: number; devices: number }[];
}

export default function UsageChart({ data }: UsageChartProps) {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);
  const theme = useUIStore((state) => state.theme);

  useEffect(() => {
    if (!chartRef.current) return;

    // Dispose do gráfico existente se o tema mudar
    if (chartInstance.current) {
      chartInstance.current.dispose();
      chartInstance.current = null;
    }

    // Inicializar ou obter instância
    chartInstance.current = echarts.init(chartRef.current, theme);

    const isDark = theme === 'dark';

    const option: echarts.EChartsOption = {
      tooltip: {
        trigger: "axis",
        axisPointer: {
          type: "cross",
        },
        backgroundColor: isDark ? '#1f2937' : '#ffffff',
        borderColor: isDark ? '#374151' : '#e5e7eb',
        textStyle: {
          color: isDark ? '#f3f4f6' : '#111827',
        },
      },
      legend: {
        data: ["Usuários", "Dispositivos"],
        textStyle: {
          color: isDark ? '#d1d5db' : '#374151',
        },
      },
      grid: {
        left: "3%",
        right: "4%",
        bottom: "3%",
        containLabel: true,
      },
      xAxis: {
        type: "category",
        boundaryGap: false,
        data: data.map((d) => d.day),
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
        type: "value",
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
          name: "Usuários",
          type: "line",
          smooth: true,
          itemStyle: {
            color: '#3b82f6',
          },
          data: data.map((d) => d.users),
        },
        {
          name: "Dispositivos",
          type: "line",
          smooth: true,
          itemStyle: {
            color: '#8b5cf6',
          },
          data: data.map((d) => d.devices),
        },
      ],
    };

    chartInstance.current.setOption(option);

    // Resize handler
    const handleResize = () => {
      chartInstance.current?.resize();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      chartInstance.current?.dispose();
    };
  }, [data, theme]);

  return <div ref={chartRef} className="w-full h-56 md:h-64 lg:h-[300px]" />;
}
