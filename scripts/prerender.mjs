import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = fileURLToPath(new URL('../', import.meta.url))
const outputDirectory = fileURLToPath(new URL('../dist/', import.meta.url))
const outputPath = fileURLToPath(new URL('../dist/index.html', import.meta.url))
const serverEntry = new URL('../dist-ssr/entry-server.js', import.meta.url)
const serverOutput = fileURLToPath(new URL('../dist-ssr', import.meta.url))

const [{ render }, template] = await Promise.all([
  import(serverEntry.href),
  readFile(outputPath, 'utf8'),
])
const kentaroStyleAsset = (await readdir(new URL('../dist/assets/', import.meta.url)))
  .find((file) => /^kentaro-.*\.css$/.test(file))

const rootMarker = '<div id="root"></div>'
if (!template.includes(rootMarker)) {
  throw new Error(`Unable to find the application root in ${outputPath.replace(projectRoot, '')}`)
}

const kentaroOgImage = 'https://maysano.com/og/kentaro-business-experience.jpg'
const kentaroOgImageAlt = 'Kentaro, an AI agent, and a business owner working together in an office.'
const kentaroHeroAlt = 'Kentaro navigates workplace uncertainty across meetings, requests and paperwork.'

const plugins = JSON.parse(await readFile(new URL('../src/content/sdkPlugins.json', import.meta.url), 'utf8'))

const pluginPages = [
  { slug: '', title: 'ODPS Data Product SDK Plugins', description: 'Explore professional plugins for the open-source ODPS Data Product SDK.' },
  { slug: 'pilot', title: 'SDK Plugin Commercial Pilot', description: 'Explore the 7-day SDK plugin pilot, included support and licensing credit.' },
  { slug: 'flows', title: 'SDK Workflow Examples', description: 'Explore SDK workflow examples for handovers, contracts and catalog metadata.' },
  { slug: 'shop', title: 'SDK Plugin Collection', description: 'Explore plugins for data platforms, catalogs, semantics and delivery workflows.' },
  { slug: 'getting-started', title: 'Getting Started with SDK Plugins', description: 'Explore the path from purchase to installing and using an SDK plugin.' },
  { slug: 'health-data-interoperability', title: 'Health Data Interoperability', description: 'A proposed SDK plugin to map, transform and validate health data against healthcare profiles.' },
  ...plugins.map((plugin) => ({ slug: plugin.slug, title: plugin.name, description: plugin.summary })),
].map(({ slug, title, description }) => {
  const path = `/sdk-plugins/${slug ? `${slug}/` : ''}`
  return { pathname: path, outputPath: `${outputDirectory}${path.slice(1)}index.html`, title: `${title} | Maysano`, description, canonical: `https://maysano.com${path}`, ogType: 'website', assetPrefix: slug ? '../../' : '../' }
})

const pages = [
  ...pluginPages,
  {
    pathname: '/shop/',
    outputPath: `${outputDirectory}shop/index.html`,
    title: 'Maysano Shop | A marketplace for skills and SDK plugins',
    description: 'Maysano Shop is opening to independent developers and vendors with agent skills and SDK plugins. Bring an open-source project or a commercial offering.',
    canonical: 'https://maysano.com/shop/',
    ogImage: 'https://maysano.com/shop/sdk-plugins-agent-skills.webp',
    ogImageAlt: 'SDK Plugins and Agent Skills catalog cases',
    ogImageType: 'image/webp',
    ogType: 'website',
    routeStyle: 'shop',
    assetPrefix: '../',
  },
  {
    pathname: '/',
    outputPath,
    title: 'Maysano | Connect Data Products to Business Strategy',
    description: 'Maysano connects business objectives, use cases, data products, governance and AI agents through a shared knowledge graph.',
    canonical: 'https://maysano.com/',
    ogType: 'website',
    assetPrefix: './',
  },
  {
    pathname: '/brand/',
    outputPath: `${outputDirectory}brand/index.html`,
    title: 'Maysano Brand Guidelines | Logo, Colour, Type and Downloads',
    description: 'How to present Maysano consistently: logo, colours, typography, icons, illustrations and voice, with the brand kit to download.',
    canonical: 'https://maysano.com/brand/',
    ogType: 'website',
    routeStyle: 'brand',
    assetPrefix: '../',
  },
  {
    pathname: '/insights/',
    outputPath: `${outputDirectory}insights/index.html`,
    title: 'Maysano Insights | Governed Data Product Portfolios',
    description: 'Practical guidance for teams connecting business objectives, use cases, data products, governance, and AI operations.',
    canonical: 'https://maysano.com/insights/',
    ogType: 'website',
    assetPrefix: '../',
  },
  {
    pathname: '/architecture/',
    outputPath: `${outputDirectory}architecture/index.html`,
    title: 'Maysano Reference Architecture | Data Products, Knowledge Graph & Governed AI',
    description: 'Explore how Maysano connects business objectives, data product portfolios, knowledge graphs, governance, and AI agents with existing enterprise systems.',
    canonical: 'https://maysano.com/architecture/',
    ogType: 'website',
    assetPrefix: '../',
  },
  {
    pathname: '/kentaro/',
    outputPath: `${outputDirectory}kentaro/index.html`,
    title: 'Kentaro | Workplace Friction, One Minute at a Time | Maysano',
    description: 'Kentaro’s one-minute stories show how missing context, unclear mandates and blurred decision rights create friction between business people and AI agents.',
    canonical: 'https://maysano.com/kentaro/',
    ogType: 'website',
    ogImage: kentaroOgImage,
    ogImageAlt: kentaroOgImageAlt,
    ogImageType: 'image/jpeg',
    preloadImageAlt: kentaroHeroAlt,
    mobilePreloadImageAlt: kentaroHeroAlt,
    routeStyle: 'kentaro',
    assetPrefix: '../',
  },
  {
    pathname: '/kentaro/why-kentaro-exists/',
    outputPath: `${outputDirectory}kentaro/why-kentaro-exists/index.html`,
    title: 'Why Kentaro Exists | Maysano',
    description: 'A background exploration of how business people and AI agents can work together with clearer context, authority, and accountability.',
    canonical: 'https://maysano.com/kentaro/why-kentaro-exists/',
    ogType: 'article',
    ogImage: kentaroOgImage,
    ogImageAlt: kentaroOgImageAlt,
    ogImageType: 'image/jpeg',
    routeStyle: 'kentaro',
    assetPrefix: '../../',
  },
  {
    pathname: '/insights/data-catalog-vs-data-product-portfolio-management/',
    outputPath: `${outputDirectory}insights/data-catalog-vs-data-product-portfolio-management/index.html`,
    title: 'Data Catalog vs. Data Product Portfolio Management | Maysano',
    description: 'A practical guide to connecting data assets with business objectives, investment decisions, governance, and AI operations.',
    canonical: 'https://maysano.com/insights/data-catalog-vs-data-product-portfolio-management/',
    ogType: 'article',
    ogImage: 'https://maysano.com/og/insight-data-catalog-portfolio.png',
    ogImageAlt: 'Maysano Insight: Data Catalog vs. Data Product Portfolio Management: Why Enterprises Need Both',
    assetPrefix: '../../',
  },
  {
    pathname: '/insights/data-contracts-and-data-product-specifications/',
    outputPath: `${outputDirectory}insights/data-contracts-and-data-product-specifications/index.html`,
    title: 'Data Contracts and Data Product Specifications | Maysano',
    description: 'Why defining how data is delivered is different from defining the complete product, and why enterprise AI needs both.',
    canonical: 'https://maysano.com/insights/data-contracts-and-data-product-specifications/',
    ogType: 'article',
    ogImage: 'https://maysano.com/og/insight-data-contracts-specifications.png',
    ogImageAlt: 'Maysano Insight: Data Contracts and Data Product Specifications: Different Jobs, One Product',
    assetPrefix: '../../',
  },
  {
    pathname: '/insights/traditional-governance-to-minimum-lovable-governance/',
    outputPath: `${outputDirectory}insights/traditional-governance-to-minimum-lovable-governance/index.html`,
    title: 'From Traditional Governance to Minimum Lovable Governance | Maysano',
    description: 'Why enterprise data product governance should become part of everyday work instead of a separate process that slows it down.',
    canonical: 'https://maysano.com/insights/traditional-governance-to-minimum-lovable-governance/',
    ogType: 'article',
    ogImage: 'https://maysano.com/og/insight-minimum-lovable-governance.png',
    ogImageAlt: 'Maysano Insight: From Traditional Governance to Minimum Lovable Governance',
    assetPrefix: '../../',
  },
  {
    pathname: '/insights/knowledge-graph-vs-ontology/',
    outputPath: `${outputDirectory}insights/knowledge-graph-vs-ontology/index.html`,
    title: 'Knowledge Graph vs. Ontology | Maysano',
    description: 'Why organizations need both connected business knowledge and shared meaning, and why building a large enterprise ontology is not always the right starting point.',
    canonical: 'https://maysano.com/insights/knowledge-graph-vs-ontology/',
    ogType: 'article',
    ogImage: 'https://maysano.com/og/insight-knowledge-graph-ontology.png',
    ogImageAlt: 'Maysano Insight: Knowledge Graph vs. Ontology: What Enterprise Data Products Need',
    assetPrefix: '../../',
  },
  {
    pathname: '/insights/traditional-ai-agents-vs-governed-ai-agents/',
    outputPath: `${outputDirectory}insights/traditional-ai-agents-vs-governed-ai-agents/index.html`,
    title: 'Traditional AI Agents vs. Governed AI Agents | Maysano',
    description: 'An AI agent that produces an answer is different from an AI agent that operates within business responsibilities, governance requirements, and accountable enterprise workflows.',
    canonical: 'https://maysano.com/insights/traditional-ai-agents-vs-governed-ai-agents/',
    ogType: 'article',
    ogImage: 'https://maysano.com/og/insight-governed-ai-agents.png',
    ogImageAlt: 'Maysano Insight: Traditional AI Agents vs. Governed AI Agents for Enterprise Data Work',
    assetPrefix: '../../',
  },
  {
    pathname: '/insights/manual-vs-ai-assisted-governed-data-product-delivery/',
    outputPath: `${outputDirectory}insights/manual-vs-ai-assisted-governed-data-product-delivery/index.html`,
    title: 'Manual vs. AI-Assisted, Governed Data Product Delivery | Maysano',
    description: 'Why enterprise data product delivery needs a better way to turn business discussions, requirements, and existing information into structured, governed product work.',
    canonical: 'https://maysano.com/insights/manual-vs-ai-assisted-governed-data-product-delivery/',
    ogType: 'article',
    ogImage: 'https://maysano.com/og/insight-ai-assisted-delivery.png',
    ogImageAlt: 'Maysano Insight: Manual vs. AI-Assisted, Governed Data Product Delivery',
    assetPrefix: '../../',
  },
  {
    pathname: '/insights/ai-control-plane-vs-data-product-operating-layer/',
    outputPath: `${outputDirectory}insights/ai-control-plane-vs-data-product-operating-layer/index.html`,
    title: 'AI Control Plane vs. Data Product Operating Layer | Maysano',
    description: 'AI control planes govern how agents execute. A data product operating layer connects execution to objectives, ownership, portfolio decisions, and outcomes.',
    canonical: 'https://maysano.com/insights/ai-control-plane-vs-data-product-operating-layer/',
    ogType: 'article',
    ogImage: 'https://maysano.com/og/insight-ai-control-plane-vs-operating-layer.png',
    ogImageAlt: 'Maysano Insight: AI Control Plane vs. Data Product Operating Layer: Why Enterprises Need Both',
    assetPrefix: '../../',
  },
]

function escapeHtml(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function withMetadata(html, page) {
  const title = escapeHtml(page.title)
  const description = escapeHtml(page.description)
  const canonical = escapeHtml(page.canonical)
  const ogImage = page.ogImage ? escapeHtml(page.ogImage) : null
  const ogImageAlt = page.ogImageAlt ? escapeHtml(page.ogImageAlt) : null
  const ogImageType = page.ogImageType ?? (page.ogImage?.endsWith('.png') ? 'image/png' : 'image/jpeg')

  const metadata = html
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${description}" />`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<meta property="og:type" content="[^"]*" \/>/, `<meta property="og:type" content="${page.ogType}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${title}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${description}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${canonical}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${title}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${description}" />`)

  if (!ogImage || !ogImageAlt) return metadata

  return metadata
    .replace(/<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${ogImage}" />`)
    .replace(/<meta property="og:image:width" content="[^"]*" \/>/, '<meta property="og:image:width" content="1200" />')
    .replace(/<meta property="og:image:height" content="[^"]*" \/>/, '<meta property="og:image:height" content="630" />')
    .replace(/<meta property="og:image:type" content="[^"]*" \/>/, `<meta property="og:image:type" content="${ogImageType}" />`)
    .replace(/<meta property="og:image:alt" content="[^"]*" \/>/, `<meta property="og:image:alt" content="${ogImageAlt}" />`)
    .replace(/<meta name="twitter:card" content="[^"]*" \/>/, '<meta name="twitter:card" content="summary_large_image" />')
    .replace(/<meta name="twitter:image" content="[^"]*" \/>/, `<meta name="twitter:image" content="${ogImage}" />`)
    .replace(/<meta name="twitter:image:alt" content="[^"]*" \/>/, `<meta name="twitter:image:alt" content="${ogImageAlt}" />`)
}

function withRelativeAssets(html, assetPrefix) {
  return html.replace(/\b(src|href|srcSet)="(?:\.\/|\/(?=assets\/))(?=(?:assets\/|logo\.webp|platform-logos\/|sdk-(?:fragmented-landscape|seamless-connections)-display\.webp))/g, `$1="${assetPrefix}`)
}

function withRoutePerformance(html, page) {
  const withoutHomeHeroPreload = page.pathname === '/'
    ? html
    : html.replace(/\s*<link rel="preload" as="image" href="[^"]*hero-portfolio-flow[^\"]*" type="image\/webp"\s*\/>/, '')

  if (!page.preloadImageAlt) return withoutHomeHeroPreload

  const escapedAlt = escapeHtml(page.preloadImageAlt)
  const heroTag = [...withoutHomeHeroPreload.matchAll(/<img\b[^>]*>/g)]
    .map(([tag]) => tag)
    .find((tag) => tag.includes(`alt="${escapedAlt}"`))
  const heroSource = heroTag?.match(/\bsrc="([^"]+)"/)?.[1]

  if (!heroSource) throw new Error(`Unable to find the Kentaro hero image for ${page.pathname}`)

  const heroPicture = page.mobilePreloadImageAlt
    ? [...withoutHomeHeroPreload.matchAll(/<picture\b[^>]*>[\s\S]*?<\/picture>/g)]
      .map(([picture]) => picture)
      .find((picture) => picture.includes(`alt="${escapedAlt}"`))
    : null
  const mobileSource = heroPicture?.match(/<source\b[^>]*media="\(max-width: 680px\)"[^>]*srcSet="([^"]+)"/)?.[1]
  const preloadLinks = mobileSource
    ? `    <link rel="preload" as="image" href="${mobileSource}" type="image/webp" media="(max-width: 680px)" fetchpriority="high" />\n    <link rel="preload" as="image" href="${heroSource}" type="image/webp" media="(min-width: 681px)" fetchpriority="high" />\n`
    : `    <link rel="preload" as="image" href="${heroSource}" type="image/webp" fetchpriority="high" />\n`

  return withoutHomeHeroPreload.replace('</head>', `${preloadLinks}  </head>`)
}

// The brand page loads its own fonts and stylesheets from the brand kit in /brand/ (public/brand/).
const brandHead = [
  '    <link rel="preconnect" href="https://fonts.googleapis.com" />',
  '    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />',
  '    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sansation:ital,wght@0,300;0,400;0,700;1,300;1,400;1,700&amp;family=Courier+Prime:ital,wght@0,400;0,700;1,400&amp;display=swap" />',
  '    <link rel="stylesheet" href="./colours/maysano-colours.css" />',
  '    <link rel="stylesheet" href="./brand-page.css" />',
].join('\n')

function withRouteStyles(html, page) {
  if (page.routeStyle === 'shop') {
    return html.replace('</head>', '<link rel="stylesheet" href="./entry.css" />\n  </head>')
  }
  if (page.routeStyle === 'brand') return html.replace('</head>', `${brandHead}\n  </head>`)
  if (page.routeStyle !== 'kentaro') return html
  if (!kentaroStyleAsset) throw new Error('Unable to find the Kentaro route stylesheet')

  return html.replace('</head>', `    <link rel="stylesheet" href="${page.assetPrefix}assets/${kentaroStyleAsset}" />\n  </head>`)
}

for (const page of pages) {
  const appHtml = render(page.pathname).replace(/\bsrc="\/(?!\/)/g, 'src="./')
  const html = withRouteStyles(withRoutePerformance(withRelativeAssets(
    withMetadata(template, page).replace(rootMarker, `<div id="root">${appHtml}</div>`),
    page.assetPrefix,
  ), page), page)
  await mkdir(dirname(page.outputPath), { recursive: true })
  await writeFile(page.outputPath, html)
}

await rm(serverOutput, { recursive: true, force: true })
