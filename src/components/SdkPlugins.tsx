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
  return <article className="sdk-card"><div className="sdk-card__top"><span className="sdk-card__platform">{plugin.platform}</span></div><h3><a href={`${root}${plugin.slug}/`}>{plugin.name}</a></h3><p>{plugin.summary}</p><div className="sdk-card__bottom"><div><strong>{priceLabel(plugin)}</strong><span className="sdk-card__price-basis">per production installation</span></div><a href={`${root}${plugin.slug}/`}>Explore plugin <span aria-hidden="true">↗</span></a></div></article>
}
function Terms() {
  return <div className="sdk-terms"><article><span>01 / LICENSE</span><h3>Annual licenses</h3><p>Starting at USD 1,499 per plugin per production installation. Development and testing installations supporting the licensed production installation are included.</p></article><article><span>02 / BUNDLE</span><h3>20% off two or more</h3><p>When purchasing two or more plugins, the discount applies to their combined annual license price.</p></article><article><span>03 / COMMERCIAL PILOT</span><h3>30 days · USD 500</h3><p>Includes an optional joint kickoff, two hours of engineer support and standard email support. The pilot fee is credited against the annual license if you proceed.</p></article><article><span>04 / ENTERPRISE</span><h3>Built around your needs</h3><p>Discuss agreements for multiple installations, subsidiaries or custom support with Maysano.</p></article></div>
}
function BundleExample() {
  const databricks = plugins.find(plugin => plugin.slug === 'databricks')!
  const jira = plugins.find(plugin => plugin.slug === 'jira')!
  const total = databricks.annualPrice + jira.annualPrice
  const discounted = total * 0.8
  const usd = (value: number) => `USD ${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  return <div className="sdk-bundle-example"><div><p className="eyebrow">BUNDLE EXAMPLE</p><h3>Two plugins, one combined discount</h3><p>For one production installation, {databricks.name} and {jira.name} total {usd(total)} per year. The 20% discount applies to the combined license price.</p></div><div className="sdk-bundle-example__result"><span>Annual combined price</span><strong>{usd(discounted)}</strong><span>after the 20% discount</span></div></div>
}
function Shell({ children }: { children: React.ReactNode }) {
  return <><a className="skip-link" href="#main-content">Skip to content</a><Header /><main id="main-content" className="sdk-page">{children}</main><Footer /></>
}
function Hero({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children?: React.ReactNode }) {
  return <header className="sdk-hero" data-page-hero><div className="container"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="sdk-hero__intro">{description}</p>{children}</div></header>
}
function Contact() { return <section className="sdk-cta"><div className="container"><p className="eyebrow">START A CONVERSATION</p><h2>Talk through your workflow</h2><p>Discuss a commercial pilot, plugin plans or an enterprise agreement with Maysano.</p><a className="button" href={contact}>Discuss your needs ↗</a></div></section> }
function Overview() {
  return <Shell>
    <Hero eyebrow="ODPS DATA PRODUCT SDK PLUGINS" title="Bring data product decisions into the tools your teams use" description="Professional plugins for the open-source ODPS Data Product SDK connect product definitions with the platforms, catalogs and delivery workflows your teams use.">
      <div className="sdk-overview__actions"><a className="button" href="#featured-plugins">Explore plugins →</a><a href={contact}>Discuss your plugin needs ↗</a></div>
    </Hero>
    <section className="sdk-section sdk-overview__featured" id="featured-plugins"><div className="container"><div className="sdk-section-head"><div><p className="eyebrow">FIND YOUR PLATFORM</p><h2>Start with the tools you already use</h2><p>Explore workflows for your platform, catalog and delivery tools.</p></div><a className="sdk-link" href={shop}>View all plugins →</a></div><div className="sdk-grid">{plugins.slice(0, 3).map(plugin => <PluginCard key={plugin.slug} plugin={plugin} />)}</div><p className="sdk-overview__note">Annual pricing is per production installation.</p></div></section>
    <section className="sdk-section sdk-section--tint"><div className="container"><p className="eyebrow">ONE PRODUCT, CONNECTED WORK</p><h2>From a reviewed definition to delivery</h2><p className="sdk-overview__lead">Imagine a team preparing a data product for delivery. The SDK provides the foundation; plugins connect work across the tools involved.</p><div className="sdk-workflow"><article><span>01 / OPEN-SOURCE SDK</span><h3>Prepare the handover</h3><p>Work with a product definition and prepare a handover for the team to review.</p></article><article><span>02 / JIRA</span><h3>Coordinate delivery</h3><p>Use Jira Professional to turn a reviewed plan into related issues and tasks.</p></article><article><span>03 / PLATFORM</span><h3>Review platform changes</h3><p>Use Databricks Professional to review selected changes against the product definition.</p></article></div><p className="sdk-overview__note">This example illustrates how the SDK and plugins can support a team’s workflow.</p></div></section>
    <section className="sdk-section"><div className="container sdk-split"><div><p className="eyebrow">OPEN FOUNDATION / PROFESSIONAL EXTENSIONS</p><h2>Start with the SDK. Extend the workflow.</h2></div><div><p>The open-source ODPS Data Product SDK supports work with data product definitions and handovers. Maysano’s professional plugins are separate Python wheel packages for selected platform and delivery workflows.</p><p>Explore each plugin’s workflows, platform requirements, pricing and setup before discussing your needs.</p></div></div></section>
    <section className="sdk-section sdk-section--tint"><div className="container"><p className="eyebrow">COMMERCIAL TERMS</p><h2>Understand the cost and support</h2><p className="sdk-overview__lead">Annual prices start at USD 1,499 per production installation—about USD 4.11 per day, calculated over 365 days. Billed annually; the daily amount is an equivalent.</p><Terms /><BundleExample /></div></section>
    <section className="sdk-section"><div className="container sdk-split"><div><p className="eyebrow">GETTING STARTED</p><h2>A simple path to setup</h2></div><div><p>Allow roughly 5–10 minutes as a setup target. Timing depends on your environment, platform access and prerequisites.</p><p><a className="sdk-link" href={`${root}getting-started/`}>See the setup steps →</a></p><p>Maysano offers a commercial pilot and support. Check the plugin page for platform requirements.</p></div></div></section>
    <Contact />
  </Shell>
}
function Shop() { return <Shell><Hero eyebrow="SDK PLUGINS / COLLECTION" title="Explore the plugin collection" description="Professional extensions for platform, metadata, semantics and delivery workflows. Prices are annual per production installation."><a className="sdk-hero__back" href={root}>← SDK Plugins overview</a></Hero><section className="sdk-section"><div className="container"><div className="sdk-section-head"><h2>Plugins</h2><span>{plugins.length} plugins</span></div><div className="sdk-grid">{plugins.map(plugin => <PluginCard key={plugin.slug} plugin={plugin} />)}</div></div></section><section className="sdk-section sdk-section--tint"><div className="container"><p className="eyebrow">LICENSING & SUPPORT</p><h2>Commercial terms</h2><Terms /><BundleExample /></div></section><Contact /></Shell> }
function GettingStarted() {
  return <Shell><Hero eyebrow="SDK PLUGINS / GETTING STARTED" title="From purchase to ready to use" description="A straightforward path from purchase to setup, with a target of roughly 5–10 minutes."><a className="sdk-hero__back" href={shop}>← Explore plugins</a></Hero>
    <section className="sdk-section"><div className="container sdk-setup"><div className="sdk-setup__intro"><p className="eyebrow">FOUR STEPS</p><h2>A simple path to your first workflow</h2><p>Follow the steps below to get your plugin ready. The 5–10 minute setup time is a target, not a measured guarantee.</p><p>Setup time will depend on your environment, platform access and prerequisites.</p></div><ol className="sdk-setup__steps">
      <li><span className="sdk-setup__number">01</span><div><h3>Purchase and pay</h3><p>Choose the plugin and annual license for your production installation. Paddle is the payment provider.</p></div></li>
      <li><span className="sdk-setup__number">02</span><div><h3>Receive your license</h3><p>Receive your license and installation instructions after purchase.</p></div></li>
      <li><span className="sdk-setup__number">03</span><div><h3>Install and activate</h3><p>Using the same Python environment as the SDK, install the downloaded plugin wheel:</p><pre className="sdk-setup__code"><code>python3 -m pip install /path/to/plugin.whl</code></pre><p>Replace <code>/path/to/plugin.whl</code> with the full path and actual filename of your downloaded wheel. Follow the license instructions to activate the plugin.</p></div></li>
      <li><span className="sdk-setup__number">04</span><div><h3>Ready to use</h3><p>Verify that your plugin is active and connect it to your platform using the plugin instructions. Platform credentials and permissions depend on your environment.</p></div></li>
    </ol></div></section><section className="sdk-section sdk-section--tint"><div className="container sdk-split"><div><p className="eyebrow">BEFORE YOU START</p><h2>Have your environment ready</h2></div><div><p>You will need a Python environment and access to the platform you want to connect. Review the plugin’s supported versions, permissions and prerequisites before setup.</p><a className="sdk-link" href={shop}>Explore plugins →</a></div></div></section><Contact /></Shell>
}
function Detail({ plugin }: { plugin: Plugin }) {
  const related = plugins.filter(item => plugin.related.includes(item.slug))
  return <Shell><Hero eyebrow={`SDK PLUGINS / ${plugin.platform.toUpperCase()}`} title={plugin.name} description={plugin.summary}><div className="sdk-hero__meta"><span className="sdk-status">Coming soon</span></div><div className="sdk-price-highlight"><p className="sdk-price-highlight__label">ANNUAL LICENSE · DAILY EQUIVALENT</p><p className="sdk-price-highlight__amount"><span>About USD</span> {dailyPriceLabel(plugin)} <span>per day</span></p><p className="sdk-price-highlight__terms">{priceLabel(plugin)} per production installation, billed annually. Daily equivalent is the annual price divided by 365.</p></div><a className="sdk-hero__back" href={shop}>← All plugins</a></Hero>
    <section className="sdk-section"><div className="container sdk-detail"><div><p className="eyebrow">THE OPPORTUNITY</p><h2>Designed for {plugin.audience.toLowerCase()}</h2><p className="sdk-detail__example-label">IN PRACTICE</p><p>{plugin.example}</p><h3>Plugin workflows</h3><ul>{plugin.features.map(feature => <li key={feature}>{feature}</li>)}</ul><p>Coming soon. Discuss your intended workflow and the requirements for your environment with Maysano.</p><h3>Prerequisites and compatibility</h3><p>The plugin is intended to extend the ODPS Data Product SDK. {plugin.prerequisites}</p></div><aside className="sdk-detail__aside"><p className="eyebrow">LICENSE & SUPPORT</p><h3>{priceLabel(plugin)}</h3><p className="sdk-detail__daily">About <strong>USD {dailyPriceLabel(plugin)}</strong> per day</p><p>Annual price per production installation, divided by 365 days. Billed annually. A 20% discount applies to the combined license price for two or more plugins.</p><p>Development and testing installations supporting the licensed production installation are included.</p><p>A 30-day commercial pilot is USD 500, with an optional kickoff, two hours of engineer support and standard email support. The fee is credited against the annual license if you proceed.</p><a className="button" href={contact}>Discuss this plugin ↗</a><p>Ask about a commercial pilot, compatibility or licensing.</p><p><a href={`${root}getting-started/`}>See installation and activation →</a></p><p><a href={contact}>Ask about enterprise needs ↗</a></p></aside></div></section>
    <section className="sdk-section sdk-section--tint"><div className="container"><div className="sdk-section-head"><h2>Related plugins</h2><a className="sdk-link" href={shop}>View all plugins →</a></div><div className="sdk-grid">{related.map(item => <PluginCard key={item.slug} plugin={item} />)}</div></div></section><Contact /></Shell>
}
export function SdkPluginsPage({ pathname }: { pathname: string }) {
  const path = pathname.replace(/\/+$/, '')
  if (path === '/sdk-plugins') return <Overview />
  if (path === '/sdk-plugins/shop') return <Shop />
  if (path === '/sdk-plugins/getting-started') return <GettingStarted />
  const plugin = plugins.find(item => path === `/sdk-plugins/${item.slug}`)
  return plugin ? <Detail plugin={plugin} /> : <Shell><Hero eyebrow="SDK PLUGINS" title="Plugin not found" description="Explore the plugin collection."><a className="button" href={shop}>View all plugins →</a></Hero></Shell>
}
