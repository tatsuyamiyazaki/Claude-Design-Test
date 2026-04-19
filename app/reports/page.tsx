import { AppLayout } from '@/components/layout/app-layout'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Calendar, Plus, ScanFace, Target, Sparkles, UsersRound, Filter, Download, Pencil } from 'lucide-react'

const REPORT_TILES = [
  { icon: ScanFace,   title: '評価サマリ',        sub: '完了率・分布・偏差' },
  { icon: Target,     title: '目標達成レポート',   sub: 'OKR / MBO 別' },
  { icon: Sparkles,   title: 'スキル分布',         sub: '部署×カテゴリ' },
  { icon: UsersRound, title: '離職リスク',         sub: 'AI 予測' },
]

const BAR_ROWS = [
  { label: 'プロダクト本部',    pct: 94, color: '#1F2C69' },
  { label: 'エンジニアリング部', pct: 82, color: '#1F2C69' },
  { label: 'デザイン部',        pct: 88, color: '#1F2C69' },
  { label: 'セールス本部',      pct: 71, color: '#D97706' },
  { label: 'コーポレート本部',  pct: 76, color: '#1F2C69' },
  { label: '経営企画室',        pct: 100, color: '#16A34A' },
]

const SCHEDULES = [
  { name: '評価週次サマリ',   recipients: '役員 6名 + HR 部長',  freq: '毎週月曜 09:00', next: '2026-04-20 09:00' },
  { name: '目標進捗レポート', recipients: '全マネージャー',       freq: '毎月 1日',        next: '2026-05-01 09:00' },
  { name: 'スキル充足ギャップ',recipients: 'HR_MANAGER',         freq: '四半期',          next: '2026-07-01 09:00' },
  { name: 'AI コスト月次',    recipients: 'ADMIN',               freq: '毎月 1日',        next: '2026-05-01 09:00' },
]

export default function ReportsPage() {
  return (
    <AppLayout breadcrumb="レポート">
      <div className="flex items-end justify-between mb-5 gap-4 flex-wrap">
        <div>
          <h1>レポート</h1>
          <div className="text-[13px] text-[#64748B] mt-1">保存済み 12件 · 定期配信 4件</div>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary"><Calendar />定期配信</Button>
          <Button variant="primary"><Plus />レポート作成</Button>
        </div>
      </div>

      {/* Tiles */}
      <div className="grid grid-cols-4 gap-3 mb-4">
        {REPORT_TILES.map(({ icon: Icon, title, sub }) => (
          <button
            key={title}
            className="flex flex-col gap-1 bg-white border border-[#E2E8F0] rounded-lg p-4 text-left cursor-pointer transition-all hover:border-[#1F2C69] hover:bg-[#EEF0F7]"
          >
            <Icon className="w-5 h-5 text-[#182253] mb-1" />
            <span className="text-[13px] font-semibold text-[#0F172A]">{title}</span>
            <span className="text-[11px] text-[#64748B]">{sub}</span>
          </button>
        ))}
      </div>

      {/* Bar chart */}
      <Card className="mb-4">
        <CardHeader>
          <CardTitle>評価完了率 — 部署別（2026上期）</CardTitle>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm"><Filter />期間</Button>
            <Button variant="secondary" size="sm"><Download />PDF</Button>
          </div>
        </CardHeader>
        <div className="flex flex-col gap-3">
          {BAR_ROWS.map((row) => (
            <div key={row.label} className="flex items-center gap-3">
              <span className="w-[150px] shrink-0 text-[12px] font-medium text-[#0F172A]">{row.label}</span>
              <div className="flex-1 h-5 bg-[#F1F5F9] rounded overflow-hidden">
                <div
                  className="h-full rounded transition-all duration-300"
                  style={{ width: `${row.pct}%`, backgroundColor: row.color }}
                />
              </div>
              <span className="w-[44px] text-right font-mono text-[12px] font-semibold tabular-nums">{row.pct}%</span>
            </div>
          ))}
        </div>
        <div className="flex gap-3.5 text-[11px] text-[#64748B] mt-3.5 pt-3.5 border-t border-[#E2E8F0]">
          {[
            { color: '#1F2C69', label: '達成' },
            { color: '#D97706', label: '要注意（< 80%）' },
            { color: '#16A34A', label: '完了' },
          ].map(({ color, label }) => (
            <span key={label} className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-[2px] shrink-0" style={{ backgroundColor: color }} />
              {label}
            </span>
          ))}
        </div>
      </Card>

      {/* Scheduled reports */}
      <Card>
        <CardHeader>
          <CardTitle>定期配信レポート</CardTitle>
        </CardHeader>
        <table className="w-full border-collapse text-[13px]">
          <thead className="bg-[#F8FAFC]">
            <tr>
              {['レポート名', '配信先', '頻度', '次回配信', ''].map((h) => (
                <th key={h} className="text-left px-3.5 py-2.5 text-[11px] font-semibold text-[#64748B] uppercase tracking-[0.06em] border-b border-[#E2E8F0]">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SCHEDULES.map((s) => (
              <tr key={s.name} className="hover:bg-[#F8FAFC]">
                <td className="px-3.5 py-3 border-b border-[#E2E8F0] font-medium">{s.name}</td>
                <td className="px-3.5 py-3 border-b border-[#E2E8F0] text-[#64748B]">{s.recipients}</td>
                <td className="px-3.5 py-3 border-b border-[#E2E8F0]">
                  <span className="inline-flex items-center text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#F1F5F9] text-[#334155] border border-[#E2E8F0]">
                    {s.freq}
                  </span>
                </td>
                <td className="px-3.5 py-3 border-b border-[#E2E8F0] font-mono tabular-nums text-[12px]">{s.next}</td>
                <td className="px-3.5 py-3 border-b border-[#E2E8F0]">
                  <Button variant="ghost" size="icon"><Pencil /></Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </AppLayout>
  )
}
