'use client'

import { AppLayout } from '@/components/layout/app-layout'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Settings2, Award, SlidersHorizontal, CalendarClock, Sparkles, KeyRound, Bell, Plug, Upload, Info } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useState } from 'react'

const SETTINGS_NAV = [
  { label: '一般',             icon: Settings2,       key: 'general' },
  { label: '等級マスタ',       icon: Award,           key: 'grades' },
  { label: '評価ウェイト',     icon: SlidersHorizontal, key: 'weights' },
  { label: '評価サイクル',     icon: CalendarClock,   key: 'cycles' },
  { label: 'AI 設定',          icon: Sparkles,        key: 'ai' },
  { label: 'ロール・権限',     icon: KeyRound,        key: 'roles' },
  { label: '通知',             icon: Bell,            key: 'notifications' },
  { label: '連携（SSO / HRIS）', icon: Plug,          key: 'integrations' },
]

function Toggle({ defaultChecked = false }: { defaultChecked?: boolean }) {
  const [checked, setChecked] = useState(defaultChecked)
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => setChecked((v) => !v)}
      className={cn(
        'relative inline-flex w-[38px] h-[22px] rounded-full transition-colors duration-200 cursor-pointer',
        checked ? 'bg-[#16A34A]' : 'bg-[#CBD5E1]'
      )}
    >
      <span
        className={cn(
          'absolute top-[3px] left-[3px] w-4 h-4 rounded-full bg-white shadow transition-transform duration-200',
          checked ? 'translate-x-4' : 'translate-x-0'
        )}
      />
    </button>
  )
}

function SettingRow({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <div className="flex justify-between items-center gap-5 py-3.5 border-b border-[#E2E8F0] last:border-0 last:pb-1">
      <div className="flex-1">
        <div className="text-[13px] font-semibold mb-0.5">{title}</div>
        <div className="text-[11px] text-[#64748B] leading-relaxed">{description}</div>
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  )
}

const INPUT_CLASS = 'font-sans text-[12px] px-2.5 py-[7px] border border-[#E2E8F0] rounded-md bg-white text-[#0F172A] min-w-[200px] outline-none focus:border-[#1F2C69] focus:shadow-[0_0_0_3px_rgba(31,44,105,0.15)] transition-all disabled:opacity-50 disabled:cursor-not-allowed'

export default function SettingsPage() {
  const [activeKey, setActiveKey] = useState('general')

  return (
    <AppLayout breadcrumb="設定">
      <div className="flex items-end justify-between mb-5">
        <div>
          <h1>設定</h1>
          <div className="text-[13px] text-[#64748B] mt-1">
            ワークスペース設定 · 最終更新 2026-04-12 by 秋元 真一
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[220px_1fr] gap-4 items-start">
        {/* Settings nav */}
        <nav className="bg-white border border-[#E2E8F0] rounded-lg p-2 flex flex-col gap-0.5 sticky top-[72px]">
          {SETTINGS_NAV.map(({ label, icon: Icon, key }) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveKey(key)}
              className={cn(
                'flex items-center gap-2 px-2.5 py-2 rounded-md text-[13px] text-[#0F172A] cursor-pointer transition-colors text-left w-full',
                'hover:bg-[#F8FAFC]',
                activeKey === key && 'bg-[#EEF0F7] text-[#182253] font-semibold'
              )}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              {label}
            </button>
          ))}
        </nav>

        {/* Settings panels */}
        <div className="flex flex-col gap-3.5">
          {/* General */}
          <Card>
            <CardHeader>
              <CardTitle>一般</CardTitle>
            </CardHeader>
            <SettingRow title="組織名" description="ワークスペース表示名 · ログイン画面・メール差出人に使用">
              <input type="text" defaultValue="SUNBIT 株式会社" className={INPUT_CLASS} />
            </SettingRow>
            <SettingRow title="タイムゾーン" description="Phase 1 は Asia/Tokyo 固定">
              <select disabled className={INPUT_CLASS}>
                <option>Asia/Tokyo (UTC+09:00)</option>
              </select>
            </SettingRow>
            <SettingRow title="会計年度" description="評価サイクル・目標期間の基準">
              <select className={INPUT_CLASS}>
                <option>4月 始まり（日本会計年度）</option>
                <option>1月 始まり</option>
              </select>
            </SettingRow>
            <SettingRow title="ロゴ" description="ヘッダー・ログイン画面に表示">
              <div className="flex items-center gap-2.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo.png"
                  alt="Sunbit"
                  className="h-7 bg-[#F8FAFC] px-2.5 py-1 rounded-md border border-[#E2E8F0]"
                />
                <Button variant="secondary" size="sm"><Upload />差し替え</Button>
              </div>
            </SettingRow>
          </Card>

          {/* AI Settings */}
          <Card>
            <CardHeader>
              <CardTitle>AI 設定</CardTitle>
              <Badge variant="ai">Claude 3.5 Sonnet</Badge>
            </CardHeader>
            <SettingRow title="AI コーチング" description="評価コメント入力時に AI 品質ゲートを有効化">
              <Toggle defaultChecked />
            </SettingRow>
            <SettingRow title="マイルド化変換" description="被評価者開示前にネガティブ表現を建設的な表現に変換">
              <Toggle defaultChecked />
            </SettingRow>
            <SettingRow title="月次 AI コスト上限" description="超過時はコーチング機能を一時停止">
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-[12px] text-[#64748B]">¥</span>
                <input
                  type="text"
                  defaultValue="500,000"
                  className={cn(INPUT_CLASS, 'min-w-0 w-[120px] text-right font-mono tabular-nums')}
                />
              </div>
            </SettingRow>
            <div className="flex gap-2 items-start bg-[#F3E8FF] border border-[#7C3AED] text-[#6D28D9] px-3.5 py-2.5 rounded-md text-[12px] mt-1 leading-relaxed">
              <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              今月の消費: ¥187,240 / ¥500,000（37.4%）
            </div>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}
