import { AppLayout } from '@/components/layout/app-layout'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Download, Upload, UserPlus, Search, ChevronRight, ChevronsLeft, ChevronLeft, ChevronsRight } from 'lucide-react'

const AVATAR_COLORS: Record<string, string> = {
  c1: '#1F2C69', c2: '#7C3AED', c3: '#16A34A',
  c4: '#2563EB', c5: '#DC2626', c6: '#475569',
  c7: '#0891B2', c8: '#DB2777',
}

function Avatar({ initials, color }: { initials: string; color: string }) {
  return (
    <span className="w-7 h-7 rounded-full text-white flex items-center justify-center text-[10px] font-semibold font-[Inter] shrink-0" style={{ backgroundColor: AVATAR_COLORS[color] }}>
      {initials}
    </span>
  )
}

const EMPLOYEES = [
  { initials: 'TH', color: 'c3', name: '田中 花子',  email: 'hanako.tanaka@sunbit.jp',    id: 'emp-00001', dept: 'プロダクト本部',   role: '本部長',           grade: 'M3', joined: '2019-04-01', status: 'ok'      as const, statusLabel: '在籍' },
  { initials: 'YT', color: 'c1', name: '山田 太郎',  email: 'taro.yamada@sunbit.jp',      id: 'emp-00342', dept: 'プロダクト本部',   role: 'シニアエンジニア', grade: 'S2', joined: '2021-10-01', status: 'ok'      as const, statusLabel: '在籍' },
  { initials: 'HK', color: 'c4', name: '橋本 健一',  email: 'kenichi.hashimoto@sunbit.jp',id: 'emp-00189', dept: 'エンジニアリング部', role: 'マネージャー',     grade: 'M2', joined: '2020-04-01', status: 'ok'      as const, statusLabel: '在籍' },
  { initials: 'MK', color: 'c2', name: '松本 京子',  email: 'kyoko.matsumoto@sunbit.jp',  id: 'emp-00487', dept: 'デザイン部',        role: 'リードデザイナー', grade: 'S3', joined: '2022-01-15', status: 'ok'      as const, statusLabel: '在籍' },
  { initials: 'ST', color: 'c6', name: '佐藤 智子',  email: 'tomoko.sato@sunbit.jp',      id: 'emp-00611', dept: 'セールス本部',      role: 'AE',              grade: 'S1', joined: '2023-04-01', status: 'pending' as const, statusLabel: '育休中' },
  { initials: 'AK', color: 'c5', name: '秋元 真一',  email: 'shinichi.akimoto@sunbit.jp', id: 'emp-00108', dept: '経営企画室',        role: '室長',             grade: 'M3', joined: '2018-09-01', status: 'ok'      as const, statusLabel: '在籍' },
  { initials: 'NT', color: 'c7', name: '中村 大輔',  email: 'daisuke.nakamura@sunbit.jp', id: 'emp-00723', dept: 'プロダクト本部',   role: 'PM',              grade: 'S2', joined: '2022-07-01', status: 'ok'      as const, statusLabel: '在籍' },
  { initials: 'HM', color: 'c8', name: '平野 美咲',  email: 'misaki.hirano@sunbit.jp',    id: 'emp-00812', dept: 'コーポレート本部',  role: 'HR スペシャリスト', grade: 'S1', joined: '2024-04-01', status: 'ok'      as const, statusLabel: '在籍' },
]

const DEPT_CHIPS = ['全員 1,248', 'プロダクト本部', 'エンジニアリング部', 'デザイン部', 'セールス本部', '＋ 8']

export default function DirectoryPage() {
  return (
    <AppLayout breadcrumb="社員名簿">
      <div className="flex items-end justify-between mb-5 gap-4 flex-wrap">
        <div>
          <h1>社員名簿</h1>
          <div className="text-[13px] text-[#64748B] mt-1">在籍 1,248名 · 部署 48 · 役職 32</div>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary"><Download />CSV 出力</Button>
          <Button variant="secondary"><Upload />CSV 取込</Button>
          <Button variant="primary"><UserPlus />社員を追加</Button>
        </div>
      </div>

      <Card>
        {/* Filters */}
        <div className="flex justify-between items-start gap-3 mb-4 flex-wrap">
          <div className="flex gap-2 flex-wrap items-center">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#94A3B8] pointer-events-none" />
              <input
                placeholder="氏名・社員番号・部署"
                className="text-[13px] py-1.5 pl-8 pr-3 border border-[#E2E8F0] rounded-md bg-[#F8FAFC] outline-none w-[240px] focus:border-[#1F2C69] focus:bg-white focus:shadow-[0_0_0_3px_rgba(31,44,105,0.15)] transition-all"
              />
            </div>
            {DEPT_CHIPS.map((chip, i) => (
              <span
                key={chip}
                className={`inline-flex items-center text-[11px] font-medium px-2.5 py-1 rounded-full border cursor-pointer transition-colors ${
                  i === 0
                    ? 'bg-[#182253] text-white border-[#182253]'
                    : 'bg-[#F1F5F9] text-[#334155] border-[#E2E8F0] hover:bg-[#E2E8F0]'
                }`}
              >
                {chip}
              </span>
            ))}
          </div>
          <span className="text-[11px] text-[#64748B] whitespace-nowrap">表示: 1–24 / 1,248</span>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[13px]">
            <thead className="bg-[#F8FAFC]">
              <tr>
                <th className="px-3.5 py-2.5 border-b border-[#E2E8F0] w-8"><input type="checkbox" className="rounded" /></th>
                {['氏名', '社員番号', '部署 / 役職', '等級', '入社日', 'ステータス', ''].map((h) => (
                  <th key={h} className="text-left px-3.5 py-2.5 text-[11px] font-semibold text-[#64748B] uppercase tracking-[0.06em] border-b border-[#E2E8F0]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {EMPLOYEES.map((emp) => (
                <tr key={emp.id} className="hover:bg-[#F8FAFC] cursor-pointer">
                  <td className="px-3.5 py-3 border-b border-[#E2E8F0]"><input type="checkbox" className="rounded" /></td>
                  <td className="px-3.5 py-3 border-b border-[#E2E8F0]">
                    <div className="flex items-center gap-2">
                      <Avatar initials={emp.initials} color={emp.color} />
                      <div>
                        <div className="font-medium">{emp.name}</div>
                        <div className="text-[11px] text-[#64748B]">{emp.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3.5 py-3 border-b border-[#E2E8F0] font-mono tabular-nums text-[12px]">{emp.id}</td>
                  <td className="px-3.5 py-3 border-b border-[#E2E8F0]">
                    {emp.dept}<br /><span className="text-[11px] text-[#64748B]">{emp.role}</span>
                  </td>
                  <td className="px-3.5 py-3 border-b border-[#E2E8F0] font-mono tabular-nums">{emp.grade}</td>
                  <td className="px-3.5 py-3 border-b border-[#E2E8F0] font-mono tabular-nums text-[12px]">{emp.joined}</td>
                  <td className="px-3.5 py-3 border-b border-[#E2E8F0]">
                    <Badge variant={emp.status}>{emp.statusLabel}</Badge>
                  </td>
                  <td className="px-3.5 py-3 border-b border-[#E2E8F0]">
                    <Button variant="ghost" size="icon"><ChevronRight /></Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center pt-3 mt-2.5 border-t border-[#E2E8F0]">
          <span className="text-[12px] text-[#64748B]">1–24 / 1,248</span>
          <div className="flex gap-1">
            <button className="w-8 h-8 rounded-md border border-[#E2E8F0] flex items-center justify-center opacity-40 cursor-not-allowed">
              <ChevronsLeft className="w-4 h-4" />
            </button>
            <button className="w-8 h-8 rounded-md border border-[#E2E8F0] flex items-center justify-center opacity-40 cursor-not-allowed">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono text-[12px] px-2.5 py-1.5 tabular-nums">1 / 52</span>
            <button className="w-8 h-8 rounded-md border border-[#E2E8F0] flex items-center justify-center hover:bg-[#F8FAFC]">
              <ChevronRight className="w-4 h-4" />
            </button>
            <button className="w-8 h-8 rounded-md border border-[#E2E8F0] flex items-center justify-center hover:bg-[#F8FAFC]">
              <ChevronsRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </Card>
    </AppLayout>
  )
}
