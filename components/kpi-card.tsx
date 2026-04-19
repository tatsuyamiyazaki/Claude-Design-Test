import { cn } from '@/lib/utils'

interface KpiCardProps {
  label: string
  value: React.ReactNode
  subtitle?: string
  delta?: string
  deltaUp?: boolean
  icon?: React.ReactNode
  iconBg?: string
  iconColor?: string
}

function KpiCard({
  label,
  value,
  subtitle,
  delta,
  deltaUp,
  icon,
  iconBg = 'bg-[#EEF0F7]',
  iconColor = 'text-[#182253]',
}: KpiCardProps) {
  return (
    <div className="bg-white border border-[#E2E8F0] rounded-lg p-[18px] shadow-[0_1px_2px_0_rgb(15_23_42/0.06)]">
      <div className="flex justify-between items-center mb-2.5">
        <span className="text-xs text-[#64748B] font-medium">{label}</span>
        {icon && (
          <div
            className={cn(
              'w-7 h-7 rounded-md flex items-center justify-center',
              iconBg,
              iconColor,
              '[&_svg]:w-3.5 [&_svg]:h-3.5'
            )}
          >
            {icon}
          </div>
        )}
      </div>
      <div className="font-[Inter] text-[28px] font-bold tabular-nums tracking-[-0.02em] leading-none">
        {value}
      </div>
      <div className="mt-2 flex justify-between items-center gap-2">
        {subtitle && (
          <span className="text-[11px] text-[#64748B]">{subtitle}</span>
        )}
        {delta && (
          <span
            className={cn(
              'text-[11px] font-semibold ml-auto',
              deltaUp ? 'text-[#15803D]' : 'text-[#B91C1C]'
            )}
          >
            {delta}
          </span>
        )}
      </div>
    </div>
  )
}

export { KpiCard }
