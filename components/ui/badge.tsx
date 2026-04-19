import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  [
    'inline-flex items-center gap-1.5 text-[11px] font-medium px-2 py-0.5 leading-[1.4]',
    'before:content-[""] before:w-1.5 before:h-1.5 before:rounded-full before:shrink-0',
  ].join(' '),
  {
    variants: {
      variant: {
        pending:  'bg-[#FEF3C7] text-[#B45309] rounded-full before:bg-[#D97706]',
        ok:       'bg-[#ECFDF5] text-[#15803D] rounded-full before:bg-[#16A34A]',
        progress: 'bg-[#DBEAFE] text-[#1D4ED8] rounded-full before:bg-[#2563EB]',
        ai:       'bg-[#F3E8FF] text-[#6D28D9] rounded-full before:bg-[#7C3AED]',
        draft:    'bg-[#F1F5F9] text-[#334155] rounded-full before:bg-[#64748B]',
        danger:   'bg-[#FEE2E2] text-[#B91C1C] rounded-full before:bg-[#DC2626]',
        navy:     'bg-[#EEF0F7] text-[#182253] rounded-sm before:bg-[#1F2C69]',
      },
    },
    defaultVariants: {
      variant: 'draft',
    },
  }
)

interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, className }))} {...props} />
}

export { Badge, badgeVariants }
