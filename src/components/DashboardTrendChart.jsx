import { useEffect, useRef } from 'react'
import {
  CategoryScale,
  Chart,
  Filler,
  LineController,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
} from 'chart.js'

Chart.register(CategoryScale, LinearScale, PointElement, LineElement, LineController, Tooltip, Filler)

export function DashboardTrendChart({
  title,
  subtitle,
  labels,
  values,
  color = '#2563eb',
  yFormat,
  emptyText = 'No chart data available yet.',
}) {
  const canvasRef = useRef(null)
  const chartRef = useRef(null)
  const hasData = values.some((value) => value > 0)

  useEffect(() => {
    if (!canvasRef.current || !hasData) {
      if (chartRef.current) {
        chartRef.current.destroy()
        chartRef.current = null
      }
      return undefined
    }

    chartRef.current?.destroy()

    const context = canvasRef.current.getContext('2d')
    const gradient = context.createLinearGradient(0, 0, 0, 260)
    gradient.addColorStop(0, `${color}33`)
    gradient.addColorStop(1, `${color}00`)

    chartRef.current = new Chart(context, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            data: values,
            borderColor: color,
            backgroundColor: gradient,
            fill: true,
            tension: 0.38,
            borderWidth: 3,
            pointRadius: 0,
            pointHoverRadius: 5,
            pointBackgroundColor: color,
            pointHoverBackgroundColor: color,
            pointHoverBorderColor: '#ffffff',
            pointHoverBorderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            displayColors: false,
            backgroundColor: '#0f172a',
            padding: 12,
            callbacks: {
              label(context) {
                const value = context.parsed.y ?? 0
                return yFormat ? yFormat(value) : `${value}`
              },
            },
          },
        },
        scales: {
          x: {
            grid: {
              color: 'rgba(148, 163, 184, 0.14)',
              drawBorder: false,
            },
            ticks: {
              color: '#64748b',
            },
          },
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(148, 163, 184, 0.14)',
              drawBorder: false,
            },
            ticks: {
              color: '#64748b',
              callback(value) {
                return yFormat ? yFormat(Number(value)) : value
              },
            },
          },
        },
      },
    })

    return () => {
      chartRef.current?.destroy()
      chartRef.current = null
    }
  }, [color, hasData, labels, values, yFormat])

  return (
    <div className="card border-0 shadow-sm portal-card">
      <div className="card-body p-4">
        <div className="d-flex flex-wrap align-items-start justify-content-between gap-2 mb-3">
          <div>
            <h2 className="h5 fw-semibold mb-1">{title}</h2>
            {subtitle && <p className="text-muted small mb-0">{subtitle}</p>}
          </div>
        </div>
        <div className="dashboard-chart-wrap">
          {hasData ? (
            <canvas ref={canvasRef} aria-label={title} role="img" />
          ) : (
            <div className="dashboard-chart-empty rounded-3 d-flex align-items-center justify-content-center text-muted small">
              {emptyText}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
