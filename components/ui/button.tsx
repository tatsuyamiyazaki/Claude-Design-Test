import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-1.5',
    'text-[13px] font-medium leading-[1.3] font-jp',
    'rounded-md border border-transparent',
    'cursor-pointer transition-all duration-[150ms]',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1F2C69]',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    'active:scale-[0.98]',
    '[&_svg]:w-3.5 [&_svg]:h-3.5 [&_svg]:shrink-0',
  ].join(' '),
  {
    variants: {
      variant: {
        primary:     'bg-[#1F2C69] text-white hover:bg-[#182253]',
        secondary:   'bg-white text-[#1E293B] border-[#E2E8F0] hover:bg-[#F8FAFC]',
        ghost:       'bg-transparent text-[#1E293B] hover:bg-[#F1F5F9]',
        destructive: 'bg-[#DC2626] text-white hover:bg-[#B91C1C]',
        ai:          'bg-[#7C3AED] text-white hover:bg-[#6D28D9]',
      },
      size: {
        sm:   'h-7 px-3 text-xs',
        md:   'h-8 px-3.5 py-1.5',
        lg:   'h-10 px-5 text-sm',
        icon: 'h-8 w-8 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
)

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
