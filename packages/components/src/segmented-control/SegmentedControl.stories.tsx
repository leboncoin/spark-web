import { ConversationFill } from '@spark-ui/icons/ConversationFill'
import { FireFill } from '@spark-ui/icons/FireFill'
import { MailFill } from '@spark-ui/icons/MailFill'
import type { Meta, StoryFn } from '@storybook/react-vite'
import { cx } from 'class-variance-authority'
import { useState } from 'react'

import { SegmentedControl } from '.'
import { FormField } from '../form-field'
import { Icon } from '../icon'
import { Tag } from '../tag'
import { SegmentedControlIndicator as Indicator } from './SegmentedControlIndicator'
import { SegmentedControlItem as Item } from './SegmentedControlItem'

const meta: Meta<typeof SegmentedControl> = {
  title: 'Components/SegmentedControl',
  component: SegmentedControl,
  subcomponents: {
    'SegmentedControl.Item': Item,
    'SegmentedControl.Indicator': Indicator,
  },
  tags: ['form'],
  argTypes: {
    rowLength: {
      control: { type: 'number', min: 1, max: 10 },
      description: 'Number of items per row. Undefined displays all items in a single row.',
      table: {
        defaultValue: { summary: 'undefined' },
        type: { summary: 'number | undefined' },
      },
    },
  },
  parameters: {
    design: {
      type: 'figma',
      url: '',
      allowFullscreen: true,
    },
  },
}

export default meta

export const Default: StoryFn = () => {
  const [value, setValue] = useState<string | undefined>(undefined)

  return (
    <SegmentedControl value={value} onValueChange={setValue}>
      <SegmentedControl.Indicator />
      <SegmentedControl.Item value="day">Day</SegmentedControl.Item>
      <SegmentedControl.Item value="week">Week</SegmentedControl.Item>
      <SegmentedControl.Item value="month">Month</SegmentedControl.Item>
    </SegmentedControl>
  )
}

const sizes = ['sm', 'md'] as const

export const Sizes: StoryFn = _args => (
  <div className="gap-lg flex flex-col">
    {sizes.map(size => (
      <SegmentedControl key={size} size={size} defaultValue="week">
        <SegmentedControl.Indicator />
        <SegmentedControl.Item value="day">Day</SegmentedControl.Item>
        <SegmentedControl.Item value="week">Week</SegmentedControl.Item>
        <SegmentedControl.Item value="month">Month</SegmentedControl.Item>
      </SegmentedControl>
    ))}
  </div>
)

export const WithIcons: StoryFn = _args => (
  <SegmentedControl defaultValue="today">
    <SegmentedControl.Indicator />
    <SegmentedControl.Item value="inbox">
      <Icon size="sm">
        <MailFill />
      </Icon>
      Inbox
    </SegmentedControl.Item>
    <SegmentedControl.Item value="today">
      <Icon size="sm">
        <ConversationFill />
      </Icon>
      Today
    </SegmentedControl.Item>
    <SegmentedControl.Item value="upcoming">
      <Icon size="sm">
        <FireFill />
      </Icon>
      Upcoming
    </SegmentedControl.Item>
  </SegmentedControl>
)

export const Disabled: StoryFn = _args => (
  <SegmentedControl defaultValue="week">
    <SegmentedControl.Indicator />
    <SegmentedControl.Item value="day" disabled>
      Day
    </SegmentedControl.Item>
    <SegmentedControl.Item value="week">Week</SegmentedControl.Item>
    <SegmentedControl.Item value="month">Month</SegmentedControl.Item>
  </SegmentedControl>
)

export const CustomContent: StoryFn = _args => (
  <SegmentedControl defaultValue="none">
    <SegmentedControl.Indicator />
    <SegmentedControl.Item value="none">Aucune</SegmentedControl.Item>
    <SegmentedControl.Item value="premium" className="gap-xs flex flex-col items-center">
      <strong>2$ per month</strong>
      <Tag design="tinted" intent="neutral">
        No commitment
      </Tag>
    </SegmentedControl.Item>
  </SegmentedControl>
)

export const NoIndicator: StoryFn = _args => {
  const checkedStyles = cx('data-checked:bg-surface-inverse data-checked:text-on-surface-inverse')

  return (
    <SegmentedControl defaultValue="none">
      <SegmentedControl.Item value="none" className={checkedStyles}>
        Aucune
      </SegmentedControl.Item>
      <SegmentedControl.Item value="premium" className={checkedStyles}>
        2$ per month
      </SegmentedControl.Item>
    </SegmentedControl>
  )
}

export const FieldLabel: StoryFn = _args => (
  <FormField name="view">
    <FormField.Label>Display</FormField.Label>
    <SegmentedControl defaultValue="week">
      <SegmentedControl.Indicator />
      <SegmentedControl.Item value="day">Day</SegmentedControl.Item>
      <SegmentedControl.Item value="week">Week</SegmentedControl.Item>
      <SegmentedControl.Item value="month">Month</SegmentedControl.Item>
    </SegmentedControl>
  </FormField>
)

export const FieldHelperMessage: StoryFn = _args => (
  <FormField name="view">
    <FormField.Label>Display</FormField.Label>
    <SegmentedControl defaultValue="week">
      <SegmentedControl.Indicator />
      <SegmentedControl.Item value="day">Day</SegmentedControl.Item>
      <SegmentedControl.Item value="week">Week</SegmentedControl.Item>
      <SegmentedControl.Item value="month">Month</SegmentedControl.Item>
    </SegmentedControl>
    <FormField.HelperMessage>Choose the granularity of the calendar view.</FormField.HelperMessage>
  </FormField>
)

export const FieldRequired: StoryFn = _args => (
  <FormField name="view" isRequired>
    <FormField.Label>Display</FormField.Label>
    <SegmentedControl defaultValue="week">
      <SegmentedControl.Indicator />
      <SegmentedControl.Item value="day">Day</SegmentedControl.Item>
      <SegmentedControl.Item value="week">Week</SegmentedControl.Item>
      <SegmentedControl.Item value="month">Month</SegmentedControl.Item>
    </SegmentedControl>
  </FormField>
)

export const MultiRowThreeColumns: StoryFn = () => {
  const [value, setValue] = useState<string>('hour')

  return (
    <SegmentedControl value={value} onValueChange={setValue} rowLength={3}>
      <SegmentedControl.Indicator />
      <SegmentedControl.Item value="hour">Hour</SegmentedControl.Item>
      <SegmentedControl.Item value="day">Day</SegmentedControl.Item>
      <SegmentedControl.Item value="week">Week</SegmentedControl.Item>
      <SegmentedControl.Item value="month">Month</SegmentedControl.Item>
      <SegmentedControl.Item value="year">Year</SegmentedControl.Item>
    </SegmentedControl>
  )
}
