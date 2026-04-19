import { AppLayout } from '@/components/layout/app-layout'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { KpiCard } from '@/components/kpi-card'
import { Download, Plus, Trash2, Bot, CheckCircle2 } from 'lucide-react'

const NAVY_PALETTE = [
  { name: '50',  hex: '#EEF0F7', dark: false },
  { name: '100', hex: '#D5DAE9', dark: false },
  { name: '200', hex: '#ABB3D1', dark: false },
  { name: '300', hex: '#808DB9', dark: true },
  { name: '400', hex: '#556799', dark: true },
  { name: '500', hex: '#2F4282', dark: true },
  { name: '600', hex: '#1F2C69', dark: true },
  { name: '700', hex: '#182253', dark: true },
  { name: '800', hex: '#11193D', dark: true },
  { name: '900', hex: '#0A0F27', dark: true },
]

const SEMANTIC_COLORS = [
  { label: 'Success',  bg: '#ECFDF5', text: '#15803D', dot: '#16A34A' },
  { label: 'Warning',  bg: '#FEF3C7', text: '#B45309', dot: '#D97706' },
  { label: 'Danger',   bg: '#FEE2E2', text: '#B91C1C', dot: '#DC2626' },
  { label: 'Info',     bg: '#DBEAFE', text: '#1D4ED8', dot: '#2563EB' },
  { label: 'AI',       bg: '#F3E8FF', text: '#6D28D9', dot: '#7C3AED' },
]

export default function DesignSystemPage() {
  return (
    <AppLayout breadcrumb="デザインシステム">
      <div className="flex items-end justify-between mb-5">
        <div>
          <h1>Sunbit HR デザインシステム</h1>
          <div className="text-[13px] text-[#64748B] mt-1">
            カラー・タイポグラフィ・コンポーネントの一覧
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {/* ---- Colors ---- */}
        <Card>
          <CardHeader>
            <CardTitle>Primary — Sunbit Navy</CardTitle>
          </CardHeader>
          <div className="flex gap-1.5 flex-wrap">
            {NAVY_PALETTE.map((swatch) => (
              <div key={swatch.name} className="flex flex-col items-center gap-1">
                <div
                  className="w-14 h-14 rounded-md border border-black/5"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="font-mono text-[10px] text-[#64748B]">{swatch.name}</span>
                <span className="font-mono text-[9px] text-[#94A3B8]">{swatch.hex}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Semantic Colors</CardTitle>
          </CardHeader>
          <div className="flex gap-3 flex-wrap">
            {SEMANTIC_COLORS.map((c) => (
              <div
                key={c.label}
                className="flex items-center gap-2 px-3 py-2 rounded-md border border-black/5"
                style={{ backgroundColor: c.bg, color: c.text }}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: c.dot }}
                />
                <span className="text-[13px] font-medium">{c.label}</span>
                <span className="font-mono text-[11px] opacity-70">{c.dot}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* ---- Typography ---- */}
        <Card>
          <CardHeader>
            <CardTitle>タイポグラフィ</CardTitle>
          </CardHeader>
          <div className="flex flex-col gap-3">
            <div className="flex items-baseline gap-4">
              <span className="text-[11px] font-mono text-[#94A3B8] w-24 shrink-0">display 48px</span>
              <span className="font-bold tabular-nums" style={{ fontSize: 48, lineHeight: 1 }}>42.8</span>
            </div>
            <div className="flex items-baseline gap-4">
              <span className="text-[11px] font-mono text-[#94A3B8] w-24 shrink-0">h1 28px Bold</span>
              <h1 style={{ fontSize: 28 }}>評価サイクル — 2026上期</h1>
            </div>
            <div className="flex items-baseline gap-4">
              <span className="text-[11px] font-mono text-[#94A3B8] w-24 shrink-0">h3 15px Semi</span>
              <h3>最近の組織アクティビティ</h3>
            </div>
            <div className="flex items-baseline gap-4">
              <span className="text-[11px] font-mono text-[#94A3B8] w-24 shrink-0">body 14px</span>
              <span>部下の目標を承認し、1on1ログを蓄積するマネージャー向けの機能です。</span>
            </div>
            <div className="flex items-baseline gap-4">
              <span className="text-[11px] font-mono text-[#94A3B8] w-24 shrink-0">small 13px</span>
              <span className="text-[13px] text-[#64748B]">評価期間：2026-04-01 〜 2026-04-30</span>
            </div>
            <div className="flex items-baseline gap-4">
              <span className="text-[11px] font-mono text-[#94A3B8] w-24 shrink-0">caption 12px</span>
              <span className="text-[12px] text-[#94A3B8]">emp-00342 · プロダクト本部 · シニアエンジニア</span>
            </div>
            <div className="flex items-baseline gap-4">
              <span className="text-[11px] font-mono text-[#94A3B8] w-24 shrink-0">mono</span>
              <code className="font-mono text-[13px] text-[#0F172A]">
                2026-04-19T09:14:33+09:00 INFO user.login uid=u-00342
              </code>
            </div>
          </div>
        </Card>

        {/* ---- Buttons ---- */}
        <Card>
          <CardHeader>
            <CardTitle>ボタン</CardTitle>
          </CardHeader>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3 flex-wrap">
              <Button variant="primary"><Plus />目標を追加</Button>
              <Button variant="secondary"><Download />エクスポート</Button>
              <Button variant="ghost">差し戻し</Button>
              <Button variant="destructive"><Trash2 />削除</Button>
              <Button variant="ai"><Bot />AI提案を見る</Button>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <Button variant="primary" size="sm">小ボタン</Button>
              <Button variant="secondary" size="sm">小ボタン</Button>
              <Button variant="primary" disabled>無効</Button>
            </div>
          </div>
        </Card>

        {/* ---- Badges ---- */}
        <Card>
          <CardHeader>
            <CardTitle>バッジ / ステータス</CardTitle>
          </CardHeader>
          <div className="flex items-center gap-3 flex-wrap">
            <Badge variant="ok">完了</Badge>
            <Badge variant="progress">進行中</Badge>
            <Badge variant="pending">承認待ち</Badge>
            <Badge variant="draft">下書き</Badge>
            <Badge variant="danger">差し戻し</Badge>
            <Badge variant="ai">AI処理済</Badge>
            <Badge variant="navy">有効</Badge>
          </div>
        </Card>

        {/* ---- Form Inputs ---- */}
        <Card>
          <CardHeader>
            <CardTitle>フォーム入力</CardTitle>
          </CardHeader>
          <div className="grid grid-cols-3 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-medium">氏名</label>
              <Input placeholder="田中 花子" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-medium">部署コード</label>
              <Input placeholder="org-2041" className="font-mono" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-medium text-[#B91C1C]">入力エラー</label>
              <Input
                placeholder="エラー状態"
                className="border-[#DC2626] focus:border-[#DC2626] focus:shadow-[0_0_0_3px_rgba(220,38,38,0.15)]"
              />
              <span className="text-[11px] text-[#DC2626]">入力内容を確認してください</span>
            </div>
          </div>
        </Card>

        {/* ---- Progress ---- */}
        <Card>
          <CardHeader>
            <CardTitle>プログレス</CardTitle>
          </CardHeader>
          <div className="flex flex-col gap-3">
            {[100, 68, 42, 20].map((v) => (
              <div key={v} className="flex items-center gap-3">
                <span className="font-mono text-[12px] text-[#64748B] w-8 shrink-0">{v}%</span>
                <Progress
                  value={v}
                  className="flex-1"
                  indicatorClassName={
                    v === 100 ? 'bg-[#16A34A]' : v < 30 ? 'bg-[#DC2626]' : undefined
                  }
                />
              </div>
            ))}
          </div>
        </Card>

        {/* ---- KPI Cards ---- */}
        <Card>
          <CardHeader>
            <CardTitle>KPIカード</CardTitle>
          </CardHeader>
          <div className="grid grid-cols-3 gap-3.5">
            <KpiCard
              label="評価完了率"
              value={<>78.4<span className="text-sm text-[#64748B] font-normal">%</span></>}
              subtitle="978 / 1,248名"
              delta="↑ 12.3pt"
              deltaUp={true}
              icon={<CheckCircle2 />}
              iconBg="bg-[#EEF0F7]"
              iconColor="text-[#182253]"
            />
            <KpiCard
              label="AI品質ゲート通過率"
              value={<>94.1<span className="text-sm text-[#64748B] font-normal">%</span></>}
              subtitle="平均2.3ターン"
              delta="↑ 8pt"
              deltaUp={true}
              icon={<Bot />}
              iconBg="bg-[#F3E8FF]"
              iconColor="text-[#6D28D9]"
            />
            <KpiCard
              label="未処理 異議申立て"
              value="7"
              subtitle="うち3件が期限3日以内"
              delta="要対応"
              deltaUp={false}
            />
          </div>
        </Card>

        {/* ---- Tabs ---- */}
        <Card>
          <CardHeader>
            <CardTitle>タブ</CardTitle>
          </CardHeader>
          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all">全体進捗</TabsTrigger>
              <TabsTrigger value="byreviewer">評価者別</TabsTrigger>
              <TabsTrigger value="byreviewee">被評価者別</TabsTrigger>
              <TabsTrigger value="appeals">異議申立て</TabsTrigger>
            </TabsList>
            <TabsContent value="all">
              <div className="py-3 text-[13px] text-[#64748B]">全体進捗のコンテンツがここに入ります。</div>
            </TabsContent>
            <TabsContent value="byreviewer">
              <div className="py-3 text-[13px] text-[#64748B]">評価者別のコンテンツがここに入ります。</div>
            </TabsContent>
            <TabsContent value="byreviewee">
              <div className="py-3 text-[13px] text-[#64748B]">被評価者別のコンテンツがここに入ります。</div>
            </TabsContent>
            <TabsContent value="appeals">
              <div className="py-3 text-[13px] text-[#64748B]">異議申立てのコンテンツがここに入ります。</div>
            </TabsContent>
          </Tabs>
        </Card>

        {/* ---- Elevation / Shadows ---- */}
        <Card>
          <CardHeader>
            <CardTitle>エレベーション</CardTitle>
          </CardHeader>
          <div className="flex gap-4">
            {[
              { label: 'Elevation 0', shadow: 'none', border: true },
              { label: 'Elevation 1', shadow: '0 1px 2px 0 rgb(15 23 42 / 0.06)', border: true },
              { label: 'Elevation 2', shadow: '0 4px 12px -2px rgb(15 23 42 / 0.08), 0 2px 4px -2px rgb(15 23 42 / 0.04)', border: false },
              { label: 'Elevation 3', shadow: '0 12px 32px -6px rgb(15 23 42 / 0.12), 0 4px 8px -2px rgb(15 23 42 / 0.06)', border: false },
            ].map((e) => (
              <div
                key={e.label}
                className={`flex-1 h-16 rounded-lg bg-white flex items-center justify-center text-[12px] text-[#64748B] ${e.border ? 'border border-[#E2E8F0]' : ''}`}
                style={{ boxShadow: e.shadow === 'none' ? undefined : e.shadow }}
              >
                {e.label}
              </div>
            ))}
          </div>
        </Card>

        {/* ---- Spacing / Radius ---- */}
        <Card>
          <CardHeader>
            <CardTitle>角丸 (Border Radius)</CardTitle>
          </CardHeader>
          <div className="flex items-end gap-4">
            {[
              { label: 'xs 2px',   r: '2px',    size: 32 },
              { label: 'sm 4px',   r: '4px',    size: 40 },
              { label: 'md 6px',   r: '6px',    size: 48 },
              { label: 'lg 8px',   r: '8px',    size: 56 },
              { label: 'xl 12px',  r: '12px',   size: 64 },
              { label: '2xl 16px', r: '16px',   size: 72 },
              { label: 'full',     r: '9999px', size: 40 },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center gap-2">
                <div
                  className="bg-[#EEF0F7] border border-[#1F2C69]/20"
                  style={{ width: item.size, height: item.size, borderRadius: item.r }}
                />
                <span className="font-mono text-[10px] text-[#64748B] text-center">{item.label}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppLayout>
  )
}
