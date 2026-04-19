import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(
        'w-full text-[13px] px-3 py-1.5 rounded-md font-jp',
        'border border-[#E2E8F0] bg-[#F8FAFC]',
        'outline-none transition-all duration-[150ms]',
        'placeholder:text-[#94A3B8]',
        'focus:bg-white focus:border-[#1F2C69]',
        'focus:shadow-[0_0_0_3px_rgba(31,44,105,0.15)]',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        className
      )}
      {...props}
    />
  )
)
Input.displayName = 'Input'

export { Input }
