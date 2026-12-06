import { useState } from 'react'
import {
  Activity, ArrowDownRight, ArrowUpRight, ArrowUpRightFromSquare,
  BarChart3, Check, ChevronDown, CircleDot, Cpu, Gauge, Globe2,
  LockKeyhole, Menu, Monitor, Network, Radio, ShieldCheck, Signal,
  Sparkles, X, Zap
} from 'lucide-react'

const features = [
  {
    icon: Network,
    number: '01',
    title: 'Network visibility',
    copy: 'Understand latency, reachability, and service response across the environments you are responsible for.',
  },
  {
    icon: Activity,
    number: '02',
    title: 'Live diagnostics',
    copy: 'Bring essential health signals into one clear workspace, without noisy dashboards or unnecessary complexity.',
  },
  {
    icon: Gauge,
    number: '03',
    title: 'Performance insight',
    copy: 'Track response trends and resource indicators to spot regressions before they become bigger problems.',
  },
]

const metrics = [
  { label: 'Service availability', value: '99.98%', change: '+0.12%', up: true },
  { label: 'Median response', value: '42 ms', change: '−8 ms', up: true },
  { label: 'Active monitors', value: '08', change: 'All healthy', up: true },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [faqOpen, setFaqOpen] = useState<number | null>(0)

  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <div className="topline"><span>HYDRA / SYSTEMS</span><span>BUILT FOR CLARITY <i /> V8.0</span></div>
      <header className="nav wrap">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Hydra home">
          <span className="brand-mark"><span /><span /><span /></span>
          <span>HYDRA<span className="brand-v">V8</span></span>
        </a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#platform" onClick={closeMenu}>Platform</a>
          <a href="#capabilities" onClick={closeMenu}>Capabilities</a>
          <a href="#trust" onClick={closeMenu}>Trust & safety</a>
          <a href="#download" onClick={closeMenu}>Get the app</a>
        </nav>
        <a className="nav-cta" href="#download">Explore V8 <ArrowUpRight size={15} /></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero wrap" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" /> NETWORK INTELLIGENCE / 2026</div>
          <h1>Know your<br /><em>network.</em><br />Own your signal.</h1>
          <p className="hero-lead">A focused workspace for authorized network diagnostics, service health, and performance visibility.</p>
          <div className="hero-actions">
            <a className="button button-light" href="#platform">Discover the platform <ArrowUpRight size={16} /></a>
            <a className="text-link" href="#capabilities">Explore capabilities <ArrowDownRight size={15} /></a>
          </div>
          <div className="hero-footnote"><LockKeyhole size={13} /> Designed for systems you own or have permission to test.</div>
        </div>

        <div className="hero-art" aria-label="Abstract Hydra V8 visual">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-orbit orbit-three" />
          <div className="art-core"><span>H</span><b>8</b></div>
          <div className="art-cross cross-a" /><div className="art-cross cross-b" />
          <div className="art-label label-top"><span>FIG. 08</span><span>HYDRA CORE</span></div>
          <div className="art-label label-bottom"><span>STABILITY / SIGNAL / CONTROL</span><span>01—08</span></div>
          <div className="art-coord">23° 48'  N<br />90° 24'  E</div>
        </div>
        <div className="hero-index"><span>01</span><span className="index-line" /><span>04</span></div>
      </section>

      <section className="ticker" aria-label="Platform principles">
        <div className="ticker-track">
          {['OBSERVE WITH INTENT', 'MEASURE WHAT MATTERS', 'STAY IN CONTROL', 'OBSERVE WITH INTENT', 'MEASURE WHAT MATTERS', 'STAY IN CONTROL'].map((item, i) => (
            <span key={i}>{item}<b>✳</b></span>
          ))}
        </div>
      </section>

      <section className="intro section wrap" id="platform">
        <div className="section-kicker"><span>01 / THE PLATFORM</span><span>LESS NOISE. MORE SIGNAL.</span></div>
        <div className="intro-grid">
          <h2>Clarity is a<br /><em>competitive</em><br />advantage.</h2>
          <div className="intro-body">
            <p className="large-copy">HYDRA brings essential network health information into one deliberate, readable interface.</p>
            <p>Move from scattered checks to a clearer picture of service behavior. Review availability, understand response patterns, and keep an eye on the resources that matter — all within environments you are authorized to manage.</p>
            <a className="under-link" href="#capabilities">See what’s inside <ArrowUpRight size={15} /></a>
          </div>
        </div>
      </section>

      <section className="dashboard-section" id="capabilities">
        <div className="wrap">
          <div className="section-kicker"><span>02 / COMMAND OVERVIEW</span><span>ILLUSTRATIVE INTERFACE</span></div>
          <div className="dashboard-head">
            <div><div className="eyebrow muted"><span className="live-dot" /> SYSTEM OVERVIEW</div><h2>Everything in<br /><em>perspective.</em></h2></div>
            <p>A sample of the calm, at-a-glance view designed to make operational signals easier to understand.</p>
          </div>
          <div className="dashboard">
            <div className="dash-top">
              <div className="dash-brand"><span className="mini-mark">H</span> HYDRA <b>V8</b><span className="dash-divider" /> OVERVIEW</div>
              <div className="dash-status"><span className="live-dot" /> DEMO ENVIRONMENT <span className="dash-time">12:48:06 UTC</span></div>
            </div>
            <div className="dash-content">
              <aside className="dash-side">
                <span className="side-active"><BarChart3 size={16} /> Overview</span>
                <span><Signal size={16} /> Monitors</span>
                <span><Globe2 size={16} /> Services</span>
                <span><Cpu size={16} /> Resources</span>
                <div className="side-bottom"><ShieldCheck size={15} /> AUTHORIZED SCOPE</div>
              </aside>
              <div className="dash-main">
                <div className="dash-title"><div><span>WORKSPACE / HOME</span><h3>Good afternoon.</h3></div><span className="range-pill">LAST 24 HOURS <ChevronDown size={13} /></span></div>
                <div className="metric-grid">
                  {metrics.map((m) => <div className="metric-card" key={m.label}><span>{m.label}</span><strong>{m.value}</strong><small className="positive">{m.up ? <ArrowUpRight size={12} /> : null}{m.change}</small></div>)}
                </div>
                <div className="chart-card">
                  <div className="chart-head"><div><span>PERFORMANCE / 24H</span><strong>Response trend</strong></div><div className="chart-legend"><i /> Latency <span>●</span> Availability</div></div>
                  <div className="chart">
                    <div className="chart-y"><span>120 ms</span><span>80 ms</span><span>40 ms</span><span>0 ms</span></div>
                    <svg viewBox="0 0 720 170" preserveAspectRatio="none" role="img" aria-label="Illustrative response trend chart">
                      <defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#d44c43" stopOpacity=".24"/><stop offset="100%" stopColor="#d44c43" stopOpacity="0"/></linearGradient></defs>
                      {[18,60,102,144].map(y => <line key={y} x1="0" y1={y} x2="720" y2={y} stroke="#343638" strokeDasharray="3 6" />)}
                      <path d="M0 90 C35 88 42 65 75 72 S125 95 160 77 S215 42 250 60 S300 92 335 74 S390 55 425 65 S470 104 505 83 S555 55 590 66 S650 48 720 43 L720 160 L0 160Z" fill="url(#area)" />
                      <path d="M0 90 C35 88 42 65 75 72 S125 95 160 77 S215 42 250 60 S300 92 335 74 S390 55 425 65 S470 104 505 83 S555 55 590 66 S650 48 720 43" fill="none" stroke="#e56b60" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/>
                      <path d="M0 125 C50 123 60 119 110 121 S180 117 220 119 S290 115 340 117 S410 113 455 116 S530 111 570 113 S650 108 720 110" fill="none" stroke="#d4d0c8" strokeWidth="1.5" strokeDasharray="4 5" vectorEffect="non-scaling-stroke"/>
                    </svg>
                    <div className="chart-x"><span>00:00</span><span>04:00</span><span>08:00</span><span>12:00</span><span>16:00</span><span>20:00</span><span>24:00</span></div>
                  </div>
                </div>
                <div className="dash-foot"><span><CircleDot size={12} /> All demo monitors reporting</span><span>Sample data · Not connected to a live system</span></div>
              </div>
            </div>
          </div>
          <p className="dashboard-caption">A product direction preview. All values and charts shown above are illustrative, not live measurements.</p>
        </div>
      </section>

      <section className="section wrap features-section">
        <div className="section-kicker"><span>03 / CORE CAPABILITIES</span><span>BUILT AROUND THE SIGNAL</span></div>
        <div className="feature-grid">
          {features.map((f) => {
            const Icon = f.icon
            return <article className="feature" key={f.number}><div className="feature-top"><span>{f.number}</span><Icon size={21} strokeWidth={1.4} /></div><h3>{f.title}</h3><p>{f.copy}</p><div className="feature-line" /></article>
          })}
        </div>
      </section>

      <section className="trust-section" id="trust">
        <div className="wrap trust-grid">
          <div><div className="section-kicker"><span>04 / TRUST BY DESIGN</span><span>CONTROL IS THE FEATURE</span></div><h2>Power means<br /><em>responsibility.</em></h2></div>
          <div className="trust-copy">
            <div className="trust-icon"><ShieldCheck size={24} /></div>
            <p className="large-copy">Built around authorized diagnostics — not disruption.</p>
            <p>HYDRA’s public-facing product direction is focused on passive visibility and bounded testing in systems you own or have explicit permission to assess. No attack tooling, evasion features, or third-party targeting is offered here.</p>
            <ul className="trust-list"><li><Check size={15} /> Clear scope and ownership</li><li><Check size={15} /> Rate-limited, bounded checks</li><li><Check size={15} /> Transparent monitoring</li></ul>
          </div>
        </div>
      </section>

      <section className="section wrap download-section" id="download">
        <div className="section-kicker"><span>05 / AVAILABILITY</span><span>THE NEXT STEP</span></div>
        <div className="download-card">
          <div className="download-left"><div className="eyebrow"><Sparkles size={13} /> HYDRA V8 / DESKTOP</div><h2>Built for focus.<br /><em>Ready when you are.</em></h2><p>Desktop packages will be listed here after they are independently reviewed and verified.</p><div className="release-note"><span className="release-dot" /> RELEASE STATUS <b>NOT YET AVAILABLE</b></div></div>
          <div className="download-options">
            <div className="os-option"><div className="os-icon"><Monitor size={22} /></div><div><strong>Windows</strong><span>Package pending verification</span></div><span className="soon">Unavailable</span></div>
            <div className="os-option"><div className="os-icon apple-mark">●</div><div><strong>macOS</strong><span>Build not published</span></div><span className="soon">Unavailable</span></div>
            <p className="download-disclaimer"><LockKeyhole size={13} /> No executable downloads are hosted until a safe, independently reviewed build is available.</p>
          </div>
        </div>
      </section>

      <section className="faq-section">
        <div className="wrap faq-grid">
          <div><div className="section-kicker"><span>06 / QUESTIONS</span></div><h2>Good to<br /><em>know.</em></h2></div>
          <div className="faq-list">
            {[
              ['What is HYDRA V8?', 'HYDRA V8 is presented here as a network diagnostics and service visibility workspace for authorized environments.'],
              ['Can I use it on any network?', 'Only use diagnostic tools on systems you own or where you have clear permission from the owner.'],
              ['Are desktop downloads available?', 'Not currently. Windows and macOS packages will remain unavailable until a safe build has been independently reviewed and published.'],
            ].map(([q, a], i) => <div className="faq-item" key={q}><button onClick={() => setFaqOpen(faqOpen === i ? null : i)}><span>{q}</span><ChevronDown className={faqOpen === i ? 'rotated' : ''} size={17} /></button>{faqOpen === i && <p>{a}</p>}</div>)}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap">
          <div className="footer-main"><a className="brand" href="#top"><span className="brand-mark"><span /><span /><span /></span><span>HYDRA<span className="brand-v">V8</span></span></a><p>Network intelligence,<br />under control.</p><a className="back-top" href="#top">BACK TO TOP <ArrowUpRight size={14} /></a></div>
          <div className="footer-bottom"><span>© 2026 HYDRA V8. ALL RIGHTS RESERVED.</span><span>AUTHORIZED USE ONLY <i /> DESIGNED FOR CLARITY</span></div>
        </div>
      </footer>
    </main>
  )
}

export default App
