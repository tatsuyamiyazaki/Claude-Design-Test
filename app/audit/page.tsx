import { AppLayout } from '@/components/layout/app-layout'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar, Download, Search, ChevronLeft, ChevronRight } from 'lucide-react'

const FILTER_CHIPS = [
  { label: '全 24,817',  active: true,  danger: false },
  { label: '評価 8,104', active: false, danger: false },
  { label: '目標 4,221', active: false, danger: false },
  { label: '承認 3,887', active: false, danger: false },
  { label: '権限変更 142', active: false, danger: false },
  { label: '高リスク 24',  active: false, danger: true },
]

const LOGS = [
  {
    time: '2026-04-18 14:32:07.412',
    roleChip: { label: 'HR_MANAGER', color: undefined as string | undefined },
    actor: '林 悠子',
    actionChip: { label: 'finalize', style: { bg: '#EEF0F7', fg: '#182253' } as { bg: string; fg: string } | undefined },
    resource: 'cycle.2026H1 → status=FINALIZED',
    result: { variant: 'ok' as const, label: '成功' },
    ip: '10.8.1.*',
  },
  {
    time: '2026-04-18 14:28:51.004',
    roleChip: { label: 'MANAGER',    color: undefined },
    actor: '田中 花子',
    actionChip: { label: 'approve',  style: undefined },
    resource: 'goal.emp-00342.2026Q2',
    result: { variant: 'ok' as const, label: '成功' },
    ip: '10.8.2.*',
  },
  {
    time: '2026-04-18 14:24:11.889',
    roleChip: { label: 'SYSTEM',     color: undefined },
    actor: 'ai-service',
    actionChip: { label: 'ai.mild',  style: { bg: '#F3E8FF', fg: '#6D28D9' } },
    resource: 'feedback.fb-10247 (turns=2, cost=¥4.2)',
    result: { variant: 'ok' as const, label: '成功' },
    ip: '—',
  },
  {
    time: '2026-04-18 14:12:03.201',
    roleChip: { label: 'ADMIN',      color: '#B91C1C' },
    actor: '秋元 真一',
    actionChip: { label: 'role.grant', style: { bg: '#FEE2E2', fg: '#B91C1C' } },
    resource: 'emp-00812 → HR_MANAGER',
    result: { variant: 'ok' as const, label: '成功' },
    ip: '10.1.*',
  },
  {
    time: '2026-04-18 13:58:41.670',
    roleChip: { label: 'EMPLOYEE',   color: undefined },
    actor: '山田 太郎',
    actionChip: { label: 'submit',   style: undefined },
    resource: 'evaluation.emp-00189.peer',
    result: { variant: 'ok' as const, label: '成功' },
    ip: '10.8.3.*',
  },
  {
    time: '2026-04-18 13:47:11.045',
    roleChip: { label: 'EMPLOYEE',   color: undefined },
    actor: '中村 大輔',
    actionChip: { label: 'login.fail', style: { bg: '#FEF3C7', fg: '#B45309' } },
    resource: 'reason=invalid_mfa_code (attempt 2/3)',
    result: { variant: 'danger' as const, label: '失敗' },
    ip: '153.*.*',
  },
  {
    time: '2026-04-18 13:31:22.910',
    roleChip: { label: 'HR_MANAGER', color: undefined },
    actor: '林 悠子',
    actionChip: { label: 'export',   style: undefined },
    resource: 'report.evaluation-summary.2026H1 (PDF, 1.2MB)',
    result: { variant: 'ok' as const, label: '成功' },
    ip: '10.8.1.*',
  },
  {
    time: '2026-04-18 12:04:58.224',
    roleChip: { label: 'SYSTEM',     color: undefined },
    actor: 'scheduler',
    actionChip: { label: 'batch.csv', style: undefined },
    resource: 'employee.bulk_import (rows=3, errors=0)',
    result: { variant: 'ok' as const, label: '成功' },
    ip: '—',
  },
]

export default function AuditPage() {
  return (
    <AppLayout breadcrumb="監査ログ">
      <div className="flex items-end justify-between mb-5 gap-4 flex-wrap">
        <div>
          <h1>監査ログ</h1>
          <div className="text-[13px] text-[#64748B] mt-1">直近 30 日 · 合計 24,817 件 · 保存期間 7年</div>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary"><Calendar />期間指定</Button>
          <Button variant="secondary"><Download />JSONL 出力</Button>
        </div>
      </div>

      <Card>
        {/* Filters */}
        <div className="flex justify-between items-center gap-3 mb-4 flex-wrap">
          <div className="flex gap-1.5 flex-wrap">
            {FILTER_CHIPS.map((chip) => (
              <span
                key={chip.label}
                className={`inline-flex items-center text-[11px] font-medium px-2.5 py-1 rounded-full border cursor-pointer transition-colors ${
                  chip.danger
                    ? 'bg-[#FEE2E2] text-[#B91C1C] border-[#FECACA]'
                    : chip.active
                    ? 'bg-[#182253] text-white border-[#182253]'
                    : 'bg-[#F1F5F9] text-[#334155] border-[#E2E8F0] hover:bg-[#E2E8F0]'
                }`}
              >
                {chip.label}
              </span>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#94A3B8] pointer-events-none" />
            <input
              placeholder="actor / resource / ID"
              className="text-[13px] py-1.5 pl-8 pr-3 border border-[#E2E8F0] rounded-md bg-[#F8FAFC] outline-none w-[220px] focus:border-[#1F2C69] focus:bg-white focus:shadow-[0_0_0_3px_rgba(31,44,105,0.15)] transition-all"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[12px]">
            <thead className="bg-[#F8FAFC]">
              <tr>
                {['時刻 (JST)', 'Actor', 'アクション', 'リソース', '結果', 'IP'].map((h) => (
                  <th key={h} className="text-left px-2.5 py-2 text-[11px] font-semibold text-[#64748B] uppercase tracking-[0.06em] border-b border-[#E2E8F0]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {LOGS.map((log, i) => (
                <tr key={i} className="hover:bg-[#F8FAFC]">
                  <td className="px-2.5 py-2 border-b border-[#E2E8F0] font-mono tabular-nums text-[11px] whitespace-nowrap">{log.time}</td>
                  <td className="px-2.5 py-2 border-b border-[#E2E8F0]">
                    <span
                      className="inline-flex text-[10px] font-medium px-1.5 py-px rounded"
                      style={log.roleChip.color
                        ? { backgroundColor: '#FEE2E2', color: log.roleChip.color }
                        : { backgroundColor: '#F1F5F9', color: '#334155' }
                      }
                    >
                      {log.roleChip.label}
                    </span>
                    <span className="font-mono text-[11px] text-[#64748B] block mt-0.5">{log.actor}</span>
                  </td>
                  <td className="px-2.5 py-2 border-b border-[#E2E8F0]">
                    <span
                      className="inline-flex text-[10px] font-medium px-1.5 py-px rounded"
                      style={log.actionChip.style
                        ? { backgroundColor: log.actionChip.style.bg, color: log.actionChip.style.fg }
                        : { backgroundColor: '#F1F5F9', color: '#334155' }
                      }
                    >
                      {log.actionChip.label}
                    </span>
                  </td>
                  <td className="px-2.5 py-2 border-b border-[#E2E8F0] font-mono text-[11px] text-[#0F172A] max-w-[300px] truncate">{log.resource}</td>
                  <td className="px-2.5 py-2 border-b border-[#E2E8F0]">
                    <Badge variant={log.result.variant}>{log.result.label}</Badge>
                  </td>
                  <td className="px-2.5 py-2 border-b border-[#E2E8F0] font-mono text-[11px] text-[#64748B]">{log.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center pt-3 mt-2.5 border-t border-[#E2E8F0]">
          <span className="text-[12px] text-[#64748B]">1–50 / 24,817</span>
          <div className="flex gap-1 items-center">
            <button className="w-8 h-8 rounded-md border border-[#E2E8F0] flex items-center justify-center opacity-40 cursor-not-allowed">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono text-[12px] px-2.5 py-1.5 tabular-nums">1 / 497</span>
            <button className="w-8 h-8 rounded-md border border-[#E2E8F0] flex items-center justify-center hover:bg-[#F8FAFC]">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </Card>
    </AppLayout>
  )
}
