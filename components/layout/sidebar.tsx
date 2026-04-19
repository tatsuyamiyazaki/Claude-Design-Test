'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  ScanFace,
  Target,
  MessagesSquare,
  Sparkles,
  Building2,
  Compass,
  Users,
  BarChart3,
  Scale,
  ShieldCheck,
  Settings,
  Palette,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface NavItem {
  href: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  badge?: number
}

interface NavSection {
  section: string
  items: NavItem[]
}

const NAV_ITEMS: NavSection[] = [
  {
    section: 'ワークスペース',
    items: [
      { href: '/',           label: 'ダッシュボード',    icon: LayoutDashboard },
      { href: '/evaluation', label: '360度評価',         icon: ScanFace,       badge: 3 },
      { href: '/goals',      label: '目標（OKR/MBO）',   icon: Target },
      { href: '/oneonone',   label: '1on1',              icon: MessagesSquare },
      { href: '/skill',      label: 'スキルマップ',       icon: Sparkles },
    ],
  },
  {
    section: '組織',
    items: [
      { href: '/org',        label: '組織体制',           icon: Building2 },
      { href: '/skill-mgmt', label: 'スキル管理',         icon: Compass },
      { href: '/directory',  label: '社員名簿',           icon: Users },
    ],
  },
  {
    section: '管理',
    items: [
      { href: '/reports',        label: 'レポート',           icon: BarChart3 },
      { href: '/appeals',        label: '異議申立て',         icon: Scale,        badge: 7 },
      { href: '/audit',          label: '監査ログ',           icon: ShieldCheck },
      { href: '/settings',       label: '設定',              icon: Settings },
      { href: '/design-system',  label: 'デザインシステム',   icon: Palette },
    ],
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-[240px] bg-white border-r border-[#E2E8F0] px-3 py-4 sticky top-0 h-screen overflow-y-auto shrink-0 flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-2 pb-4 mb-3 border-b border-[#E2E8F0]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="Sunbit" className="h-[22px] w-auto" />
        <span className="font-jp text-[11px] text-[#64748B] border-l border-[#E2E8F0] pl-2 tracking-[0.04em] ml-auto">HR</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1">
        {NAV_ITEMS.map(({ section, items }) => (
          <div key={section}>
            <div className="text-[10px] text-[#64748B] font-semibold uppercase tracking-[0.08em] px-2.5 pt-3 pb-1.5">
              {section}
            </div>
            {items.map(({ href, label, icon: Icon, badge }) => {
              const isActive = pathname === href
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    'flex items-center gap-2.5 px-2.5 py-[7px] rounded-md',
                    'text-[13px] text-[#334155] no-underline font-medium',
                    'transition-colors duration-[150ms]',
                    'hover:bg-[#F1F5F9]',
                    isActive && 'bg-[#EEF0F7] text-[#182253]'
                  )}
                >
                  <Icon
                    className={cn(
                      'w-4 h-4 shrink-0',
                      isActive ? 'text-[#182253]' : 'text-[#64748B]'
                    )}
                  />
                  {label}
                  {badge != null && (
                    <span className="ml-auto bg-[#DC2626] text-white text-[10px] font-semibold px-1.5 py-px rounded-full font-[Inter] leading-none">
                      {badge}
                    </span>
                  )}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>
    </aside>
  )
}
