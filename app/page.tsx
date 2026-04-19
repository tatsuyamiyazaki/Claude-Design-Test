import { AppLayout } from '@/components/layout/app-layout'
import { KpiCard } from '@/components/kpi-card'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  CheckCircle2,
  Target,
  Scale,
  Download,
  Play,
  CheckCircle,
  CircleCheckBig,
  Sparkles,
  TriangleAlert,
  UserPlus,
} from 'lucide-react'

// ---- Static data for design showcase ----

const KPI_ITEMS = [
  {
    label: '評価完了率',
    value: (
      <>
        78.4<span className="text-sm text-[#64748B] font-normal">%</span>
      </>
    ),
    subtitle: '978 / 1,248名',
    delta: '↑ 12.3pt',
    deltaUp: true,
    icon: <CheckCircle2 />,
    iconBg: 'bg-[#EEF0F7]',
    iconColor: 'text-[#182253]',
  },
  {
    label: '目標達成率',
    value: (
      <>
        64.2<span className="text-sm text-[#64748B] font-normal">%</span>
      </>
    ),
    subtitle: '2026 Q1',
    delta: '↑ 3.1pt',
    deltaUp: true,
    icon: <Target />,
    iconBg: 'bg-[#DBEAFE]',
    iconColor: 'text-[#1D4ED8]',
  },
  {
    label: '未処理 異議申立て',
    value: '7',
    subtitle: 'うち3件が期限3日以内',
    delta: '要対応',
    deltaUp: false,
    icon: <Scale />,
    iconBg: 'bg-[#FEE2E2]',
    iconColor: 'text-[#B91C1C]',
  },
]

const TASKS = [
  {
    done: true,
    text: '評価サイクル「2026上期」を開始',
    meta: '09:14 完了',
  },
  {
    done: false,
    text: '異議申立て #A-0247 の審査',
    meta: '期限：明日 18:00',
  },
  {
    done: false,
    text: 'エンジニアリング部の代替評価者を割当',
    meta: '4名が最低評価者数未達',
  },
  {
    done: false,
    text: 'マイルド化プレビューを承認',
    meta: 'AI変換が12件完了',
  },
]

const ACTIVITIES = [
  {
    icon: <CircleCheckBig className="w-[13px] h-[13px]" style={{ color: '#15803D' }} />,
    iconBg: 'bg-[#ECFDF5]',
    content: (
      <>
        <strong>田中 花子</strong>がチーム目標「Q2 DAU 20%増」を承認
      </>
    ),
    time: '15分前',
  },
  {
    icon: <Sparkles className="w-[13px] h-[13px]" style={{ color: '#6D28D9' }} />,
    iconBg: 'bg-[#F3E8FF]',
    content: (
      <>
        AIマイルド化変換 <strong>12件</strong>が完了。HR承認プレビュー待ち
      </>
    ),
    time: '47分前',
  },
  {
    icon: <TriangleAlert className="w-[13px] h-[13px]" style={{ color: '#B45309' }} />,
    iconBg: 'bg-[#FEF3C7]',
    content: 'プロダクト本部の4名が最低評価者数（3名）未達',
    time: '1時間前',
  },
  {
    icon: <UserPlus className="w-[13px] h-[13px]" style={{ color: '#1D4ED8' }} />,
    iconBg: 'bg-[#DBEAFE]',
    content: (
      <>
        新規社員 <strong>3名</strong>がCSV一括登録されました
      </>
    ),
    time: '2時間前',
  },
]

export default function DashboardPage() {
  return (
    <AppLayout breadcrumb="ダッシュボード">
      {/* Page header */}
      <div className="flex items-end justify-between mb-5 gap-4 flex-wrap">
        <div>
          <h1>ダッシュボード</h1>
          <div className="text-[13px] text-[#64748B] mt-1">
            2026年度上期 評価サイクル — 進行中（残り 12日）
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary">
            <Download /> レポート出力
          </Button>
          <Button variant="primary">
            <Play /> 新規サイクル
          </Button>
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-3 gap-3.5 mb-4">
        {KPI_ITEMS.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </div>

      {/* Chart + Tasks */}
      <div className="grid grid-cols-[2fr_1fr] gap-4 mb-4">
        {/* Score trend chart */}
        <Card>
          <CardHeader>
            <CardTitle>評価スコア推移（過去3サイクル）</CardTitle>
            <Badge variant="ai">AI分析済</Badge>
          </CardHeader>
          <div className="h-[180px] bg-gradient-to-b from-[rgba(31,44,105,0.1)] to-transparent rounded-md relative mt-1">
            <svg viewBox="0 0 500 180" preserveAspectRatio="none" className="w-full h-full">
              <defs>
                <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#1F2C69" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#1F2C69" stopOpacity="0" />
                </linearGradient>
              </defs>
              <polyline
                fill="url(#g1)"
                stroke="none"
                points="0,120 60,110 130,95 210,80 290,72 370,50 440,42 500,30 500,180 0,180"
              />
              <polyline
                fill="none"
                stroke="#1F2C69"
                strokeWidth="2.5"
                points="0,120 60,110 130,95 210,80 290,72 370,50 440,42 500,30"
              />
              <g fill="#1F2C69">
                <circle cx="60" cy="110" r="3" />
                <circle cx="210" cy="80" r="3" />
                <circle cx="370" cy="50" r="3" />
              </g>
              <polyline
                fill="none"
                stroke="#7C3AED"
                strokeWidth="2"
                strokeDasharray="4 3"
                points="0,135 60,128 130,122 210,108 290,98 370,80 440,70 500,60"
              />
            </svg>
          </div>
          <div className="flex justify-between text-[10px] font-mono text-[#64748B] mt-1.5 px-1">
            <span>2024下期</span>
            <span>2025上期</span>
            <span>2025下期</span>
            <span>2026上期</span>
          </div>
          <div className="flex gap-4 text-[11px] text-[#64748B] mt-2.5">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-0.5 bg-[#1F2C69] inline-block" />
              総合評価点
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-0.5 border-b border-dashed border-[#7C3AED] inline-block" />
              360度評価点
            </span>
          </div>
        </Card>

        {/* Today's tasks */}
        <Card>
          <CardHeader>
            <CardTitle>本日のタスク</CardTitle>
            <a className="text-[12px] text-[#1F2C69] cursor-pointer hover:underline">全て見る</a>
          </CardHeader>
          <div className="divide-y divide-[#E2E8F0]">
            {TASKS.map((task) => (
              <div key={task.text} className="flex items-start gap-3 py-2.5 first:pt-0">
                <div
                  className={`w-[18px] h-[18px] border rounded flex items-center justify-center shrink-0 mt-0.5 ${
                    task.done
                      ? 'bg-[#16A34A] border-[#16A34A] text-white text-[11px] font-bold'
                      : 'border-[#CBD5E1] bg-white'
                  }`}
                >
                  {task.done && <CheckCircle className="w-3 h-3" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div
                    className={`text-[13px] ${task.done ? 'text-[#64748B] line-through' : 'text-[#0F172A]'}`}
                  >
                    {task.text}
                  </div>
                  <div className="text-[11px] text-[#94A3B8] mt-0.5">{task.meta}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent activity */}
      <Card>
        <CardHeader>
          <CardTitle>最近の組織アクティビティ</CardTitle>
        </CardHeader>
        <div className="divide-y divide-[#E2E8F0]">
          {ACTIVITIES.map((act, i) => (
            <div key={i} className="flex gap-3 py-2.5 first:pt-0">
              <div
                className={`w-7 h-7 rounded-full ${act.iconBg} flex items-center justify-center shrink-0`}
              >
                {act.icon}
              </div>
              <div className="flex-1 text-[13px] leading-[1.5]">
                {act.content}
                <div className="text-[11px] text-[#94A3B8] mt-0.5">{act.time}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </AppLayout>
  )
}
