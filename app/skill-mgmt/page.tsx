import { AppLayout } from '@/components/layout/app-layout'
import { KpiCard } from '@/components/kpi-card'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Settings2, Upload, Filter, Plus, Sparkles, UserCheck, Clock, Pencil, X, Check } from 'lucide-react'

const AVATAR_COLORS: Record<string, string> = {
  c1: '#1F2C69', c2: '#7C3AED', c3: '#16A34A',
  c4: '#2563EB', c5: '#DC2626', c6: '#475569',
}

function Avatar({ initials, color }: { initials: string; color: string }) {
  return (
    <span className="w-7 h-7 rounded-full text-white flex items-center justify-center text-[10px] font-semibold font-[Inter] shrink-0" style={{ backgroundColor: AVATAR_COLORS[color] }}>
      {initials}
    </span>
  )
}

const SKILLS = [
  { name: 'TypeScript',       desc: 'Webフロント・バックエンド',     category: 'Frontend',   catColor: undefined,                      holders: 412 },
  { name: 'PostgreSQL',       desc: 'RDB 設計・最適化',              category: 'Data',       catColor: undefined,                      holders: 287 },
  { name: 'LLM アプリ開発',   desc: 'Claude / GPT API・RAG',        category: 'AI',         catColor: { bg: '#F3E8FF', fg: '#6D28D9' }, holders: 142 },
  { name: 'Figma',            desc: 'UI デザイン・プロトタイピング',   category: 'Design',     catColor: undefined,                      holders: 94  },
  { name: 'OKR 運用',         desc: '目標設計・進捗管理',             category: 'Management', catColor: undefined,                      holders: 68  },
  { name: '日英ビジネス英語', desc: '対外折衝・技術ドキュメント',     category: 'Language',   catColor: undefined,                      holders: 156 },
]

const PENDING = [
  {
    initials: 'HK', color: 'c4', name: '橋本 健一', dept: 'エンジニアリング部',
    skill: 'LLM アプリ開発', level: 3,
    comment: '社内 RAG システムの設計と実装をリード。Claude API を用いた評価コメント品質チェックも担当。',
  },
  {
    initials: 'MK', color: 'c2', name: '松本 京子', dept: 'デザイン部',
    skill: 'Figma', level: 5,
    comment: 'デザインシステム全体を Figma で構築。Variables・Components の運用ルール整備まで実施。',
  },
]

export default function SkillMgmtPage() {
  return (
    <AppLayout breadcrumb="スキル管理">
      <div className="flex items-end justify-between mb-5 gap-4 flex-wrap">
        <div>
          <h1>スキル管理</h1>
          <div className="text-[13px] text-[#64748B] mt-1">マスタ 84スキル · 本人申告 89.2% · 承認待ち 23件</div>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary"><Settings2 />マスタを編集</Button>
          <Button variant="primary"><Upload />CSV 一括登録</Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3.5 mb-4">
        <KpiCard label="登録済みスキル" value="84" subtitle="6カテゴリ" delta="+3 今月" deltaUp={true}
          icon={<Sparkles />} iconBg="bg-[#EEF0F7]" iconColor="text-[#182253]" />
        <KpiCard label="本人申告率"
          value={<>89.2<span className="text-sm text-[#64748B] font-normal">%</span></>}
          subtitle="1,113 / 1,248名" delta="↑ 4.1pt" deltaUp={true}
          icon={<UserCheck />} iconBg="bg-[#ECFDF5]" iconColor="text-[#15803D]" />
        <KpiCard label="上長承認待ち" value="23" subtitle="平均待機 2.1日" delta="処理要" deltaUp={false}
          icon={<Clock />} iconBg="bg-[#FEF3C7]" iconColor="text-[#B45309]" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Skills master */}
        <Card>
          <CardHeader>
            <CardTitle>スキルマスタ</CardTitle>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm"><Filter />カテゴリ</Button>
              <Button variant="primary" size="sm"><Plus />追加</Button>
            </div>
          </CardHeader>
          <table className="w-full border-collapse text-[13px]">
            <thead className="bg-[#F8FAFC]">
              <tr>
                <th className="text-left px-3.5 py-2.5 text-[11px] font-semibold text-[#64748B] uppercase tracking-[0.06em] border-b border-[#E2E8F0]">スキル名</th>
                <th className="text-left px-3.5 py-2.5 text-[11px] font-semibold text-[#64748B] uppercase tracking-[0.06em] border-b border-[#E2E8F0]">カテゴリ</th>
                <th className="text-left px-3.5 py-2.5 text-[11px] font-semibold text-[#64748B] uppercase tracking-[0.06em] border-b border-[#E2E8F0] w-[90px]">レベル</th>
                <th className="text-left px-3.5 py-2.5 text-[11px] font-semibold text-[#64748B] uppercase tracking-[0.06em] border-b border-[#E2E8F0] w-[80px]">保有者</th>
                <th className="border-b border-[#E2E8F0]" />
              </tr>
            </thead>
            <tbody>
              {SKILLS.map((s) => (
                <tr key={s.name} className="hover:bg-[#F8FAFC]">
                  <td className="px-3.5 py-3 border-b border-[#E2E8F0]">
                    <div className="font-medium">{s.name}</div>
                    <div className="text-[11px] text-[#64748B]">{s.desc}</div>
                  </td>
                  <td className="px-3.5 py-3 border-b border-[#E2E8F0]">
                    <span
                      className="inline-flex items-center text-[11px] font-medium px-2.5 py-1 rounded-full border border-[#E2E8F0]"
                      style={s.catColor
                        ? { backgroundColor: s.catColor.bg, color: s.catColor.fg }
                        : { backgroundColor: '#F1F5F9', color: '#334155' }
                      }
                    >
                      {s.category}
                    </span>
                  </td>
                  <td className="px-3.5 py-3 border-b border-[#E2E8F0] font-mono tabular-nums">1–5</td>
                  <td className="px-3.5 py-3 border-b border-[#E2E8F0] font-mono tabular-nums">{s.holders}</td>
                  <td className="px-3.5 py-3 border-b border-[#E2E8F0]">
                    <Button variant="ghost" size="icon"><Pencil /></Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        {/* Pending approvals */}
        <Card>
          <CardHeader>
            <CardTitle>承認待ち申告</CardTitle>
            <span className="text-[11px] text-[#64748B]">23件</span>
          </CardHeader>
          <div className="flex flex-col gap-3">
            {PENDING.map((p) => (
              <div key={p.name} className="p-3.5 border border-[#E2E8F0] rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Avatar initials={p.initials} color={p.color} />
                  <div>
                    <div className="text-[13px] font-medium">{p.name}</div>
                    <div className="text-[11px] text-[#64748B]">{p.dept}</div>
                  </div>
                </div>
                <div className="text-[13px] mb-1.5">
                  <strong>{p.skill}</strong> を <strong>Lv {p.level}</strong> に申告
                </div>
                <div className="text-[12px] text-[#64748B] bg-[#F8FAFC] px-2.5 py-2 rounded-md leading-relaxed mb-2.5">
                  {p.comment}
                </div>
                <div className="flex gap-2">
                  <Button variant="secondary" className="flex-1"><X />差し戻し</Button>
                  <Button variant="primary" className="flex-1"><Check />承認</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppLayout>
  )
}
