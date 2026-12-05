import plugins from '../content/sdkPlugins.json'
import { siteConfig } from '../config/site'
import { Header } from './Header'
import { Footer } from './Footer'

type Plugin = typeof plugins[number]
const root = '/sdk-plugins/'
const shop = `${root}shop/`
const contact = siteConfig.bookingUrl
const priceLabel = (plugin: Plugin) => `USD ${plugin.annualPrice.toLocaleString('en-US')} / year`
const dailyPriceLabel = (plugin: Plugin) => (plugin.annualPrice / 365).toFixed(2)

function PluginCard({ plugin }: { plugin: Plugin }) {
  return <article className="sdk-card"><div className="sdk-card__top"><span className="sdk-status">Planned</span><span className="sdk-card__platform">{plugin.platform}</span></div><h3><a href={`${root}${plugin.slug}/`}>{plugin.name}</a></h3><p>{plugin.summary}</p><div className="sdk-card__bottom"><span>{priceLabel(plugin)}</span><a href={`${root}${plugin.slug}/`}>Explore plugin <span aria-hidden="true">↗</span></a></div></article>
}
function Terms() {
  return <div className="sdk-terms"><article><span>01 / LICENSE</span><h3>Annual licenses</h3><p>Starting at USD 1,499 per plugin per production installation. Development and testing installations supporting the licensed production installation are included.</p></article><article><span>02 / BUNDLE</span><h3>20% off two or more</h3><p>When purchasing two or more plugins, the discount applies to their combined annual license price.</p></article><article><span>03 / COMMERCIAL PILOT</span><h3>30 days · USD 500</h3><p>Includes an optional joint kickoff, two hours of engineer support and standard email support. The pilot fee is credited against the annual license if you proceed.</p></article><article><span>04 / ENTERPRISE</span><h3>Built around your needs</h3><p>Discuss agreements for multiple installations, subsidiaries or custom support with Maysano.</p></article></div>
}
function Shell({ children }: { children: React.ReactNode }) {
  return <><a className="skip-link" href="#main-content">Skip to content</a><Header /><main id="main-content" className="sdk-page">{children}</main><Footer /></>
}
function Hero({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children?: React.ReactNode }) {
  return <header className="sdk-hero" data-page-hero><div className="container"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="sdk-hero__intro">{description}</p>{children}</div></header>
}
function Contact() { return <section className="sdk-cta"><div className="container"><p className="eyebrow">START A CONVERSATION</p><h2>Talk through your workflow</h2><p>Discuss a commercial pilot, plugin plans or an enterprise agreement with Maysano.</p><a className="button" href={contact}>Discuss your needs ↗</a></div></section> }
function Overview() {
  return <Shell><Hero eyebrow="MAYSANO / SDK EXTENSIONS" title="ODPS Data Product SDK Plugins" description="Connect product definitions to the platforms and delivery workflows your teams use. Explore planned professional extensions to the open-source SDK."><a className="button" href={shop}>Explore the plugin collection →</a></Hero>
    <section className="sdk-section"><div className="container sdk-split"><div><p className="eyebrow">OPEN FOUNDATION / PROFESSIONAL EXTENSIONS</p><h2>Start with the SDK. Extend the workflow.</h2></div><div><p>The open-source ODPS Data Product SDK is the foundation for working with data product definitions and handovers. Maysano’s proposed professional plugins aim to extend that work across platforms, catalogs and delivery tools.</p><p>The plugins shown here are planned. Their scope and compatibility are still being defined.</p></div></div></section>
    <section className="sdk-section sdk-section--tint"><div className="container"><p className="eyebrow">FROM INTENT TO DELIVERY</p><h2>A workflow grounded in product decisions</h2><div className="sdk-workflow"><article><span>01</span><h3>Business brief</h3><p>Start with the business need and the context for a product.</p></article><article><span>02</span><h3>Reviewed definition</h3><p>Use the SDK to work with a product definition and prepare a handover for review.</p></article><article><span>03</span><h3>Delivery handover</h3><p>Carry reviewed intent into delivery planning. Planned plugins aim to connect additional platform and repository workflows.</p></article></div></div></section>
    <section className="sdk-section"><div className="container"><div className="sdk-section-head"><div><p className="eyebrow">FEATURED / PLANNED</p><h2>Extend the places you work</h2></div><a className="sdk-link" href={shop}>View all plugins →</a></div><div className="sdk-grid">{plugins.slice(0, 3).map(plugin => <PluginCard key={plugin.slug} plugin={plugin} />)}</div></div></section>
    <section className="sdk-section sdk-section--tint"><div className="container"><p className="eyebrow">COMMERCIAL TERMS</p><h2>Choose the scope that fits</h2><Terms /></div></section><Contact /></Shell>
}
function Shop() { return <Shell><Hero eyebrow="SDK PLUGINS / COLLECTION" title="Explore the plugin collection" description="Professional extensions for platform, metadata, semantics and delivery workflows. Every plugin below is planned. Prices are annual per production installation."><a className="sdk-hero__back" href={root}>← SDK Plugins overview</a></Hero><section className="sdk-section"><div className="container"><div className="sdk-section-head"><h2>Planned plugins</h2><span>{plugins.length} proposals</span></div><div className="sdk-grid">{plugins.map(plugin => <PluginCard key={plugin.slug} plugin={plugin} />)}</div></div></section><section className="sdk-section sdk-section--tint"><div className="container"><p className="eyebrow">LICENSING & SUPPORT</p><h2>Commercial terms</h2><Terms /></div></section><Contact /></Shell> }
function Detail({ plugin }: { plugin: Plugin }) {
  const related = plugins.filter(item => plugin.related.includes(item.slug))
  return <Shell><Hero eyebrow={`SDK PLUGINS / ${plugin.platform.toUpperCase()}`} title={plugin.name} description={plugin.summary}><div className="sdk-hero__meta"><span className="sdk-status">Planned</span></div><div className="sdk-price-highlight"><p className="sdk-price-highlight__label">ANNUAL LICENSE · DAILY EQUIVALENT</p><p className="sdk-price-highlight__amount"><span>About USD</span> {dailyPriceLabel(plugin)} <span>per day</span></p><p className="sdk-price-highlight__terms">{priceLabel(plugin)} per production installation, billed annually. Daily equivalent is the annual price divided by 365.</p></div><a className="sdk-hero__back" href={shop}>← All plugins</a></Hero>
    <section className="sdk-section"><div className="container sdk-detail"><div><p className="eyebrow">THE OPPORTUNITY</p><h2>Designed for {plugin.audience.toLowerCase()}</h2><p>{plugin.example}</p><h3>Proposed workflows</h3><ul>{plugin.features.map(feature => <li key={feature}>{feature}</li>)}</ul><p>These capabilities are planned; availability and implementation details have not been confirmed.</p><h3>Prerequisites and compatibility</h3><p>The plugin is intended to extend the ODPS Data Product SDK. {plugin.prerequisites}</p></div><aside className="sdk-detail__aside"><p className="eyebrow">LICENSE & SUPPORT</p><h3>{priceLabel(plugin)}</h3><p className="sdk-detail__daily">About <strong>USD {dailyPriceLabel(plugin)}</strong> per day</p><p>Annual price per production installation, divided by 365 days. Billed annually. A 20% discount applies to the combined license price for two or more plugins.</p><p>Development and testing installations supporting the licensed production installation are included.</p><p>A 30-day commercial pilot is USD 500, with an optional kickoff, two hours of engineer support and standard email support. The fee is credited against the annual license if you proceed.</p><a className="button" href={contact}>Discuss a commercial pilot ↗</a><p><a href={contact}>Ask about enterprise needs ↗</a></p></aside></div></section>
    <section className="sdk-section sdk-section--tint"><div className="container"><div className="sdk-section-head"><h2>Related plugins</h2><a className="sdk-link" href={shop}>View all plugins →</a></div><div className="sdk-grid">{related.map(item => <PluginCard key={item.slug} plugin={item} />)}</div></div></section><Contact /></Shell>
}
export function SdkPluginsPage({ pathname }: { pathname: string }) {
  const path = pathname.replace(/\/+$/, '')
  if (path === '/sdk-plugins') return <Overview />
  if (path === '/sdk-plugins/shop') return <Shop />
  const plugin = plugins.find(item => path === `/sdk-plugins/${item.slug}`)
  return plugin ? <Detail plugin={plugin} /> : <Shell><Hero eyebrow="SDK PLUGINS" title="Plugin not found" description="Explore the planned plugin collection."><a className="button" href={shop}>View all plugins →</a></Hero></Shell>
}
