import { AppLayout } from '@/components/layout/app-layout'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { GitCompareArrows, History, Plus, ChevronDown, ChevronRight, Building2, Folder, Pencil, Info } from 'lucide-react'
import { cn } from '@/lib/utils'

interface OrgNodeProps {
  level: 0 | 1 | 2
  expanded?: boolean
  label: string
  count: number
  extra?: React.ReactNode
}

function OrgNode({ level, expanded, label, count, extra }: OrgNodeProps) {
  const indent = level === 1 ? 'pl-6' : level === 2 ? 'pl-[46px]' : ''
  return (
    <div className={cn('flex items-center gap-2 px-2.5 py-[7px] rounded-md cursor-pointer hover:bg-[#F8FAFC] text-[13px]', indent, level === 0 && 'font-semibold')}>
      {expanded ? <ChevronDown className="w-3.5 h-3.5 text-[#64748B] shrink-0" /> : <ChevronRight className="w-3.5 h-3.5 text-[#64748B] shrink-0" />}
      {level === 0 ? <Building2 className="w-3.5 h-3.5 text-[#1F2C69] shrink-0" /> : <Folder className="w-3.5 h-3.5 text-[#1F2C69] shrink-0" />}
      <span className="flex-1">{label}</span>
      <span className="font-mono text-[11px] text-[#64748B] bg-[#F1F5F9] px-1.5 py-px rounded-full">{count}</span>
      {extra}
    </div>
  )
}

const KV_ROWS = [
  { k: '組織コード',     v: 'org-2041',              mono: true },
  { k: '親組織',         v: 'プロダクト本部',          mono: false },
  { k: 'マネージャー',   v: '田中 花子',               mono: false },
  { k: 'メンバー数',     v: '28名',                   mono: true },
  { k: '発令日',         v: '2024-10-01',             mono: true },
  { k: 'コストセンター', v: 'CC-PROD-SEARCH',         mono: true },
]

export default function OrgPage() {
  return (
    <AppLayout breadcrumb="組織体制">
      <div className="flex items-end justify-between mb-5 gap-4 flex-wrap">
        <div>
          <h1>組織体制</h1>
          <div className="text-[13px] text-[#64748B] mt-1">
            1,248名 · 12本部 · 48部署 · 有効日 2026-04-01
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary"><GitCompareArrows />有効日で比較</Button>
          <Button variant="secondary"><History />履歴</Button>
          <Button variant="primary"><Plus />組織を追加</Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Org tree */}
        <Card>
          <CardHeader>
            <CardTitle>組織ツリー</CardTitle>
            <span className="text-[11px] text-[#64748B]">クリックで展開</span>
          </CardHeader>
          <div className="flex flex-col gap-0.5">
            <OrgNode level={0} expanded label="SUNBIT 株式会社" count={1248} />
            <OrgNode level={1} expanded label="プロダクト本部" count={162} extra={<Badge variant="ok">本部長: 田中 花子</Badge>} />
            <OrgNode level={2} expanded label="検索チーム" count={28} />
            <OrgNode level={2} label="モバイルチーム" count={41} />
            <OrgNode level={2} label="プラットフォームチーム" count={35} />
            <OrgNode level={2} label="AI リサーチチーム" count={24} />
            <OrgNode level={1} label="エンジニアリング部" count={284} />
            <OrgNode level={1} label="デザイン部" count={58} />
            <OrgNode level={1} label="セールス本部" count={196} />
            <OrgNode level={1} label="コーポレート本部" count={108} />
            <OrgNode level={1} label="経営企画室" count={14} />
          </div>
        </Card>

        {/* Detail */}
        <Card>
          <CardHeader>
            <CardTitle>検索チーム — 詳細</CardTitle>
            <Button variant="ghost" size="sm"><Pencil />編集</Button>
          </CardHeader>
          <div className="flex flex-col">
            {KV_ROWS.map((row) => (
              <div key={row.k} className="flex py-2 border-b border-dashed border-[#E2E8F0] last:border-0 text-[12px]">
                <span className="w-[120px] shrink-0 text-[#64748B]">{row.k}</span>
                <span className={cn('flex-1 font-medium', row.mono && 'font-mono tabular-nums')}>{row.v}</span>
              </div>
            ))}
            <div className="flex py-2 text-[12px]">
              <span className="w-[120px] shrink-0 text-[#64748B]">ステータス</span>
              <span><Badge variant="ok">有効</Badge></span>
            </div>
          </div>

          <h3 className="text-[13px] mt-4 mb-2">メンバー構成</h3>
          <div className="flex gap-1.5 flex-wrap">
            {['Backend 11', 'Frontend 7', 'Data 5', 'PM 2', 'Designer 2', 'EM 1'].map((chip) => (
              <span key={chip} className="inline-flex items-center text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#F1F5F9] text-[#334155] border border-[#E2E8F0]">
                {chip}
              </span>
            ))}
          </div>

          <div className="mt-3.5 flex gap-2.5 items-start bg-[#DBEAFE] border border-[#2563EB] text-[#1D4ED8] px-3 py-2.5 rounded-md text-[12px] leading-relaxed">
            <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            <div>
              次回組織改編予定: <strong>2026-10-01</strong> に「AI 検索チーム」として分社化予定（下書きあり）
            </div>
          </div>
        </Card>
      </div>
    </AppLayout>
  )
}
