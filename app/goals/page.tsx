import { AppLayout } from '@/components/layout/app-layout'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { GitBranch, Plus, RotateCcw, Check, Clock, Link2, Sparkles } from 'lucide-react'

interface GoalCardProps {
  statusVariant: 'pending' | 'progress' | 'ok'
  statusLabel: string
  type: string
  title: string
  description: string
  pct: number
  deadline: string
  accentColor?: string
  progressColor?: string  // hex color for the bar fill
}

function GoalCard({ statusVariant, statusLabel, type, title, description, pct, deadline, accentColor, progressColor }: GoalCardProps) {
  return (
    <Card className="mb-3.5" style={accentColor ? { borderLeftWidth: 3, borderLeftColor: accentColor } : undefined}>
      <div className="flex justify-between items-start gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <Badge variant={statusVariant}>{statusLabel}</Badge>
            <span className="text-[11px] text-[#64748B]">{type}</span>
          </div>
          <h3 className="text-[15px] mb-1.5">{title}</h3>
          <div className="text-[12px] text-[#64748B] leading-relaxed">{description}</div>
        </div>
        <div className="text-right shrink-0">
          <div className="font-[Inter] text-[22px] font-bold tabular-nums">{pct}<span className="text-[13px] text-[#64748B] font-normal">%</span></div>
          <div className="text-[11px] text-[#64748B]">{deadline}</div>
        </div>
      </div>
      <Progress
        value={pct}
        className="mt-3"
        indicatorColor={progressColor}
      />
    </Card>
  )
}

export default function GoalsPage() {
  return (
    <AppLayout breadcrumb="目標（OKR/MBO）">
      <div className="flex items-end justify-between mb-5 gap-4 flex-wrap">
        <div>
          <h1>目標（OKR/MBO）</h1>
          <div className="text-[13px] text-[#64748B] mt-1">2026 Q2 — 個人目標 4件・承認待ち 1件</div>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary"><GitBranch />ツリー表示</Button>
          <Button variant="primary"><Plus />目標を追加</Button>
        </div>
      </div>

      <div className="grid grid-cols-[2fr_1fr] gap-4">
        <div>
          <GoalCard
            statusVariant="pending" statusLabel="承認待ち"
            type="OKR · 親: Q2 DAU 20%増"
            title="検索体験の刷新で週次検索利用率を+8ptに引き上げる"
            description="KR1: 検索応答時間 p95 < 300ms / KR2: 検索経由コンバージョン +12% / KR3: 「検索結果0件」率 < 4%"
            pct={42} deadline="期限 6/30"
            accentColor="#D97706"
          />
          <GoalCard
            statusVariant="progress" statusLabel="進行中"
            type="MBO · ウェイト 30%"
            title="オンボーディングドキュメント整備"
            description="新規入社者のランプアップ期間を現行45日→30日に短縮"
            pct={68} deadline="期限 5/31"
          />
          <GoalCard
            statusVariant="ok" statusLabel="完了"
            type="MBO · ウェイト 20%"
            title="プロダクト品質指標の定点観測"
            description="週次で Core Web Vitals レポートを配信"
            pct={100} deadline="4/15 完了"
            progressColor="#16A34A"
          />
        </div>

        <Card>
          <CardHeader>
            <CardTitle>承認フロー</CardTitle>
          </CardHeader>
          <div className="divide-y divide-[#E2E8F0]">
            <div className="flex gap-3 py-2.5 first:pt-0">
              <div className="w-7 h-7 rounded-full bg-[#FEF3C7] flex items-center justify-center shrink-0">
                <Clock className="w-[13px] h-[13px] text-[#B45309]" />
              </div>
              <div className="text-[13px] leading-[1.5]">
                <strong>上長承認待ち</strong>
                <div className="text-[11px] text-[#94A3B8] mt-0.5">田中 花子（マネージャー）に通知済み · 2時間前</div>
              </div>
            </div>
            <div className="flex gap-3 py-2.5">
              <div className="w-7 h-7 rounded-full bg-[#DBEAFE] flex items-center justify-center shrink-0">
                <Link2 className="w-[13px] h-[13px] text-[#1D4ED8]" />
              </div>
              <div className="text-[13px] leading-[1.5]">
                親目標「Q2 DAU 20%増」に紐付け済み
                <div className="text-[11px] text-[#94A3B8] mt-0.5">組織ツリー: 経営 → プロダクト本部 → 検索チーム</div>
              </div>
            </div>
            <div className="flex gap-3 py-2.5">
              <div className="w-7 h-7 rounded-full bg-[#F3E8FF] flex items-center justify-center shrink-0">
                <Sparkles className="w-[13px] h-[13px] text-[#6D28D9]" />
              </div>
              <div className="text-[13px] leading-[1.5]">
                AIアドバイス: <strong>KR2の計測方法</strong>を具体化すると進捗追跡しやすくなります
                <div className="text-[11px] text-[#94A3B8] mt-0.5">Claude 3.5 · 自動提案</div>
              </div>
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <Button variant="secondary" className="flex-1"><RotateCcw />差し戻し</Button>
            <Button variant="primary" className="flex-1"><Check />承認</Button>
          </div>
        </Card>
      </div>
    </AppLayout>
  )
}
