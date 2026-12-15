import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import {
  chartColours, contrastPairs, corePalette, fileGroups, formatSize, illustrations, lightHexes, logoDonts, logoSizes,
  logoVersions, logoWays, presentationScale, rampSteps, ramps, sections, statusColours, totalKb, typeScale, type FileEntry,
} from '../content/brandGuidelines'
import { brandIcons, type BrandIconName } from '../content/brandIcons'
import { Footer } from './Footer'
import { Header } from './Header'

// The page is served at /brand/, next to the brand kit files, so kit paths are relative to it.
const KIT = './'

// Page-only stylesheets. The prerender script writes these into <head>; this adds them when the page
// is rendered without prerendering (vite dev). Kept out of the main CSS bundle on purpose.
const pageStyles = [
  'https://fonts.googleapis.com/css2?family=Sansation:ital,wght@0,300;0,400;0,700;1,300;1,400;1,700&family=Courier+Prime:ital,wght@0,400;0,700;1,400&display=swap',
  'colours/maysano-colours.css',
  'brand-page.css',
]

function usePageStyles() {
  useEffect(() => {
    const base = window.location.href.replace(/[?#].*$/, '').replace(/\/?$/, '/')
    for (const href of pageStyles) {
      const url = new URL(href, base).href
      const present = [...document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')].some((link) => link.href === url)
      if (present) continue
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = url
      document.head.appendChild(link)
    }
  }, [])
}

// ---------- Small building blocks ----------

function Icon({ name }: { name: BrandIconName }) {
  return <svg className="bp-icon" aria-hidden="true" focusable="false"><use href={`#bp-i-${name}`} /></svg>
}

function IconSprite() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      {Object.entries(brandIcons).map(([name, [viewBox, path]]) => (
        <symbol id={`bp-i-${name}`} viewBox={viewBox} key={name}><path d={path} /></symbol>
      ))}
    </svg>
  )
}

const AnnounceContext = createContext<(message: string) => void>(() => {})

async function copyText(text: string) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text)
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()
  const ok = document.execCommand('copy')
  document.body.removeChild(area)
  if (!ok) throw new Error('copy failed')
}

function useCopy(value: string) {
  const announce = useContext(AnnounceContext)
  const [copied, setCopied] = useState(false)
  const timer = useRef<number>()
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const copy = () => {
    copyText(value).then(() => {
      setCopied(true)
      announce(`Copied ${value}`)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 2000)
    }, () => announce(`Couldn’t copy. The value is ${value}`))
  }
  return { copied, copy }
}

function CopyButton({ hex, label }: { hex: string; label?: string }) {
  const { copied, copy } = useCopy(hex)
  return (
    <button type="button" className={`bp-copy${copied ? ' is-copied' : ''}`} aria-label={`Copy ${hex}${label ? `, ${label}` : ''}`} onClick={copy}>
      <span>{copied ? 'Copied' : hex}</span>
      <Icon name="copy" />
    </button>
  )
}

function RampStep({ hex, name, step, prefix }: { hex: string; name: string; step: string; prefix: string }) {
  const { copied, copy } = useCopy(hex)
  const light = step === '25' || step === '50' || step === '100'
  return (
    <button type="button" className={`bp-step${copied ? ' is-copied' : ''}`} aria-label={`Copy ${hex}, ${name} ${step}`} onClick={copy}>
      <span className={`bp-step__chip${light ? ' is-light' : ''}`} style={{ background: `var(--mys-${prefix}-${step})` }} />
      <span className="bp-step__hex">{copied ? 'Copied' : hex}</span>
    </button>
  )
}

function Chip({ v, hex }: { v: string; hex: string }) {
  return <span className={`bp-chip${lightHexes.has(hex) ? ' is-light' : ''}`} style={{ background: `var(--mys-${v})` }} />
}

function ChipCopy({ v, hex, label }: { v: string; hex: string; label: string }) {
  return <span className="bp-chip-cell"><Chip v={v} hex={hex} /><CopyButton hex={hex} label={label} /></span>
}

type Cell = ReactNode
function Table({ label, head, rows, className = '' }: { label: string; head: string[]; rows: Cell[][]; className?: string }) {
  return (
    <div className="bp-table-wrap" role="region" aria-label={label} tabIndex={0}>
      <table className={className}>
        <caption className="bp-sr">{label}</caption>
        <thead><tr>{head.map((cell) => <th scope="col" key={cell}>{cell}</th>)}</tr></thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              <th scope="row">{row[0]}</th>
              {row.slice(1).map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function DownloadLink({ path, format, kb, what }: { path: string; format: string; kb?: number; what: string }) {
  return (
    <a href={`${KIT}${path}`} download>
      <Icon name="download" />{format}<span className="bp-sr"> of {what}</span>{kb !== undefined && ` (${formatSize(kb)})`}
    </a>
  )
}

function FileList({ label, files }: { label: string; files: FileEntry[] }) {
  return (
    <details className="bp-filelist">
      <summary>Show all {files.length} {label} files</summary>
      <ul>
        {files.map((file) => (
          <li key={file.path}><a href={`${KIT}${file.path}`} download>{file.path.split('/').pop()}</a> <span className="bp-muted">({formatSize(file.kb)})</span></li>
        ))}
      </ul>
    </details>
  )
}

function Illustration({ slug, w, h, alt, eager = false }: { slug: string; w: number; h: number; alt: string; eager?: boolean }) {
  return (
    <picture>
      <source media="(prefers-color-scheme: dark)" srcSet={`${KIT}illustrations/dark/svg/maysano-${slug}-dark.svg`} />
      <img src={`${KIT}illustrations/light/svg/maysano-${slug}.svg`} width={w} height={h} alt={alt} loading={eager ? undefined : 'lazy'} />
    </picture>
  )
}

// ---------- Sections ----------

function Hero() {
  const hero = illustrations[0]
  return (
    <section className="bp-hero" aria-labelledby="top">
      <h1 id="top">Maysano brand guidelines</h1>
      <p className="bp-lead">These guidelines show how to present Maysano consistently: our logo, colours, type, icons, illustrations and imagery, and how we write. Use them for anything that carries the Maysano name, from slides and documents to web pages and social posts.</p>
      <p className="bp-prose">Everything you need is in the <a href="#downloads">brand kit</a>. If something isn’t covered here, <a href="#contact">get in touch</a>.</p>
      <div className="bp-hero__actions">
        <a className="bp-btn bp-btn--primary" href={`${KIT}Maysano-brand-kit.zip`} download><Icon name="download" />Download the brand kit<span className="bp-sr"> (ZIP, 8 MB)</span></a>
        <a className="bp-btn bp-btn--secondary" href="#contact">Contact</a>
      </div>
      <p className="bp-muted bp-small bp-hero__note" aria-hidden="true">ZIP, 8 MB</p>
      <figure className="bp-figure bp-hero__art"><Illustration slug={hero.slug} w={hero.w} h={hero.h} alt={hero.alt} eager /></figure>
    </section>
  )
}

function About() {
  return (
    <section className="bp-section" id="about-maysano" aria-labelledby="about-maysano-h">
      <h2 id="about-maysano-h">About Maysano</h2>
      <p className="bp-prose bp-lead">Maysano is the operating layer for data products, governance and AI. Our operating model and software platform connect business outcomes directly to data engineering and reusable governance. Using standard, machine-readable specifications such as ODPS 4.1, Maysano turns business intent into executable workflows and clear data product contracts.</p>

      <h3 id="who-its-for">Who it’s for</h3>
      <p className="bp-prose">Maysano is built for the three roles that make data products work:</p>
      <div className="bp-grid bp-grid--3">
        <div className="bp-card bp-card--accent"><h4>Outcome Owners</h4><p className="bp-muted bp-small">Strategy</p><p>Senior leaders, such as Chief Data Officers and business unit heads, who set strategic intent and business objectives and track outcome KPIs.</p></div>
        <div className="bp-card bp-card--accent"><h4>Data Product Managers and Owners</h4><p className="bp-muted bp-small">Operations</p><p>Product leads and senior data engineers who turn strategic goals into measurable data products and manage them through their lifecycle.</p></div>
        <div className="bp-card bp-card--accent"><h4>System Stewards</h4><p className="bp-muted bp-small">Governance</p><p>Enterprise architects and data governance leads who maintain libraries of reusable SLA and data quality profiles that keep the whole system sound.</p></div>
      </div>

      <h3 id="why-it-matters">Why it matters</h3>
      <p className="bp-prose">Data work still runs on passive wikis, informal memory and endless alignment meetings. The result is orphaned datasets and growing governance debt. Maysano replaces manual coordination with system-enforced structure and clear accountability, so every data product delivers measurable value, and AI agents get the structured context they need to work safely.</p>
      <div className="bp-grid bp-grid--2">
        <div className="bp-callout"><p><strong>Our promise</strong></p><p>Connect strategy to structured data products.</p></div>
        <div className="bp-band"><p><strong>Our rallying line</strong></p><p>Move the Needle with Data Product.</p></div>
      </div>

      <h3 id="what-we-stand-for">What we stand for</h3>
      <ul className="bp-values bp-grid bp-grid--2">
        <li className="bp-card"><h4>Traceability</h4><p>Every data product links to a declared business objective and outcome KPI, giving a clear line of sight from strategy deck to running code.</p></li>
        <li className="bp-card"><h4>Reusability</h4><p>Governance rules, SLA templates and data quality profiles are standard, reusable building blocks, not rebuilt for every new pipeline.</p></li>
        <li className="bp-card"><h4>Accountability</h4><p>Explicit, system-enforced handoffs draw clear lines between strategic intent, product management and system architecture, so ownership is never ambiguous.</p></li>
        <li className="bp-card"><h4>AI-readiness</h4><p>Context is built as machine-readable guardrails, so AI agents can discover, evaluate and query trusted data alongside human teams.</p></li>
      </ul>

      <h3 id="writing-our-name">Writing our name</h3>
      <p className="bp-prose">Write <strong>Maysano</strong> with a capital M in running text. The all-caps <strong>MAYSANO</strong> appears only in the logo’s wordmark. Never abbreviate it or split it.</p>
    </section>
  )
}

function ClearSpace() {
  return (
    <div className="bp-clearspace">
      <div className="bp-clearspace__stage">
        {/* The 383 × 422 file has the ⅛ margin built in: 307 px of artwork plus 38 px on each side. */}
        <svg viewBox="-4 -4 391 430" role="img" aria-labelledby="bp-cs-title">
          <title id="bp-cs-title">Clear-space diagram: the full colour logo inside a dashed box that sits one-eighth of the logo’s width away on every side</title>
          <image href={`${KIT}logos/svg/Maysano-logo-color.svg`} x="0" y="0" width="383" height="422" />
          <rect x="38" y="38" width="307" height="346" fill="none" stroke="var(--mys-neutral-500)" strokeWidth="1" />
          <rect x="1" y="1" width="381" height="420" fill="none" stroke="var(--mys-primary-700)" strokeWidth="2" strokeDasharray="8 6" />
          <g stroke="var(--mys-primary-700)" strokeWidth="1.5" fill="var(--mys-primary-700)" fontSize="18" fontWeight="700">
            <line x1="2" y1="211" x2="38" y2="211" /><line x1="345" y1="211" x2="381" y2="211" />
            <line x1="191" y1="2" x2="191" y2="38" /><line x1="191" y1="384" x2="191" y2="420" />
            <text x="20" y="200" textAnchor="middle" stroke="none">⅛</text>
            <text x="363" y="200" textAnchor="middle" stroke="none">⅛</text>
            <text x="206" y="27" stroke="none">⅛</text>
            <text x="206" y="409" stroke="none">⅛</text>
          </g>
        </svg>
        <p className="bp-cs-label"><span className="bp-cs-key" aria-hidden="true" />⅛ of the logo width</p>
      </div>
      <div className="bp-prose">
        <p><strong>Clear space:</strong> keep an empty margin of at least <strong>one-eighth of the logo’s width</strong> on every side. For a logo 320 px wide, that’s 40 px. Nothing goes inside it: no text, page edges or other logos. The downloadable files already include this margin, so place them as they are and don’t crop them.</p>
      </div>
    </div>
  )
}

function Logo() {
  return (
    <section className="bp-section" id="logo" aria-labelledby="logo-h">
      <h2 id="logo-h">Logo</h2>
      <p className="bp-prose">The Maysano logo has two parts: the <strong>symbol</strong>, three shapes joined by a centre dot, and the <strong>MAYSANO wordmark</strong>. Use them together as the full logo wherever you can.</p>

      <h3 id="logo-versions">Versions</h3>
      <Table label="Logo versions" head={['Version', 'Use it for']} rows={[
        [<>Full logo <span className="bp-muted">(symbol above wordmark)</span></>, 'The default: covers, headers, title slides, documents'],
        ['Symbol', 'Small spaces: footers, app icons, favicons, social avatars'],
        ['Wordmark', 'Wide, short spaces where the symbol won’t fit'],
      ]} />
      <p className="bp-prose">Each comes in three colourways:</p>
      <ul className="bp-prose">
        <li><strong>Colour</strong> — on white and light backgrounds.</li>
        <li><strong>White</strong> — on dark, colour or photo backgrounds.</li>
        <li><strong>Black</strong> — for one-colour print, and on the sage brand colour, where the colour logo’s top shape would disappear.</li>
      </ul>
      <div className="bp-grid bp-grid--3">
        {logoWays.flatMap((way) => logoVersions.map((version) => {
          const key = `${way.key}${version.suffix}`
          const [svg, png, png4] = logoSizes[key]
          const file = `Maysano-logo-${key}`
          const what = `${version.name.toLowerCase()}, ${way.name.toLowerCase()},`
          return (
            <div className="bp-logo-tile" key={key}>
              <div className={`bp-logo-tile__stage ${way.stage}`}><img className={version.cls} src={`${KIT}logos/svg/${file}.svg`} alt="Maysano" loading="lazy" /></div>
              <div className="bp-logo-tile__body">
                <p><strong>{version.name} · {way.name.toLowerCase()}</strong></p>
                <p className="bp-muted bp-small">{way.note}</p>
                <p className="bp-files">
                  <DownloadLink path={`logos/svg/${file}.svg`} format="SVG" kb={svg} what={what} />
                  <DownloadLink path={`logos/png/${file}.png`} format="PNG" kb={png} what={what} />
                  <DownloadLink path={`logos/png/${file}@4x.png`} format="PNG 4×" kb={png4} what={what} />
                </p>
              </div>
            </div>
          )
        }))}
      </div>

      <h3 id="clear-space-and-minimum-size">Clear space and minimum size</h3>
      <ClearSpace />
      <p className="bp-prose"><strong>Minimum size:</strong></p>
      <Table label="Logo minimum sizes" head={['Version', 'On screen', 'In print']} rows={[
        ['Full logo', '120 px wide', '25 mm wide'], ['Wordmark', '100 px wide', '20 mm wide'], ['Symbol', '24 px wide', '8 mm wide'],
      ]} />
      <p className="bp-prose">Below these sizes on white, or wherever the colour logo reads weakly, use the black version. For anything smaller than 24 px, such as a browser tab, use the favicon: it’s cropped tighter to stay legible.</p>

      <h3 id="logo-donts">Logo don’ts</h3>
      <div className="bp-grid bp-grid--3">
        {logoDonts.map((dont) => (
          <figure className="bp-dont" key={dont.what}>
            <div className={`bp-dont__stage ${dont.stage}`}>
              <span className="bp-dont__label"><Icon name="xmark" />Don’t</span>
              <img className={dont.cls} src={`${KIT}logos/svg/Maysano-logo-color.svg`} alt={`Maysano logo ${dont.what}, shown as an example of incorrect use`} loading="lazy" />
            </div>
            <figcaption>{dont.text}</figcaption>
          </figure>
        ))}
      </div>
      <ul className="bp-prose">
        <li>Don’t recolour any part of the logo or swap its colours.</li>
        <li>Don’t stretch, squash, rotate or skew it.</li>
        <li>Don’t add outlines, shadows, glows or other effects.</li>
        <li>Don’t put the colour logo on the sage brand colour or on busy photos.</li>
        <li>Don’t rebuild or retype the wordmark; always use the supplied files.</li>
      </ul>

      <h3 id="logo-colours">Logo colours</h3>
      <Table label="Logo colours" head={['Part', 'Colour', 'Hex']} rows={[
        ['Top shape, wordmark, centre dot', 'Sage', <ChipCopy v="primary-400" hex="#A5AA93" label="logo sage" />],
        ['Left shape', 'Brown', <ChipCopy v="chart-1-500" hex="#A57F60" label="logo brown" />],
        ['Right shape', 'Pink', <ChipCopy v="danger-300" hex="#DFA3B3" label="logo pink" />],
        ['One-colour versions', 'White / Black', <span className="bp-chip-cell"><Chip v="white" hex="#FFFFFF" /><CopyButton hex="#FFFFFF" label="logo white" /><Chip v="neutral-950" hex="#101214" /><CopyButton hex="#101214" label="logo black" /></span>],
      ]} />

      <h3 id="favicon">Favicon</h3>
      <p className="bp-prose">A tightly cropped symbol, made to stay legible at 16 px, comes in colour, white and black, plus an Apple touch icon. See <a href="#downloads">Downloads</a>.</p>
    </section>
  )
}

function Colour() {
  return (
    <section className="bp-section" id="colour" aria-labelledby="colour-h">
      <h2 id="colour-h">Colour</h2>
      <p className="bp-prose">Our palette is calm and natural: a muted <strong>sage</strong> as the brand colour, a warm <strong>brown</strong>, and cool <strong>greys</strong> that do most of the work. Supporting colours carry meaning (status) or data (charts), never decoration.</p>

      <h3 id="core-palette">Core palette</h3>
      <p className="bp-prose bp-muted">Select a hex value to copy it.</p>
      <div className="bp-grid bp-grid--4">
        {corePalette.map((colour) => (
          <div className="bp-swatch" key={colour.name}>
            <div className={`bp-swatch__chip${lightHexes.has(colour.hex) ? ' is-light' : ''}`} style={{ background: `var(--mys-${colour.v})` }} />
            <div className="bp-swatch__body">
              <p className="bp-swatch__name">{colour.name}{colour.step && <> <span className="bp-muted">({colour.step})</span></>}</p>
              <p className="bp-swatch__role">{colour.role}</p>
              <div className="bp-swatch__values">
                <CopyButton hex={colour.hex} label={colour.name} />
                <span className="bp-muted bp-small">RGB {[1, 3, 5].map((i) => parseInt(colour.hex.slice(i, i + 2), 16)).join(', ')}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h3 id="proportions">Proportions</h3>
      <p className="bp-prose">Roughly <strong>60%</strong> light backgrounds (mist and white), <strong>30%</strong> warm sand, text and lines, and <strong>10%</strong> sage. Sage works best in small, confident doses.</p>
      <div className="bp-proportion" aria-hidden="true">
        <span style={{ flex: 60, background: 'var(--mys-neutral-50)' }} />
        <span style={{ flex: 30, background: 'var(--mys-chart-1-100)' }} />
        <span style={{ flex: 10, background: 'var(--mys-primary-500)' }} />
      </div>
      <ul className="bp-legend">
        <li><span className="bp-chip is-light" style={{ background: 'var(--mys-neutral-50)' }} />60% light backgrounds</li>
        <li><span className="bp-chip is-light" style={{ background: 'var(--mys-chart-1-100)' }} />30% warm sand, text and lines</li>
        <li><span className="bp-chip" style={{ background: 'var(--mys-primary-500)' }} />10% sage</li>
      </ul>

      <h3 id="full-ramps">Full ramps</h3>
      <p className="bp-prose">Every colour has a 12-step ramp from 25 (lightest) to 950 (darkest). The steps are calculated, not hand-picked: lighter steps mix the 500 with white, darker steps mix it with black.</p>
      <div className="bp-table-wrap" role="region" aria-label="Full colour ramps, scrolls sideways" tabIndex={0}>
        <table className="bp-ramp">
          <caption className="bp-sr">Full ramps, 25 (lightest) to 950 (darkest). Each step copies its hex value.</caption>
          <thead><tr><th scope="col">Ramp</th>{rampSteps.map((step) => <th scope="col" key={step}>{step}</th>)}</tr></thead>
          <tbody>
            {ramps.map((ramp) => (
              <tr key={ramp.name}>
                <th scope="row">{ramp.name}{ramp.alias && <><br /><span className="bp-muted bp-small">{ramp.alias}</span></>}</th>
                {ramp.hexes.map((hex, index) => <td key={hex}><RampStep hex={hex} name={ramp.name} step={rampSteps[index]} prefix={ramp.prefix} /></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="bp-muted bp-small bp-ramp-note">Hover over or tab to a step to see its hex value; select it to copy.</p>

      <h3 id="colour-and-accessibility">Colour and accessibility</h3>
      <p className="bp-prose">We aim for WCAG 2.2 AA. Pairings that pass:</p>
      <div className="bp-grid bp-grid--3">
        {contrastPairs.map((pair) => (
          <div className="bp-pair" key={pair.fg}>
            <div className={`bp-pair__sample${lightHexes.has(pair.bgHex) ? ' is-light' : ''}`} style={{ background: `var(--mys-${pair.bgVar})`, color: `var(--mys-${pair.fgVar})` }} aria-hidden="true">
              <span>Aa</span><span className="bp-pair__ratio">{pair.ratio}</span>
            </div>
            <div className="bp-pair__body">
              <p><strong>{pair.fg} {pair.fgHex}</strong> on <strong>{pair.bg} {pair.bgHex}</strong></p>
              <p className="bp-muted">Contrast {pair.ratio} · {pair.use}</p>
            </div>
          </div>
        ))}
      </div>
      <ul className="bp-prose">
        <li><strong>Sage 500 is not a text colour on light backgrounds</strong> (3.1 : 1). Use it for fills, shapes, borders and large display type only.</li>
        <li><strong>White text on sage</strong> is allowed only at 24 px and larger.</li>
        <li>Never rely on colour alone to carry meaning; pair it with a word or icon.</li>
      </ul>

      <h3 id="status-colours">Status colours</h3>
      <p className="bp-prose">Used only to signal meaning in interfaces and data, always with a label or icon.</p>
      <Table label="Status colours" head={['Meaning', 'Colour', 'Hex (500)']} rows={statusColours.map((status) => [
        status.meaning, status.colour, <ChipCopy v={status.v} hex={status.hex} label={status.meaning.toLowerCase()} />,
      ])} />

      <h3 id="chart-colours">Chart colours</h3>
      <p className="bp-prose">Reserved for data. Use them in this order:</p>
      <Table label="Chart colours" head={['Series', 'Colour', 'Light backgrounds', 'Dark backgrounds']} rows={chartColours.map((chart) => [
        chart.series, chart.colour,
        <ChipCopy v={chart.light[0]} hex={chart.light[1]} label={`chart ${chart.series} on light`} />,
        <ChipCopy v={chart.dark[0]} hex={chart.dark[1]} label={`chart ${chart.series} on dark`} />,
      ])} />
      <ul className="bp-prose">
        <li><strong>Three series at most.</strong> For more categories, group the smallest into “Other” in grey (#83939D on light backgrounds, #A4B8C4 on dark), or split the data into separate charts. Never use a darker or lighter version of a chart colour as an extra series.</li>
        <li>Pie charts: three slices at most.</li>
        <li>Purple and blue look alike to people with red-green colour blindness. In stacked bars, order segments purple, brown, blue so purple and blue never touch. Label pie slices and lines directly.</li>
        <li>Always show value labels, and state the takeaway in the chart title.</li>
      </ul>

      <h3 id="dark-backgrounds">Dark backgrounds</h3>
      <div className="bp-grid bp-grid--2 bp-grid--center">
        <p className="bp-prose">On dark layouts, use <strong>Ink #212527</strong> as the page, <strong>neutral 800 #424A4E</strong> for cards, <strong>Mist #F6F8F9</strong> for body text and <strong>sage 400 #A5AA93</strong> for headings (6.5 : 1). Keep the sage fill (#8E9578) for brand moments like closing slides.</p>
        <div className="bp-dark-sample" role="img" aria-label="Example of a dark layout: an ink page with a neutral 800 card, a sage 400 heading and mist body text">
          <div className="bp-dark-sample__card"><p>Sage 400 heading</p><p>Mist body text on a neutral 800 card, on an ink page.</p></div>
        </div>
      </div>
    </section>
  )
}

function Typography() {
  return (
    <section className="bp-section" id="typography" aria-labelledby="typography-h">
      <h2 id="typography-h">Typography</h2>
      <div className="bp-grid bp-grid--2">
        <div className="bp-card">
          <p className="bp-face__sample">Sansation</p>
          <p><strong>Use:</strong> headings and body</p>
          <p><strong>Weights:</strong> Light 300, Regular 400, Bold 700, each with italics</p>
          <p className="bp-face__weights" aria-hidden="true">
            <span style={{ fontWeight: 400 }}>Regular</span><span style={{ fontWeight: 700 }}>Bold</span>
            <span style={{ fontStyle: 'italic' }}>Italic</span><span style={{ fontWeight: 700, fontStyle: 'italic' }}>Bold italic</span>
          </p>
          <p className="bp-muted">Source: Google Fonts (SIL Open Font License)</p>
        </div>
        <div className="bp-card">
          <p className="bp-face__sample is-mono">Courier Prime</p>
          <p><strong>Use:</strong> code and technical values</p>
          <p><strong>Weights:</strong> Regular, Bold</p>
          <p className="bp-face__weights bp-mono" aria-hidden="true"><span>#8E9578</span><span style={{ fontWeight: 700 }}>--mys-brand-fill</span></p>
          <p className="bp-muted">Source: Google Fonts (SIL Open Font License)</p>
        </div>
      </div>
      <p className="bp-prose">Use <strong>Light 300</strong> only for large display text (40 px and up); it’s too thin for body text.</p>

      <h3 id="web-and-documents">Web and documents</h3>
      <Table label="Web and documents type scale" className="bp-spec" head={['Style', 'Sample', 'Size / line height', 'Weight']} rows={typeScale.map(([name, size, line, weight]) => [
        name,
        <span style={{ fontSize: size, lineHeight: `${line}px`, fontWeight: weight }}>{name}</span>,
        `${size} / ${line} px`,
        weight === 700 ? 'Bold' : 'Regular',
      ])} />

      <h3 id="presentations-type">Presentations (1920 × 1080)</h3>
      <Table label="Presentation type sizes" head={['Role', 'Size', 'Weight']} rows={presentationScale.map((row) => [...row])} />
      <p className="bp-prose">Never go below 24 px on a slide, and use no more than three sizes per slide.</p>

      <h3 id="type-rules">Type rules</h3>
      <ul className="bp-prose">
        <li><strong>Sentence case</strong> for headlines and buttons.</li>
        <li>Headlines of eight words or fewer, one idea each.</li>
        <li>Left-align text; avoid justified text.</li>
      </ul>
    </section>
  )
}

function IconItem({ name, label }: { name: BrandIconName; label: string }) {
  return <li><Icon name={name} /><span>{label}</span></li>
}

function Iconography() {
  return (
    <section className="bp-section" id="iconography" aria-labelledby="iconography-h">
      <h2 id="iconography-h">Iconography</h2>
      <p className="bp-prose"><strong>Font Awesome Free is our icon set</strong>, in two styles from its free collection:</p>
      <div className="bp-grid bp-grid--2">
        <div className="bp-card">
          <h4>Classic Solid</h4>
          <p>For emphasis, small sizes and active states.</p>
          <ul className="bp-icon-row">
            <IconItem name="database" label="Database" /><IconItem name="chart-simple" label="Chart" />
            <IconItem name="shield-halved" label="Shield" /><IconItem name="user" label="User" />
          </ul>
        </div>
        <div className="bp-card">
          <h4>Classic Regular</h4>
          <p>For lighter, secondary moments.</p>
          <ul className="bp-icon-row">
            <IconItem name="r-lightbulb" label="Lightbulb" /><IconItem name="r-envelope" label="Envelope" />
            <IconItem name="r-file" label="File" /><IconItem name="r-circle-check" label="Circle check" />
          </ul>
        </div>
      </div>
      <p className="bp-prose">Browse them at <a href="https://fontawesome.com/search?ic=free-collection">fontawesome.com</a>.</p>
      <p className="bp-prose"><strong>When Font Awesome Free has no suitable icon,</strong> a custom icon may be drawn. It must match Font Awesome’s style: the same grid, stroke weight and corner shapes, and solid or regular to match its neighbours.</p>
      <ul className="bp-prose">
        <li>Use one style per layout; don’t mix in other icon sets.</li>
        <li>Always pair an icon with a text label.</li>
        <li>Colours: ink or deep sage on light backgrounds, black on sage, neutral 100–200 on dark backgrounds.</li>
        <li>Slide sizes: 48, 64 or 96 px.</li>
      </ul>
    </section>
  )
}

function Illustrations() {
  const [dataToProduct, decisions, laptop, governance] = illustrations
  const figure = (item: (typeof illustrations)[number]) => (
    <figure className="bp-figure" key={item.slug}>
      <Illustration slug={item.slug} w={item.w} h={item.h} alt={item.alt} />
      <figcaption><strong>{item.name}</strong> · {item.shows} <span className="bp-muted">· {item.w} × {item.h}</span></figcaption>
    </figure>
  )
  return (
    <section className="bp-section" id="illustrations" aria-labelledby="illustrations-h">
      <h2 id="illustrations-h">Illustrations</h2>
      <p className="bp-prose">Our illustrations are flat and calm: simple shapes, no outlines, soft warm backdrops and a quiet floor shadow. They show people working with data, not abstract decoration.</p>
      {figure(dataToProduct)}
      {figure(decisions)}
      <div className="bp-grid bp-grid--2">{figure(laptop)}{figure(governance)}</div>
      <p className="bp-prose">Each comes in a <strong>light</strong> version (for light backgrounds) and a <strong>dark</strong> version (for dark backgrounds).</p>
      <ul className="bp-prose">
        <li>Show illustrations whole. Don’t crop, frame or recolour them.</li>
        <li>Don’t use the chart colours in illustrations.</li>
        <li>New illustrations follow the same style and use only the brand palette.</li>
      </ul>
    </section>
  )
}

function Voice() {
  return (
    <section className="bp-section" id="voice-and-tone" aria-labelledby="voice-and-tone-h">
      <h2 id="voice-and-tone-h">Voice and tone</h2>
      <p className="bp-prose bp-lead">We sound <strong>calm, warm and precise</strong>: confident without hype, clear without jargon.</p>
      <Table label="What we are and aren’t" head={['We are', 'We aren’t']} rows={[
        ['Clear and specific', 'Vague or buzzword-heavy'], ['Warm and human', 'Cold or robotic'],
        ['Confident and grounded', 'Boastful or hyped'], ['Precise with numbers', 'Loose with claims'],
      ]} />
      <ul className="bp-prose">
        <li>Lead with the point. One idea per sentence, one message per section.</li>
        <li>Show numbers as figures (“3×”, “42%”) and always name the source.</li>
        <li>Never invent a number.</li>
        <li>Use sentence case and plain words; explain a technical term the first time.</li>
      </ul>
      <Table label="Writing examples" head={['Instead of', 'Write']} rows={[
        [<span className="bp-muted">“Unlock the transformative power of AI-driven data synergy.”</span>, '“Connect every data product to the business outcome it serves.”'],
        [<span className="bp-muted">“Our revolutionary platform eliminates all governance headaches.”</span>, '“Reusable SLA and data quality profiles mean you set governance rules once, not for every pipeline.”'],
        [<span className="bp-muted">“Leverage best-in-class data product capabilities to drive value.”</span>, '“Each data product has an owner, a contract and an outcome KPI, so you can see what it delivers.”'],
      ]} />
    </section>
  )
}

function Layout() {
  return (
    <section className="bp-section" id="layout-and-templates" aria-labelledby="layout-and-templates-h">
      <h2 id="layout-and-templates-h">Layout and templates</h2>
      <div className="bp-grid bp-grid--2">
        <div className="bp-card bp-card--accent">
          <h3 id="presentations">Presentations</h3>
          <p>Our deck templates come in <strong>light</strong> and <strong>dark</strong> versions, each with 12 layouts: cover, section divider, title and body, two columns, large image, text with image, image with text, big number, chart, chart types, icons and closing.</p>
          <ul>
            <li>Margins of 128 px; content area 1664 × 792 px.</li>
            <li>Cards are white with a thin sage bar on top; never put an accent bar on the left edge.</li>
            <li>Open on the cover, close on the sage closing slide with our rallying line.</li>
          </ul>
          <p className="bp-files">
            <DownloadLink path="templates/Maysano-deck-template-light.pptx" format="Light template (PPTX, 429 KB)" what="the presentation template" />
            <DownloadLink path="templates/Maysano-deck-template-dark.pptx" format="Dark template (PPTX, 590 KB)" what="the presentation template" />
            <DownloadLink path="templates/Maysano-deck-style-guide-v3.1.pdf" format="Style guide (PDF, 4.7 MB)" what="the presentation style" />
          </p>
        </div>
        <div className="bp-card bp-card--accent">
          <h3 id="one-pager">One-pager</h3>
          <p>An A4 one-pager in <strong>light</strong> and <strong>dark</strong> versions: a light sage header with the colour logo, three key facts each with a small illustration, two short text columns, a sage callout with our rallying line, and a footer with the copyright, website and contact email. Margins are 48 px (about 12 mm).</p>
          <p className="bp-files">
            <DownloadLink path="templates/Maysano-one-pager-light.pdf" format="Light (PDF, 520 KB)" what="the one-pager" />
            <DownloadLink path="templates/Maysano-one-pager-dark.pdf" format="Dark (PDF, 522 KB)" what="the one-pager" />
          </p>
        </div>
      </div>
    </section>
  )
}

function Downloads() {
  const { logo, favicon, illustration } = fileGroups
  const rows: Cell[][] = [
    ['Complete brand kit', 'Everything below in one file', <p className="bp-files"><DownloadLink path="Maysano-brand-kit.zip" format="ZIP" what="the complete brand kit" kb={8000} /></p>, '8 MB'],
    ['Logos', 'Full logo, symbol and wordmark in colour, white and black',
      <><p className="bp-muted">SVG ({formatSize(totalKb(logo, '.svg'))}) and PNG ({formatSize(totalKb(logo, '.png'))}), in the kit’s <code>logos</code> folder</p><FileList label="logo" files={logo} /></>,
      formatSize(totalKb(logo))],
    ['Favicons', 'Colour, white and black favicons, Apple touch icon',
      <><p className="bp-muted">SVG, PNG and ICO, in the kit’s <code>favicons</code> folder</p><FileList label="favicon" files={favicon} /></>,
      formatSize(totalKb(favicon))],
    ['Illustrations', 'Four illustrations, light and dark',
      <><p className="bp-muted">SVG ({formatSize(totalKb(illustration, '.svg'))}) and PNG ({formatSize(totalKb(illustration, '.png'))}), in the kit’s <code>illustrations</code> folder</p><FileList label="illustration" files={illustration} /></>,
      formatSize(totalKb(illustration))],
    ['Colour palette', 'All brand colours', <p className="bp-files">
      <DownloadLink path="colours/maysano-colours.ase" format="ASE (Adobe)" kb={6} what="the colour palette" />
      <DownloadLink path="colours/maysano-colours.css" format="CSS" kb={7} what="the colour palette" />
      <DownloadLink path="colours/maysano-colours.json" format="JSON" kb={5} what="the colour palette" />
    </p>, '18 KB'],
    ['Deck template (light)', '12-layout presentation template', <p className="bp-files"><DownloadLink path="templates/Maysano-deck-template-light.pptx" format="PPTX" kb={429} what="the light deck template" /></p>, '429 KB'],
    ['Deck template (dark)', '12-layout presentation template', <p className="bp-files"><DownloadLink path="templates/Maysano-deck-template-dark.pptx" format="PPTX" kb={590} what="the dark deck template" /></p>, '590 KB'],
    ['Deck style guide', 'Full visual guide to the presentation style', <p className="bp-files"><DownloadLink path="templates/Maysano-deck-style-guide-v3.1.pdf" format="PDF" kb={4700} what="the deck style guide" /></p>, '4.7 MB'],
    ['One-pager (light and dark)', 'A4 one-page overview template', <p className="bp-files">
      <DownloadLink path="templates/Maysano-one-pager-light.pdf" format="PDF, light" kb={520} what="the one-pager" />
      <DownloadLink path="templates/Maysano-one-pager-dark.pdf" format="PDF, dark" kb={522} what="the one-pager" />
    </p>, '1 MB'],
    ['Fonts', 'Sansation and Courier Prime', <p className="bp-files">
      <a href="https://fonts.google.com/specimen/Sansation">Sansation on Google Fonts</a>
      <a href="https://fonts.google.com/specimen/Courier+Prime">Courier Prime on Google Fonts</a>
    </p>, '—'],
  ]
  return (
    <section className="bp-section" id="downloads" aria-labelledby="downloads-h">
      <h2 id="downloads-h">Downloads</h2>
      <Table label="Brand kit downloads" className="bp-downloads" head={['Download', 'Contents', 'Format and files', 'Size']} rows={rows} />
    </section>
  )
}

function Licences() {
  return (
    <section className="bp-section" id="licences-and-credits" aria-labelledby="licences-and-credits-h">
      <h2 id="licences-and-credits-h">Licences and credits</h2>
      <ul className="bp-prose">
        <li><strong>Sansation</strong> and <strong>Courier Prime</strong> are licensed under the SIL Open Font License.</li>
        <li><strong>Font Awesome Free</strong> icons are licensed under CC BY 4.0 by Fonticons, Inc. (<a href="https://fontawesome.com/license/free">fontawesome.com/license/free</a>).</li>
      </ul>

      <h3 id="using-the-maysano-name-and-logo">Using the Maysano name and logo</h3>
      <p className="bp-prose">The Maysano name, logo, symbol and illustrations are trademarks and brand assets of Maysano. You may use them only as these guidelines describe.</p>
      <div className="bp-grid bp-grid--2">
        <div className="bp-card">
          <p><strong>You may:</strong></p>
          <ul>
            <li>Use the name “Maysano” in text to refer accurately to Maysano and its products.</li>
            <li>Use the unaltered logo to link to Maysano, or in press, editorial and educational material about Maysano.</li>
            <li>Use the logo in partner or customer materials when you have a written agreement with Maysano that allows it.</li>
          </ul>
        </div>
        <div className="bp-card">
          <p><strong>You may not:</strong></p>
          <ul>
            <li>Change, recolour or animate the logo, or combine it with other marks.</li>
            <li>Use the name or logo in a way that suggests Maysano sponsors, endorses or partners with you, unless it does so in writing.</li>
            <li>Use “Maysano”, or anything confusingly similar, in your own product, company or domain names.</li>
            <li>Use the brand assets in any misleading, defamatory or unlawful way.</li>
          </ul>
        </div>
      </div>
      <p className="bp-prose">Maysano may withdraw permission to use its brand assets at any time. For any use not covered here, <a href="#contact">contact us</a> first.</p>
    </section>
  )
}

function Contact() {
  return (
    <section className="bp-section" id="contact" aria-labelledby="contact-h">
      <h2 id="contact-h">Contact</h2>
      <div className="bp-card bp-card--accent bp-contact">
        <Icon name="envelope" />
        <div>
          <p>Questions, or need a format that isn’t here? Contact <strong>Nazia Hasan</strong>, Product Experience Manager, at <a href="mailto:nazia@datamaestroacademy.com">nazia@datamaestroacademy.com</a>.</p>
        </div>
      </div>
      <p className="bp-version bp-muted">Maysano brand guidelines, version 1.0, December 2026.</p>
    </section>
  )
}

// ---------- Page ----------

export function BrandGuidelinesPage() {
  usePageStyles()
  const [message, setMessage] = useState('')
  const [current, setCurrent] = useState<string | null>(null)
  const jumpRef = useRef<HTMLDetailsElement>(null)

  const announce = (text: string) => {
    setMessage('')
    window.setTimeout(() => setMessage(text), 50)
  }

  // Track the section in view: the last one whose top has passed just under the sticky site header.
  // At the bottom of the page the last section counts, even if it is too short to reach the top.
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const offset = 140
      let active: string | null = null
      for (const [id] of sections) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= offset) active = id
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) active = sections[sections.length - 1][0]
      setCurrent(active)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return (
    <AnnounceContext.Provider value={announce}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content" className="bp-page">
        <IconSprite />
        <div className="bp-wrap">
          <div className="bp-layout">
            <nav className="bp-toc bp-toc-desktop" aria-label="On this page">
              <p className="bp-toc-title">On this page</p>
              <ol>
                {sections.map(([id, title]) => (
                  <li key={id}><a href={`#${id}`} aria-current={current === id ? 'location' : undefined}>{title}</a></li>
                ))}
              </ol>
            </nav>
            <div className="bp-main">
              <details className="bp-jump bp-toc" ref={jumpRef}>
                <summary><Icon name="list" />Jump to section</summary>
                <nav aria-label="Jump to section" onClick={(event) => { if ((event.target as HTMLElement).closest('a')) jumpRef.current?.removeAttribute('open') }}>
                  <ol>{sections.map(([id, title]) => <li key={id}><a href={`#${id}`} aria-current={current === id ? 'location' : undefined}>{title}</a></li>)}</ol>
                </nav>
              </details>
              <Hero />
              <About />
              <Logo />
              <Colour />
              <Typography />
              <Iconography />
              <Illustrations />
              <Voice />
              <Layout />
              <Downloads />
              <Licences />
              <Contact />
            </div>
          </div>
        </div>
        <div className="bp-sr" aria-live="polite">{message}</div>
      </main>
      <Footer />
    </AnnounceContext.Provider>
  )
}
