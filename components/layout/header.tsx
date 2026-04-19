import { Bell, HelpCircle, Search } from 'lucide-react'

interface HeaderProps {
  breadcrumb: string
}

export function Header({ breadcrumb }: HeaderProps) {
  return (
    <header className="h-14 bg-white border-b border-[#E2E8F0] flex items-center px-6 gap-4 sticky top-0 z-10 shrink-0">
      {/* Breadcrumb */}
      <div className="text-[13px] text-[#64748B] flex items-center gap-1.5">
        <span>ワークスペース</span>
        <span>/</span>
        <span className="text-[#0F172A] font-semibold">{breadcrumb}</span>
      </div>

      {/* Search */}
      <div className="flex-1 max-w-[360px] ml-auto relative">
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#94A3B8] pointer-events-none" />
        <input
          placeholder="社員を検索（氏名・部署・役職）"
          className="w-full text-[13px] py-[7px] pl-8 pr-3 border border-[#E2E8F0] rounded-md bg-[#F8FAFC] outline-none font-jp transition-all duration-[150ms] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#1F2C69] focus:shadow-[0_0_0_3px_rgba(31,44,105,0.15)]"
        />
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          title="通知"
          className="w-8 h-8 rounded-md border border-[#E2E8F0] bg-white flex items-center justify-center cursor-pointer hover:bg-[#F8FAFC] transition-colors relative"
        >
          <Bell className="w-[15px] h-[15px] text-[#64748B]" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#DC2626] border-[1.5px] border-white" />
        </button>
        <button
          type="button"
          title="ヘルプ"
          className="w-8 h-8 rounded-md border border-[#E2E8F0] bg-white flex items-center justify-center cursor-pointer hover:bg-[#F8FAFC] transition-colors"
        >
          <HelpCircle className="w-[15px] h-[15px] text-[#64748B]" />
        </button>

        {/* User chip */}
        <div className="flex items-center gap-2 py-1 pl-1 pr-2.5 rounded-full border border-[#E2E8F0] bg-white cursor-pointer hover:bg-[#F8FAFC] transition-colors">
          <div className="w-6 h-6 rounded-full bg-[#1F2C69] text-white flex items-center justify-center text-[10px] font-semibold font-[Inter] shrink-0">
            HY
          </div>
          <span className="text-[12px] font-medium text-[#0F172A]">林 悠子</span>
          <span className="font-mono text-[9px] text-[#64748B] bg-[#F1F5F9] px-1.5 py-px rounded">
            HR_MANAGER
          </span>
        </div>
      </div>
    </header>
  )
}
