import type { IconName } from '@shared/ui'

export type GroupMark = { kind: 'icon'; name: IconName } | { kind: 'text'; value: string }

export interface TokenGroupConfig {
  id: string
  title: string
  mark: GroupMark
  matches: (name: string) => boolean
}

export const TOKEN_GROUPS: TokenGroupConfig[] = [
  {
    id: 'colors',
    title: 'Colors',
    mark: { kind: 'icon', name: 'grid' },
    matches: (name) => /^(brand|slate|neutral|bg|text|border)\./.test(name),
  },
  {
    id: 'typography',
    title: 'Typography',
    mark: { kind: 'text', value: 'Aa' },
    matches: (name) => /^(family|size)\./.test(name),
  },
  {
    id: 'spacing',
    title: 'Spacing',
    mark: { kind: 'icon', name: 'spacing' },
    matches: (name) => name.startsWith('space.'),
  },
  {
    id: 'radius',
    title: 'Radius',
    mark: { kind: 'icon', name: 'radius' },
    matches: (name) => name.startsWith('radius.'),
  },
  {
    id: 'shadows',
    title: 'Shadows',
    mark: { kind: 'icon', name: 'shadow' },
    matches: (name) => name.startsWith('shadow.'),
  },
]
