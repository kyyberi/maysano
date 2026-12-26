// Data for the brand guidelines page (/brand/).
// Copy: maysano-brand-guidelines.md v1.0 · values: 02-brand-tokens-for-web.md · files: 03-asset-manifest.md (11 December 2026).
// Hex values here are the text shown and copied on the page; the colour chips themselves use the --mys-* variables.

export type FileEntry = { path: string; kb: number }

export const sections = [
  ['about-maysano', 'About Maysano'],
  ['logo', 'Logo'],
  ['colour', 'Colour'],
  ['typography', 'Typography'],
  ['iconography', 'Iconography'],
  ['illustrations', 'Illustrations'],
  ['voice-and-tone', 'Voice and tone'],
  ['layout-and-templates', 'Layout and templates'],
  ['downloads', 'Downloads'],
  ['licences-and-credits', 'Licences and credits'],
  ['contact', 'Contact'],
] as const

// Logo files: [svg KB, png KB, png @4x KB]
export const logoSizes: Record<string, [number, number, number]> = {
  color: [2, 23, 136], 'color-symbol': [1, 15, 94], 'color-wordmark': [2, 9, 49],
  white: [2, 19, 117], 'white-symbol': [1, 12, 83], 'white-wordmark': [2, 7, 43],
  black: [2, 22, 132], 'black-symbol': [1, 14, 92], 'black-wordmark': [2, 9, 48],
  'left-wordmark': [2, 9, 49], 'right-wordmark': [2, 9, 49],
}

export const logoWays = [
  { key: 'color', name: 'Colour', stage: 'bp-on-white', note: 'On white' },
  { key: 'white', name: 'White', stage: 'bp-on-ink', note: 'On ink #212527' },
  { key: 'black', name: 'Black', stage: 'bp-on-sage', note: 'On sage #8E9578' },
] as const

export const logoVersions = [
  { suffix: '', name: 'Full logo', cls: 'is-full' },
  { suffix: '-symbol', name: 'Symbol', cls: 'is-symbol' },
  { suffix: '-wordmark', name: 'Wordmark', cls: 'is-wordmark' },
] as const

export const logoDonts = [
  { cls: 'is-stretched', stage: 'bp-on-white', what: 'stretched', text: 'Don’t stretch, squash, rotate or skew it.' },
  { cls: 'is-recoloured', stage: 'bp-on-white', what: 'recoloured', text: 'Don’t recolour any part of the logo or swap its colours.' },
  { cls: 'is-effects', stage: 'bp-on-white', what: 'with a shadow and glow', text: 'Don’t add outlines, shadows, glows or other effects.' },
  { cls: '', stage: 'bp-on-sage', what: 'on the sage brand colour', text: 'Don’t put the colour logo on the sage brand colour: its top shape disappears.' },
  { cls: '', stage: 'bp-on-busy', what: 'on a busy background', text: 'Don’t put the colour logo on busy photos or patterns.' },
] as const

export const corePalette = [
  { name: 'Sage', step: 'primary 500', role: 'Brand colour: fills, shapes, highlights', v: 'primary-500', hex: '#8E9578' },
  { name: 'Deep sage', step: 'primary 700', role: 'Sage as text: eyebrows, big numbers, links', v: 'primary-700', hex: '#555948' },
  { name: 'Warm sand', step: 'brown 100', role: 'Warm backgrounds and bands', v: 'chart-1-100', hex: '#EDE5DF' },
  { name: 'Brown', step: 'brown 500', role: 'Warm accent', v: 'chart-1-500', hex: '#A57F60' },
  { name: 'Ink', step: 'neutral 900', role: 'Headings and body text', v: 'neutral-900', hex: '#212527' },
  { name: 'Slate', step: 'neutral 700', role: 'Secondary text, captions', v: 'neutral-700', hex: '#626E76' },
  { name: 'Mist', step: 'neutral 50', role: 'Page background', v: 'neutral-50', hex: '#F6F8F9' },
  { name: 'White', step: '', role: 'Cards and surfaces', v: 'white', hex: '#FFFFFF' },
  { name: 'Green', step: 'success 500', role: 'Small accent', v: 'success-500', hex: '#6E9887' },
] as const

export const rampSteps = ['25', '50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'] as const

export const ramps = [
  { name: 'Sage', alias: 'primary', prefix: 'primary', hexes: ['#F9FAF8', '#F4F4F2', '#E8EAE4', '#D2D5C9', '#BBBFAE', '#A5AA93', '#8E9578', '#727760', '#555948', '#393C30', '#1C1E18', '#0E0F0C'] },
  { name: 'Brown', alias: '', prefix: 'chart-1', hexes: ['#FAF9F7', '#F6F2EF', '#EDE5DF', '#DBCCBF', '#C9B2A0', '#B79980', '#A57F60', '#84664D', '#634C3A', '#423326', '#211913', '#110D0A'] },
  { name: 'Grey', alias: 'neutral', prefix: 'neutral', hexes: ['#FAFBFC', '#F6F8F9', '#EDF1F3', '#DBE3E7', '#C8D4DC', '#B6C6D0', '#A4B8C4', '#83939D', '#626E76', '#424A4E', '#212527', '#101214'] },
  { name: 'Green', alias: 'success', prefix: 'success', hexes: ['#F8FAF9', '#F0F5F3', '#E2EAE7', '#C5D6CF', '#A8C1B7', '#8BAD9F', '#6E9887', '#587A6C', '#425B51', '#2C3D36', '#161E1B', '#0B0F0E'] },
] as const

export const contrastPairs = [
  { fg: 'Ink', fgHex: '#212527', fgVar: 'neutral-900', bg: 'Mist', bgHex: '#F6F8F9', bgVar: 'neutral-50', ratio: '14.5 : 1', use: 'All text' },
  { fg: 'Slate', fgHex: '#626E76', fgVar: 'neutral-700', bg: 'Mist', bgHex: '#F6F8F9', bgVar: 'neutral-50', ratio: '4.9 : 1', use: 'Secondary text' },
  { fg: 'Deep sage', fgHex: '#555948', fgVar: 'primary-700', bg: 'White', bgHex: '#FFFFFF', bgVar: 'white', ratio: '7.2 : 1', use: 'Sage text, links' },
  { fg: 'Sage 600', fgHex: '#727760', fgVar: 'primary-600', bg: 'White', bgHex: '#FFFFFF', bgVar: 'white', ratio: '4.6 : 1', use: 'Smallest sage text allowed' },
  { fg: 'Black', fgHex: '#101214', fgVar: 'neutral-950', bg: 'Sage', bgHex: '#8E9578', bgVar: 'primary-500', ratio: '6.0 : 1', use: 'Text on sage fills' },
  { fg: 'Neutral 800', fgHex: '#424A4E', fgVar: 'neutral-800', bg: 'Warm sand', bgHex: '#EDE5DF', bgVar: 'chart-1-100', ratio: '7.3 : 1', use: 'Text on warm bands' },
] as const

export const statusColours = [
  { meaning: 'Success', colour: 'Green', v: 'success-500', hex: '#6E9887' },
  { meaning: 'Information', colour: 'Blue', v: 'info-500', hex: '#42BFDD' },
  { meaning: 'Warning', colour: 'Orange', v: 'warning-500', hex: '#F4845F' },
  { meaning: 'Error', colour: 'Pink', v: 'danger-500', hex: '#CA6680' },
] as const

export const chartColours = [
  { series: '1', colour: 'Brown', light: ['chart-1-500', '#A57F60'], dark: ['chart-1-400', '#B79980'] },
  { series: '2', colour: 'Purple', light: ['chart-2-500', '#7261A3'], dark: ['chart-2-400', '#8E81B5'] },
  { series: '3', colour: 'Blue', light: ['chart-3-500', '#247BA0'], dark: ['chart-3-400', '#5095B3'] },
] as const

export const typeScale = [
  ['Heading 1', 60, 72, 700], ['Heading 2', 48, 60, 700], ['Heading 3', 40, 48, 700], ['Heading 4', 32, 40, 700],
  ['Heading 5', 24, 28, 700], ['Heading 6', 20, 24, 700], ['Body large', 20, 24, 400], ['Body', 16, 20, 400],
  ['Small, label', 12, 16, 400], ['Caption', 12, 16, 700],
] as const

export const presentationScale = [
  ['Cover title', '120 px', 'Bold'], ['Closing quote', '128 px', 'Bold'], ['Section title', '96 px', 'Bold'],
  ['Slide title', '72 px', 'Bold'], ['Big number', '280 px', 'Bold'], ['Subhead, lead text', '36 px', 'Bold / Regular'],
  ['Body', '30 px', 'Regular'], ['Eyebrow', '24 px', 'Bold, uppercase, +2 px letter spacing'], ['Footer, source', '24 px', 'Regular'],
] as const

export const illustrations = [
  { slug: 'data-to-product', w: 1664, h: 600, name: 'Data to product', shows: 'Raw data processed into packaged data products', alt: 'Scattered raw data flowing through a processing unit and emerging as packaged data products, inspected by a person' },
  { slug: 'decisions', w: 1664, h: 600, name: 'Decisions', shows: 'Two people reviewing a dashboard together', alt: 'Two people reviewing a dashboard of charts and KPIs to make decisions' },
  { slug: 'laptop', w: 800, h: 600, name: 'Laptop', shows: 'A person working at a laptop', alt: 'Person working at a laptop at a desk' },
  { slug: 'governance', w: 800, h: 600, name: 'Governance', shows: 'A policy checklist linked to code, with a shield', alt: 'Machine-readable governance: a policy document with checks linked to code, guarded by a shield' },
] as const

// ---------- Download file lists (paths relative to /brand/) ----------
const logoFiles: FileEntry[] = Object.entries(logoSizes).flatMap(([key, [svg, png, png4]]) => [
  { path: `logos/svg/Maysano-logo-${key}.svg`, kb: svg },
  { path: `logos/png/Maysano-logo-${key}.png`, kb: png },
  { path: `logos/png/Maysano-logo-${key}@4x.png`, kb: png4 },
]).sort((a, b) => a.path.localeCompare(b.path))

const faviconPngs: [string, number[]][] = [['color', [1, 1, 2, 7, 24]], ['white', [1, 1, 1, 6, 20]], ['black', [1, 1, 2, 7, 23]]]
const faviconFiles: FileEntry[] = [
  { path: 'favicons/favicon.ico', kb: 3 },
  { path: 'favicons/svg/Maysano-favicon-color.svg', kb: 1 },
  { path: 'favicons/svg/Maysano-favicon-white.svg', kb: 1 },
  { path: 'favicons/svg/Maysano-favicon-black.svg', kb: 1 },
  { path: 'favicons/png/Maysano-apple-touch-icon.png', kb: 5 },
  ...faviconPngs.flatMap(([colour, sizes]) => [16, 32, 48, 192, 512].map((px, index) => ({ path: `favicons/png/Maysano-favicon-${colour}-${px}.png`, kb: sizes[index] }))),
]

// [light svg, light png, dark svg, dark png] KB
const illustrationSizes: Record<string, [number, number, number, number]> = {
  'data-to-product': [16, 102, 16, 103], decisions: [14, 89, 14, 89], governance: [12, 43, 12, 44], laptop: [10, 54, 11, 104],
  'spot-principles': [2, 49, 2, 49], 'spot-roles': [3, 50, 3, 50], 'spot-standard': [3, 44, 3, 44],
}
const illustrationFiles: FileEntry[] = Object.entries(illustrationSizes).flatMap(([slug, [ls, lp, ds, dp]]) => [
  { path: `illustrations/light/svg/maysano-${slug}.svg`, kb: ls },
  { path: `illustrations/light/png/maysano-${slug}.png`, kb: lp },
  { path: `illustrations/dark/svg/maysano-${slug}-dark.svg`, kb: ds },
  { path: `illustrations/dark/png/maysano-${slug}-dark.png`, kb: dp },
])

export const fileGroups = { logo: logoFiles, favicon: faviconFiles, illustration: illustrationFiles }

export function formatSize(kb: number) {
  if (kb >= 1000) return `${(kb / 1000).toFixed(1).replace(/\.0$/, '')} MB`
  return `${kb} KB`
}

export function totalKb(files: FileEntry[], extension?: string) {
  return files.filter((file) => !extension || file.path.endsWith(extension)).reduce((sum, file) => sum + file.kb, 0)
}

export const lightHexes = new Set(['#FFFFFF', '#F6F8F9', '#EDE5DF'])
