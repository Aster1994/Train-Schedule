export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

// Used by BaseSelect and BaseRadioGroup
export interface SelectOption<T extends string | number = string | number> {
  value: T
  label: string
  // icon name with "lucide:" at first
  icon?: string
}
