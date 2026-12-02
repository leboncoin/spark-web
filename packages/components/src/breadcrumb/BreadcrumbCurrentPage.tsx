import { makeVariants } from '@spark-ui/internal-utils'
import { cva } from 'class-variance-authority'
import { ComponentPropsWithoutRef, Ref } from 'react'

import { Slot } from '../slot'
import { TextLink } from '../text-link'

export interface CurrentPageProps extends ComponentPropsWithoutRef<typeof TextLink> {
  asChild?: boolean
  className?: string
  ref?: Ref<HTMLAnchorElement>
}

/**
 * Same visual variants as TextLink, without the interactive (hover/focus) states,
 * since the current page is not a navigable link.
 */
const currentPageStyles = cva(['inline! overflow-hidden text-ellipsis whitespace-nowrap'], {
  variants: {
    intent: makeVariants<
      'intent',
      ['current', 'main', 'support', 'accent', 'success', 'alert', 'danger', 'info', 'neutral']
    >({
      current: ['text-current'],
      main: ['text-main'],
      support: ['text-support'],
      accent: ['text-accent'],
      success: ['text-success'],
      alert: ['text-alert'],
      danger: ['text-error'],
      info: ['text-info'],
      neutral: ['text-neutral'],
    }),
    bold: {
      true: 'font-medium',
    },
    underline: {
      true: 'underline',
    },
  },
})

/**
 * Indicates the current page in the breadcrumb trail. Renders a <span> element.
 */
export const CurrentPage = ({
  asChild = false,
  className,
  bold = true,
  intent = 'current',
  underline = false,
  children,
  ...rest
}: CurrentPageProps) => {
  const Component = asChild ? Slot : 'span'

  return (
    <Component
      data-spark-component="breadcrumb-current-page"
      role="link"
      aria-disabled
      aria-current="page"
      className={currentPageStyles({ className, bold, intent, underline })}
      {...rest}
    >
      {children}
    </Component>
  )
}

CurrentPage.displayName = 'Breadcrumb.CurrentPage'
