import type {
  AliasRef,
  ColorValue,
  ContrastPair,
  DimensionValue,
  FontFamilyValue,
  ShadowLayer,
  ShadowValue,
  Token,
  TokenDocument,
} from './types'

/**
 * Gives an explicit return type to every value:
 * `color, dimension, fontFamily, shadowLayer, shadow, alias`
 */
const color = (hex: string, alpha?: number): ColorValue => {
  return alpha === undefined ? { kind: 'color', hex } : { kind: 'color', hex, alpha }
}

const dimension = (value: number): DimensionValue => ({ kind: 'dimension', value, unit: 'px' })

const fontFamily = (family: string): FontFamilyValue => ({ kind: 'fontFamily', family })

const shadowLayer = (offsetY: number, blur: number, alpha: number): ShadowLayer => ({
  offsetX: dimension(0),
  offsetY: dimension(offsetY),
  blur: dimension(blur),
  spread: dimension(0),
  color: color('#0f172a', alpha),
})

const shadow = (...layers: ShadowLayer[]): ShadowValue => ({ kind: 'shadow', layers })

const alias = (tokenId: string): AliasRef => ({ kind: 'alias', tokenId })

/**
 * Colors from the template: `9 primitives and 8 semantic tokens`.
 * Semantic tokens alny alias primitives. Semantic tokens never hold a hard-coded color.
 */
const colorTokens: Token[] = [
  { id: 'tok_brand_500', name: 'brand.500', type: 'color', value: color('#4f46e5') },
  { id: 'tok_brand_400', name: 'brand.400', type: 'color', value: color('#6366f1') },
  { id: 'tok_brand_600', name: 'brand.600', type: 'color', value: color('#4338ca') },
  { id: 'tok_slate_50', name: 'slate.50', type: 'color', value: color('#f8fafc') },
  { id: 'tok_slate_200', name: 'slate.200', type: 'color', value: color('#e2e8f0') },
  { id: 'tok_slate_400', name: 'slate.400', type: 'color', value: color('#94a3b8') },
  { id: 'tok_slate_500', name: 'slate.500', type: 'color', value: color('#64748b') },
  { id: 'tok_slate_900', name: 'slate.900', type: 'color', value: color('#0f172a') },
  { id: 'tok_neutral_0', name: 'neutral.0', type: 'color', value: color('#ffffff') },

  { id: 'tok_bg_default', name: 'bg.default', type: 'color', value: alias('tok_neutral_0') },
  { id: 'tok_bg_primary', name: 'bg.primary', type: 'color', value: alias('tok_brand_500') },
  { id: 'tok_bg_subtle', name: 'bg.subtle', type: 'color', value: alias('tok_slate_50') },
  { id: 'tok_text_primary', name: 'text.primary', type: 'color', value: alias('tok_slate_900') },
  { id: 'tok_text_muted', name: 'text.muted', type: 'color', value: alias('tok_slate_500') },
  { id: 'tok_text_subtle', name: 'text.subtle', type: 'color', value: alias('tok_slate_400') },
  { id: 'tok_text_inverse', name: 'text.inverse', type: 'color', value: alias('tok_neutral_0') },
  {
    id: 'tok_border_default',
    name: 'border.default',
    type: 'color',
    value: alias('tok_slate_200'),
  },
]

/**
 * Typography: one font family plus four font sizes.
 */
const typographyTokens: Token[] = [
  { id: 'tok_family_sans', name: 'family.sans', type: 'fontFamily', value: fontFamily('Inter') },
  { id: 'tok_size_xs', name: 'size.xs', type: 'dimension', value: dimension(11) },
  { id: 'tok_size_sm', name: 'size.sm', type: 'dimension', value: dimension(12) },
  { id: 'tok_size_base', name: 'size.base', type: 'dimension', value: dimension(14) },
  { id: 'tok_size_lg', name: 'size.lg', type: 'dimension', value: dimension(16) },
]

const spacingTokens: Token[] = [
  { id: 'tok_space_1', name: 'space.1', type: 'dimension', value: dimension(4) },
  { id: 'tok_space_2', name: 'space.2', type: 'dimension', value: dimension(8) },
  { id: 'tok_space_3', name: 'space.3', type: 'dimension', value: dimension(12) },
  { id: 'tok_space_4', name: 'space.4', type: 'dimension', value: dimension(16) },
  { id: 'tok_space_6', name: 'space.6', type: 'dimension', value: dimension(24) },
]

const radiusTokens: Token[] = [
  { id: 'tok_radius_sm', name: 'radius.sm', type: 'dimension', value: dimension(6) },
  { id: 'tok_radius_md', name: 'radius.md', type: 'dimension', value: dimension(10) },
  { id: 'tok_radius_full', name: 'radius.full', type: 'dimension', value: dimension(999) },
]

/**
 * Shadows are two-layer values.
 * The layer color is the slate.
 */
const shadowTokens: Token[] = [
  {
    id: 'tok_shadow_sm',
    name: 'shadow.sm',
    type: 'shadow',
    description: 'soft',
    value: shadow(shadowLayer(1, 3, 0.08), shadowLayer(1, 2, 0.04)),
  },
  {
    id: 'tok_shadow_md',
    name: 'shadow.md',
    type: 'shadow',
    description: 'raised',
    value: shadow(shadowLayer(8, 24, 0.08), shadowLayer(2, 6, 0.04)),
  },
  {
    id: 'tok_shadow_lg',
    name: 'shadow.lg',
    type: 'shadow',
    description: 'floating',
    value: shadow(shadowLayer(16, 40, 0.12), shadowLayer(4, 12, 0.05)),
  },
]

/**
 * Pairs from the template.
 * Stores which token sits on which.
 */
const contrastPairs: ContrastPair[] = [
  {
    id: 'pair_text_primary_on_bg_default',
    foregroundTokenId: 'tok_text_primary',
    backgroundTokenId: 'tok_bg_default',
    context: 'normal',
  },
  {
    id: 'pair_text_inverse_on_bg_primary',
    foregroundTokenId: 'tok_text_inverse',
    backgroundTokenId: 'tok_bg_primary',
    context: 'normal',
  },
  {
    id: 'pair_text_muted_on_bg_default',
    foregroundTokenId: 'tok_text_muted',
    backgroundTokenId: 'tok_bg_default',
    context: 'normal',
  },
  {
    id: 'pair_text_subtle_on_bg_default',
    foregroundTokenId: 'tok_text_subtle',
    backgroundTokenId: 'tok_bg_default',
    context: 'normal',
  },
]

/**
 * The preset document: 33 tokens and 4 contrast pairs.
 * Themes will be added later
 */
export const defaultDocument = {
  schemaVersion: 1,
  themes: ['light', 'dark'],
  tokens: [...colorTokens, ...typographyTokens, ...spacingTokens, ...radiusTokens, ...shadowTokens],
  contrastPairs,
} satisfies TokenDocument
