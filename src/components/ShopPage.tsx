import { Header } from './Header'
import { Footer } from './Footer'
import { siteConfig } from '../config/site'


export function ShopPage() {
  return <>
    {import.meta.env.DEV && <link rel="stylesheet" href="/shop/entry.css" />}
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header />
    <main id="main-content" className="shop-page">
    <section className="shop-hero" data-page-hero><div className="shop-wrap shop-hero-grid"><div>
      <p className="shop-status">Marketplace opening soon</p>
      <h1>Bring your skills<br />and plugins to<br /><em>Maysano Shop.</em></h1>
      <p className="shop-lead">Build tools for data product teams? We’re opening a marketplace for independent developers and vendors to share open-source work and sell commercial skills and SDK plugins.</p>
      <a className="shop-button" href="#vendors">Prepare your listing <span aria-hidden="true">↓</span></a>
    </div><img className="shop-art" src="../shop/sdk-plugins-agent-skills.webp" alt="Navy SDK Plugins case beside a sage Agent Skills card file" width="1200" height="900" /></div></section>
    <section id="vendors" className="shop-section"><div className="shop-wrap">
      <h2>What will you publish?</h2>
      <p className="shop-intro">Bring a skill on its own, a plugin, or a set of skills that helps people use your plugin. When the shop opens, you’ll be able to create your publisher profile and submit your listing.</p>
      <div className="shop-choices">
        <article><h3>Open source</h3><p>Give users the repository, the license and a working example. Show them how to install what they need and check the result.</p></article>
        <article><h3>Commercial</h3><p>Describe what the license covers, who provides support and how customers install their purchase. A public skill can show the workflow while your plugin stays private.</p></article>
      </div>
      <div className="shop-vendor-links"><a className="shop-text-link" href="https://github.com/Maysano/Professional-skills-and-workflows/blob/main/templates/skill-template.md">Get the skill template <span aria-hidden="true">↗</span></a><a className="shop-text-link" href={siteConfig.bookingUrl}>Discuss publishing with Maysano <span aria-hidden="true">↗</span></a></div>
    </div></section>
      <section id="pilot" className="shop-pilot">
        <div className="shop-wrap shop-pilot-grid">
          <div>
            <p className="shop-label">Open-source pilot</p>
            <h2>DataComPy checks a CSV delivery</h2>
            <p>Both example files contain three orders. Reconciliation shows that order 003 is missing, order 004 is unexpected, and one amount changed. Try it with the Open Data Product Initiative’s three DataComPy skills.</p>
            <a className="shop-text-link" href="https://www.skills.sh/open-data-product-initiative/datacompy-integration">Try the skills on skills.sh <span aria-hidden="true">↗</span></a>
            <p><a className="shop-text-link" href="/sdk-plugins/shop/">Browse the SDK plugin collection →</a></p>
          </div>
          <figure className="shop-listing">
            <a href="../shop/datacompy-skills-directory.png" aria-label="View the full-size DataComPy listing screenshot">
              <img src="../shop/datacompy-skills-directory.png" width="818" height="557" loading="lazy" alt="DataComPy on skills.sh lists reconciliation, numeric tolerance and replay verification, and links back to Maysano Shop." />
            </a>
            <figcaption>The DataComPy listing on skills.sh</figcaption>
          </figure>
        </div>
      </section>
    </main>
    <Footer />
  </>
}
