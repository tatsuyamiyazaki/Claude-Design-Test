import { AppLayout } from '@/components/layout/app-layout'
import { KpiCard } from '@/components/kpi-card'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Check, AlertTriangle, Sparkles, Filter, Download, ChevronRight, Users } from 'lucide-react'

const AVATAR_COLORS: Record<string, string> = {
  c1: '#1F2C69', c2: '#7C3AED', c3: '#16A34A',
  c4: '#2563EB', c5: '#DC2626', c6: '#475569',
  c7: '#0891B2', c8: '#DB2777',
}

function Avatar({ initials, color }: { initials: string; color: string }) {
  return (
    <span
      className="w-7 h-7 rounded-full text-white flex items-center justify-center text-[10px] font-semibold font-[Inter] shrink-0"
      style={{ backgroundColor: AVATAR_COLORS[color] ?? color }}
    >
      {initials}
    </span>
  )
}

const ROWS = [
  { initials: 'YT', color: 'c1', name: '山田 太郎',  id: 'emp-00342', dept: 'プロダクト本部',   role: 'シニアエンジニア', reviewers: '5 / 5',  pct: 100, statusVariant: 'ok' as const,       statusLabel: '完了',           barColor: undefined },
  { initials: 'HK', color: 'c3', name: '橋本 健一',  id: 'emp-00189', dept: 'エンジニアリング部', role: 'マネージャー',     reviewers: '4 / 6',  pct: 67,  statusVariant: 'progress' as const,  statusLabel: '進行中',         barColor: undefined },
  { initials: 'MK', color: 'c2', name: '松本 京子',  id: 'emp-00487', dept: 'デザイン部',        role: 'リードデザイナー', reviewers: '2 / 3',  pct: 67,  statusVariant: 'pending' as const,   statusLabel: '期限近',         barColor: '#D97706' },
  { initials: 'ST', color: 'c4', name: '佐藤 智子',  id: 'emp-00611', dept: 'セールス本部',      role: 'AE',              reviewers: '2 / 3',  pct: 67,  statusVariant: 'danger' as const,    statusLabel: '統計的有意性不足', barColor: '#DC2626' },
  { initials: 'AK', color: 'c5', name: '秋元 真一',  id: 'emp-00108', dept: '経営企画室',        role: '室長',             reviewers: '8 / 8',  pct: 100, statusVariant: 'ai' as const,        statusLabel: 'マイルド化済',   barColor: undefined },
  { initials: 'NT', color: 'c7', name: '中村 大輔',  id: 'emp-00723', dept: 'プロダクト本部',   role: 'PM',              reviewers: '3 / 5',  pct: 60,  statusVariant: 'progress' as const,  statusLabel: '進行中',         barColor: undefined },
]

export default function EvaluationPage() {
  return (
    <AppLayout breadcrumb="360度評価">
      <div className="flex items-end justify-between mb-5 gap-4 flex-wrap">
        <div>
          <h1>360度評価 — 2026年度上期</h1>
          <div className="text-[13px] text-[#64748B] mt-1">
            評価期間：2026-04-01 〜 2026-04-30（残り12日）・最低評価者数 3名
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary"><Users />代替評価者を割当</Button>
          <Button variant="primary"><Check />サイクルを確定</Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3.5 mb-4">
        <KpiCard label="提出済み" value="2,847" subtitle="総依頼数 3,628" delta="78.5%" deltaUp={true}
          icon={<Check />} iconBg="bg-[#ECFDF5]" iconColor="text-[#15803D]" />
        <KpiCard label="最低評価者数未達" value="12" subtitle="被評価者のうち" delta="要対応" deltaUp={false}
          icon={<AlertTriangle />} iconBg="bg-[#FEF3C7]" iconColor="text-[#B45309]" />
        <KpiCard
          label="AI品質ゲート通過率"
          value={<>94.1<span className="text-sm text-[#64748B] font-normal">%</span></>}
          subtitle="平均2.3ターン" delta="↑ 8pt" deltaUp={true}
          icon={<Sparkles />} iconBg="bg-[#F3E8FF]" iconColor="text-[#6D28D9]" />
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">全体進捗</TabsTrigger>
          <TabsTrigger value="byreviewer">評価者別</TabsTrigger>
          <TabsTrigger value="byreviewee">被評価者別</TabsTrigger>
          <TabsTrigger value="appeals">異議申立て</TabsTrigger>
        </TabsList>
        <TabsContent value="all">
          <Card>
            <CardHeader>
              <CardTitle>被評価者別 進捗</CardTitle>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm"><Filter />フィルタ</Button>
                <Button variant="secondary" size="sm"><Download />CSV</Button>
              </div>
            </CardHeader>
            <table className="w-full border-collapse text-[13px]">
              <thead className="bg-[#F8FAFC]">
                <tr>
                  <th className="text-left px-3.5 py-2.5 text-[11px] font-semibold text-[#64748B] uppercase tracking-[0.06em] border-b border-[#E2E8F0]">被評価者</th>
                  <th className="text-left px-3.5 py-2.5 text-[11px] font-semibold text-[#64748B] uppercase tracking-[0.06em] border-b border-[#E2E8F0]">部署 / 役職</th>
                  <th className="text-left px-3.5 py-2.5 text-[11px] font-semibold text-[#64748B] uppercase tracking-[0.06em] border-b border-[#E2E8F0] w-[140px]">評価者</th>
                  <th className="text-left px-3.5 py-2.5 text-[11px] font-semibold text-[#64748B] uppercase tracking-[0.06em] border-b border-[#E2E8F0] w-[200px]">進捗</th>
                  <th className="text-left px-3.5 py-2.5 text-[11px] font-semibold text-[#64748B] uppercase tracking-[0.06em] border-b border-[#E2E8F0]">ステータス</th>
                  <th className="border-b border-[#E2E8F0]" />
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr key={row.id} className="hover:bg-[#F8FAFC] cursor-pointer">
                    <td className="px-3.5 py-3 border-b border-[#E2E8F0]">
                      <div className="flex items-center gap-2">
                        <Avatar initials={row.initials} color={row.color} />
                        <div>
                          <div className="font-medium text-[13px]">{row.name}</div>
                          <div className="text-[11px] text-[#64748B]">{row.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3.5 py-3 border-b border-[#E2E8F0]">
                      {row.dept}<br />
                      <span className="text-[11px] text-[#64748B]">{row.role}</span>
                    </td>
                    <td className="px-3.5 py-3 border-b border-[#E2E8F0] font-mono tabular-nums">{row.reviewers}</td>
                    <td className="px-3.5 py-3 border-b border-[#E2E8F0]">
                      <div className="flex items-center gap-2">
                        <Progress
                          value={row.pct}
                          className="flex-1 min-w-0"
                          indicatorColor={row.barColor}
                        />
                        <span className="font-mono text-[12px] tabular-nums shrink-0">{row.pct}%</span>
                      </div>
                    </td>
                    <td className="px-3.5 py-3 border-b border-[#E2E8F0]">
                      <Badge variant={row.statusVariant}>{row.statusLabel}</Badge>
                    </td>
                    <td className="px-3.5 py-3 border-b border-[#E2E8F0]">
                      <Button variant="ghost" size="icon"><ChevronRight /></Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </TabsContent>
        <TabsContent value="byreviewer">
          <Card><p className="text-[13px] text-[#64748B] py-4">評価者別のコンテンツがここに入ります。</p></Card>
        </TabsContent>
        <TabsContent value="byreviewee">
          <Card><p className="text-[13px] text-[#64748B] py-4">被評価者別のコンテンツがここに入ります。</p></Card>
        </TabsContent>
        <TabsContent value="appeals">
          <Card><p className="text-[13px] text-[#64748B] py-4">異議申立てのコンテンツがここに入ります。</p></Card>
        </TabsContent>
      </Tabs>
    </AppLayout>
  )
}
