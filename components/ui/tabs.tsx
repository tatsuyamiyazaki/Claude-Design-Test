'use client'

import * as TabsPrimitive from '@radix-ui/react-tabs'
import { cn } from '@/lib/utils'

const Tabs = TabsPrimitive.Root

const TabsList = ({ className, ...props }: React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>) => (
  <TabsPrimitive.List
    className={cn(
      'flex gap-1 border-b border-[#E2E8F0] mb-5',
      className
    )}
    {...props}
  />
)
TabsList.displayName = TabsPrimitive.List.displayName

const TabsTrigger = ({ className, ...props }: React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>) => (
  <TabsPrimitive.Trigger
    className={cn(
      'px-3.5 py-2.5 text-[13px] font-medium text-[#64748B] cursor-pointer',
      'border-b-2 border-transparent -mb-px',
      'transition-colors duration-[150ms]',
      'hover:text-[#0F172A]',
      'data-[state=active]:text-[#1F2C69] data-[state=active]:border-[#1F2C69] data-[state=active]:font-semibold',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F2C69] focus-visible:ring-offset-2',
      className
    )}
    {...props}
  />
)
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName

const TabsContent = ({ className, ...props }: React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>) => (
  <TabsPrimitive.Content
    className={cn(
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F2C69] focus-visible:ring-offset-2',
      className
    )}
    {...props}
  />
)
TabsContent.displayName = TabsPrimitive.Content.displayName

export { Tabs, TabsList, TabsTrigger, TabsContent }
