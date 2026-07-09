import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/* shadcn/ui-style Button, themed for the bright casual-game look.
   Chunky rounded pill shapes, hard offset shadow that "presses" on click —
   like the big green FIND ME banner buttons in the reference games. */
const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2 whitespace-nowrap select-none',
    'font-display rounded-full transition-all duration-100 cursor-pointer',
    'border-2 border-white/70',
    'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold/70',
    'disabled:pointer-events-none disabled:opacity-50',
    'active:translate-y-[3px] active:shadow-none',
  ].join(' '),
  {
    variants: {
      variant: {
        primary:
          'bg-sunset text-white shadow-[0_5px_0_0_var(--color-sunset-deep)] hover:brightness-105',
        secondary:
          'bg-paper text-ink shadow-[0_5px_0_0_rgba(59,33,54,0.25)] hover:bg-paper-2',
        ghost:
          'border-transparent bg-transparent text-ink-soft shadow-none hover:bg-white/60 hover:text-ink',
        win: 'bg-leaf text-white shadow-[0_5px_0_0_var(--color-leaf-deep)] hover:brightness-105',
      },
      size: {
        sm: 'h-9 px-4 text-sm',
        md: 'h-12 px-6 text-base',
        lg: 'h-14 px-8 text-xl',
        icon: 'h-11 w-11',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : 'button'
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />
}

export { Button, buttonVariants }
