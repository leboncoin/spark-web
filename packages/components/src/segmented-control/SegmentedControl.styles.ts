import { cva, VariantProps } from 'class-variance-authority'

export const rootStyles = cva([
  'default:self-start',
  'group inline-flex flex-wrap',
  'relative items-stretch default:min-w-max',
  'rounded-xl p-sm',
  'bg-surface border-sm border-outline',
  // The whole group is outlined when one of its items has keyboard focus.
  'has-focus-visible:u-outline',
])

export const itemStyles = cva(
  [
    'relative z-raised',
    // Spacing and sizing use `default:` (zero specificity) so a consumer `className` overrides them.
    'flex flex-auto items-center justify-center default:gap-md',
    'rounded-[20px]',
    'cursor-pointer select-none',
    'font-medium',
    'transition-colors duration-150 motion-reduce:transition-none',
    // Focus is shown on the root, around the whole group.
    'outline-none',
    'data-disabled:cursor-not-allowed data-disabled:opacity-dim-3',
    'data-checked:text-on-support-container',
    // Avoid layout shift: simulate "bold" without changing font metrics.
    // Apply only to wrapped text nodes (not arbitrary nested JSX like Tag).
    'data-checked:[&>[data-spark-segmented-control-text]]:[text-shadow:0.35px_0_currentColor,-0.35px_0_currentColor]',
  ],
  {
    variants: {
      /**
       * Size of the items.
       */
      size: {
        sm: ['default:min-h-sz-36', 'default:px-md default:py-sm'],
        md: ['default:min-h-sz-44', 'default:px-lg default:py-md'],
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
)

export const indicatorStyles = cva([
  'absolute z-base',
  'rounded-[20px]',
  'bg-support-container border-md border-support',
  'transition-[left,top,width,height] duration-200 ease-in-out motion-reduce:transition-none',
  'pointer-events-none',
])

export type SegmentedControlStylesProps = VariantProps<typeof itemStyles>
