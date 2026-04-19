import { AppLayout } from '@/components/layout/app-layout'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { CalendarPlus, Plus } from 'lucide-react'

export default function OneOnOnePage() {
  return (
    <AppLayout breadcrumb="1on1">
      <div className="flex items-end justify-between mb-5 gap-4 flex-wrap">
        <div>
          <h1>1on1 — 田中 花子</h1>
          <div className="text-[13px] text-[#64748B] mt-1">
            エンジニアリング部 部長 · 次回 2026-04-22 14:00
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary"><CalendarPlus />予定を登録</Button>
          <Button variant="primary"><Plus />ログを追加</Button>
        </div>
      </div>

      <div className="grid grid-cols-[2fr_1fr] gap-4">
        <div>
          {/* Log 1 */}
          <Card className="mb-3.5">
            <CardHeader>
              <CardTitle>4月前半 — Q2目標の方向性確認</CardTitle>
              <Badge variant="ok">本人開示可</Badge>
            </CardHeader>
            <div className="text-[12px] text-[#64748B] mb-2.5">
              実施: 2026-04-10 14:00 · 45分 · 目標6件 参照
            </div>
            <div className="text-[13px] leading-[1.7] space-y-1">
              <div><strong>議題:</strong> Q2のKR設定方針 / 検索チームの体制</div>
              <div>
                <strong>議事:</strong> 検索応答時間の目標値について、p95 300msは野心的だが実現可能と合意。KR2の計測ダッシュボード構築を今週中に着手する。
              </div>
              <div>
                <strong>ネクストアクション:</strong><br />
                ・検索ログのBigQuery連携（〜4/17）<br />
                ・Grafanaダッシュボード共有（〜4/20）
              </div>
            </div>
          </Card>

          {/* Log 2 */}
          <Card>
            <CardHeader>
              <CardTitle>3月後半 — キャリア希望の確認</CardTitle>
              <Badge variant="draft">本人非開示</Badge>
            </CardHeader>
            <div className="text-[12px] text-[#64748B] mb-2.5">
              実施: 2026-03-24 16:30 · 60分
            </div>
            <div className="text-[13px] leading-[1.7] space-y-1">
              <div><strong>議題:</strong> 次年度キャリア・希望ロール</div>
              <div>
                <strong>議事:</strong> 2-3年スパンでEMロールへのチャレンジに興味。現状のスキルギャップを整理し、メンターをアサインする方向で確認。
              </div>
            </div>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>関連情報</CardTitle>
          </CardHeader>

          <div className="text-[12px] text-[#64748B] mb-1.5">今期の目標進捗</div>
          <div className="bg-[#F8FAFC] rounded-md p-2.5 mb-4">
            <div className="text-[13px] font-medium mb-1.5">検索体験の刷新</div>
            <Progress value={42} />
          </div>

          <div className="text-[12px] text-[#64748B] mb-1.5">評価履歴</div>
          <div className="divide-y divide-[#E2E8F0]">
            <div className="flex justify-between items-center py-2 text-[13px]">
              <span className="font-mono tabular-nums text-[#64748B]">2025下期</span>
              <span>360度点 <strong>82.3</strong> · 等級 <strong>B+</strong></span>
            </div>
            <div className="flex justify-between items-center py-2 text-[13px]">
              <span className="font-mono tabular-nums text-[#64748B]">2025上期</span>
              <span>360度点 <strong>79.1</strong> · 等級 <strong>B</strong></span>
            </div>
            <div className="flex justify-between items-center py-2 text-[13px]">
              <span className="font-mono tabular-nums text-[#64748B]">2024下期</span>
              <span>360度点 <strong>76.4</strong> · 等級 <strong>B</strong></span>
            </div>
          </div>
        </Card>
      </div>
    </AppLayout>
  )
}
