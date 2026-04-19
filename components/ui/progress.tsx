import { cn } from '@/lib/utils'

interface ProgressProps {
  value: number
  className?: string
  indicatorClassName?: string
  indicatorColor?: string
}

function Progress({ value, className, indicatorClassName, indicatorColor }: ProgressProps) {
  const clamped = Math.min(100, Math.max(0, value))
  return (
    <div
      className={cn(
        'bg-[#F1F5F9] h-1.5 rounded-full overflow-hidden min-w-[120px]',
        className
      )}
    >
      <div
        className={cn(
          'h-full bg-[#1F2C69] rounded-full transition-all duration-300',
          indicatorClassName
        )}
        style={{ width: `${clamped}%`, ...(indicatorColor ? { backgroundColor: indicatorColor } : {}) }}
      />
    </div>
  )
}

export { Progress }
