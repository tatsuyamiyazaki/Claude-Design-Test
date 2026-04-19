import { AppLayout } from '@/components/layout/app-layout'
import { KpiCard } from '@/components/kpi-card'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Filter, Download, Clock, CheckCircle2, Scale, MessageSquare, X, Check } from 'lucide-react'

const AVATAR_COLORS: Record<string, string> = {
  c1: '#1F2C69', c2: '#7C3AED', c4: '#2563EB',
}

function Avatar({ initials, color }: { initials: string; color: string }) {
  return (
    <span className="w-7 h-7 rounded-full text-white flex items-center justify-center text-[10px] font-semibold font-[Inter] shrink-0" style={{ backgroundColor: AVATAR_COLORS[color] }}>
      {initials}
    </span>
  )
}

interface AppealItemProps {
  id: string
  urgencyVariant: 'danger' | 'pending' | 'progress'
  urgencyLabel: string
  category: string
  title: string
  petitioner: { initials: string; color: string; name: string; empId: string; submitted: string }
  description?: string
  accentColor?: string
}

function AppealItem({ id, urgencyVariant, urgencyLabel, category, title, petitioner, description, accentColor }: AppealItemProps) {
  return (
    <div
      className="p-3.5 border border-[#E2E8F0] rounded-lg mb-2.5 last:mb-0 bg-white"
      style={accentColor ? { borderLeftWidth: 3, borderLeftColor: accentColor } : undefined}
    >
      <div className="flex justify-between gap-3 mb-2.5">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="font-mono text-[12px] text-[#64748B]">{id}</span>
            <Badge variant={urgencyVariant}>{urgencyLabel}</Badge>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#F1F5F9] text-[#334155]">
              {category}
            </span>
          </div>
          <h3 className="text-[15px]">{title}</h3>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Avatar initials={petitioner.initials} color={petitioner.color} />
          <div>
            <div className="text-[13px] font-medium">{petitioner.name}</div>
            <div className="text-[11px] text-[#64748B]">{petitioner.empId} · 提出 {petitioner.submitted}</div>
          </div>
        </div>
      </div>
      {description && (
        <div className="text-[12px] text-[#64748B] bg-[#F8FAFC] px-3 py-2.5 rounded-md leading-relaxed mb-2.5">
          {description}
        </div>
      )}
      <div className="flex gap-2">
        <Button variant="secondary" size="sm"><MessageSquare />補足を依頼</Button>
        <Button variant="secondary" size="sm"><X />却下</Button>
        <Button variant="primary" size="sm"><Check />是正に進む</Button>
      </div>
    </div>
  )
}

export default function AppealsPage() {
  return (
    <AppLayout breadcrumb="異議申立て">
      <div className="flex items-end justify-between mb-5 gap-4 flex-wrap">
        <div>
          <h1>異議申立て</h1>
          <div className="text-[13px] text-[#64748B] mt-1">審査対象 7件 · うち期限3日以内 3件</div>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary"><Filter />絞り込み</Button>
          <Button variant="secondary"><Download />履歴を出力</Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3.5 mb-4">
        <KpiCard label="審査中" value="7" subtitle="平均 3.2日" delta="3件期限近" deltaUp={false}
          icon={<Clock />} iconBg="bg-[#FEF3C7]" iconColor="text-[#B45309]" />
        <KpiCard label="今期完了" value="24" subtitle="是正 11 / 却下 13" delta="平均 5.1日" deltaUp={true}
          icon={<CheckCircle2 />} iconBg="bg-[#ECFDF5]" iconColor="text-[#15803D]" />
        <KpiCard
          label="是正率"
          value={<>45.8<span className="text-sm text-[#64748B] font-normal">%</span></>}
          subtitle="昨期 38.9%" delta="↑ 6.9pt" deltaUp={true}
          icon={<Scale />} iconBg="bg-[#DBEAFE]" iconColor="text-[#1D4ED8]" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>審査対象 — 優先度順</CardTitle>
        </CardHeader>
        <AppealItem
          id="#A-0247"
          urgencyVariant="danger" urgencyLabel="期限 2日以内"
          category="総合評価点への申立て"
          title="匿名性の担保に疑問があるため、評価プロセスの開示を求めます"
          petitioner={{ initials: 'YT', color: 'c1', name: '山田 太郎', empId: 'emp-00342', submitted: '2026-04-11' }}
          description="今期の 360 度評価で特定のコメントが個人を特定しうる内容であった。最低評価者数が 3 名と少なかったことから、匿名性の担保に疑問があり、評価プロセスの検証を依頼したい。"
          accentColor="#DC2626"
        />
        <AppealItem
          id="#A-0246"
          urgencyVariant="pending" urgencyLabel="期限 5日"
          category="フィードバック文面への申立て"
          title="マイルド化変換の結果、元の意図と異なる表現になっている"
          petitioner={{ initials: 'HK', color: 'c4', name: '橋本 健一', empId: 'emp-00189', submitted: '2026-04-14' }}
          description="受領したフィードバックの一部について、AI マイルド化変換後の表現がオリジナルと大きく異なっており、コーチングの意図が正確に伝わっていない可能性がある。原文の確認を希望する。"
        />
        <AppealItem
          id="#A-0244"
          urgencyVariant="progress" urgencyLabel="期限 8日"
          category="等級判定への申立て"
          title="等級判定の根拠に目標達成の実績が十分に反映されていない"
          petitioner={{ initials: 'MK', color: 'c2', name: '松本 京子', empId: 'emp-00487', submitted: '2026-04-09' }}
        />
      </Card>
    </AppLayout>
  )
}
