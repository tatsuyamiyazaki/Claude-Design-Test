import { AppLayout } from '@/components/layout/app-layout'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Download, Bell } from 'lucide-react'

const HEATMAP_ROWS = [
  { label: '検索チーム',       cells: [{ v: 92, bg: '#16A34A', fg: '#fff' }, { v: 78, bg: '#86EFAC', fg: '#166534' }, { v: 88, bg: '#16A34A', fg: '#fff' }, { v: 62, bg: '#BEF264', fg: '#365314' }, { v: 34, bg: '#FECACA', fg: '#991B1B' }, { v: 48, bg: '#FCA5A5', fg: '#7F1D1D' }] },
  { label: 'モバイルチーム',   cells: [{ v: 58, bg: '#BEF264', fg: '#365314' }, { v: 85, bg: '#16A34A', fg: '#fff' }, { v: 42, bg: '#FCA5A5', fg: '#7F1D1D' }, { v: 31, bg: '#FECACA', fg: '#991B1B' }, { v: 65, bg: '#BEF264', fg: '#365314' }, { v: 72, bg: '#86EFAC', fg: '#166534' }] },
  { label: 'プラットフォーム', cells: [{ v: 90, bg: '#16A34A', fg: '#fff' }, { v: 38, bg: '#FECACA', fg: '#991B1B' }, { v: 68, bg: '#BEF264', fg: '#365314' }, { v: 95, bg: '#16A34A', fg: '#fff' }, { v: 22, bg: '#FECACA', fg: '#991B1B' }, { v: 74, bg: '#86EFAC', fg: '#166534' }] },
  { label: 'AIリサーチ',       cells: [{ v: 76, bg: '#86EFAC', fg: '#166534' }, { v: 44, bg: '#FCA5A5', fg: '#7F1D1D' }, { v: 94, bg: '#16A34A', fg: '#fff' }, { v: 60, bg: '#BEF264', fg: '#365314' }, { v: 48, bg: '#FCA5A5', fg: '#7F1D1D' }, { v: 58, bg: '#BEF264', fg: '#365314' }] },
]

const HEATMAP_HEADERS = ['Backend', 'Frontend', 'Data', 'Infra', 'Design', 'PM']

export default function SkillPage() {
  return (
    <AppLayout breadcrumb="スキルマップ">
      <div className="flex items-end justify-between mb-5 gap-4 flex-wrap">
        <div>
          <h1>スキルマップ</h1>
          <div className="text-[13px] text-[#64748B] mt-1">
            プロダクト本部 · 162名 · 12スキルカテゴリ
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary"><Download />エクスポート</Button>
          <Button variant="primary"><Bell />採用アラートを確認（3）</Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Heatmap */}
        <Card>
          <CardHeader>
            <CardTitle>部署 × スキルカテゴリ ヒートマップ</CardTitle>
            <span className="text-[11px] text-[#64748B]">充足率 %</span>
          </CardHeader>
          <div className="overflow-x-auto">
            <table className="w-full text-[11px] border-separate border-spacing-[3px]">
              <thead>
                <tr>
                  <th className="text-left font-normal text-[#94A3B8] w-[130px]" />
                  {HEATMAP_HEADERS.map((h) => (
                    <th key={h} className="text-center font-semibold text-[10px] uppercase text-[#64748B] pb-1">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {HEATMAP_ROWS.map((row) => (
                  <tr key={row.label}>
                    <td className="text-[12px] font-medium text-[#0F172A] pr-2 py-0.5">{row.label}</td>
                    {row.cells.map((cell, i) => (
                      <td key={i} className="text-center">
                        <div
                          className="h-7 rounded flex items-center justify-center font-[Inter] font-medium tabular-nums text-[11px]"
                          style={{ backgroundColor: cell.bg, color: cell.fg }}
                        >
                          {cell.v}
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Radar chart */}
        <Card>
          <CardHeader>
            <CardTitle>個人レーダー — 田中 花子</CardTitle>
          </CardHeader>
          <svg viewBox="-110 -110 220 220" className="w-full max-w-[280px] mx-auto block">
            {/* Grid polygons */}
            <g fill="none" stroke="#E2E8F0" strokeWidth="1">
              <polygon points="0,-90 78,-45 78,45 0,90 -78,45 -78,-45" />
              <polygon points="0,-60 52,-30 52,30 0,60 -52,30 -52,-30" />
              <polygon points="0,-30 26,-15 26,15 0,30 -26,15 -26,-15" />
            </g>
            {/* Axis lines */}
            <g stroke="#CBD5E1" strokeWidth="1">
              <line x1="0" y1="0" x2="0" y2="-90" />
              <line x1="0" y1="0" x2="78" y2="-45" />
              <line x1="0" y1="0" x2="78" y2="45" />
              <line x1="0" y1="0" x2="0" y2="90" />
              <line x1="0" y1="0" x2="-78" y2="45" />
              <line x1="0" y1="0" x2="-78" y2="-45" />
            </g>
            {/* Data polygon */}
            <polygon
              fill="rgba(31,44,105,0.25)"
              stroke="#1F2C69"
              strokeWidth="2"
              points="0,-75 65,-38 55,32 0,70 -50,28 -62,-36"
            />
            {/* Labels */}
            <g fill="#0F172A" fontSize="10" fontFamily="Inter, sans-serif" textAnchor="middle">
              <text x="0" y="-96">Backend</text>
              <text x="90" y="-48">Frontend</text>
              <text x="90" y="55">Data</text>
              <text x="0" y="104">Infra</text>
              <text x="-90" y="55">Design</text>
              <text x="-90" y="-48">PM</text>
            </g>
          </svg>
          <div className="flex justify-around mt-2.5 text-[11px] text-[#64748B]">
            <div>現在 <strong style={{ color: '#1F2C69' }}>●</strong></div>
            <div>希望役職要件 <strong style={{ color: '#CBD5E1' }}>○</strong></div>
          </div>
        </Card>
      </div>
    </AppLayout>
  )
}
