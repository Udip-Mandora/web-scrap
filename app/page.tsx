import Header from "@/components/Header";
import CompareSlider from "@/components/CompareSlider";
import PriceChart from "@/components/PriceChart";
import ContactForm from "@/components/ContactForm";
import ScrollEffects from "@/components/ScrollEffects";
import { buildInsight } from "@/lib/priceData";

const SERVICES = [
  {
    letter: "A",
    title: "Data collection",
    text: "We build and run the collectors that read the websites you care about. We clean and check the results, then deliver them on a schedule you choose, so your team works with tidy records and not raw pages.",
    lists: [
      { h: "Typical jobs", items: ["Price and stock monitoring", "Business directories and listings", "Property and job market data", "Research and lead datasets"] },
      { h: "What you receive", items: ["Clean records in the format you choose", "Runs hourly, daily, weekly or once", "Monitoring and repairs when sources change"] },
    ],
  },
  {
    letter: "B",
    title: "Website development",
    text: "We design and build websites to match the need, from a five page business site to a full web application. We choose the simplest stack that will last, and we stay available after launch.",
    lists: [
      { h: "Typical jobs", items: ["Business and marketing websites", "Custom web apps and dashboards", "Rebuilds of slow or dated sites", "Fixes and ongoing care"] },
      { h: "Built with", items: ["Laravel and Node for the back end", "React and Next.js for the front end", "PostgreSQL or MySQL for data"] },
    ],
  },
];

const STEPS = [
  { label: "First", title: "We listen", text: "A short call about your sources, your goal and how the result will be used. We tell you plainly if a source is a poor fit or carries risk." },
  { label: "Then", title: "We show a sample", text: "For data work, a small sample of real records from your sources. For websites, a design direction and a page structure. You approve before we build further." },
  { label: "Next", title: "We build and test", text: "We build against the live sources or real devices, and we share progress as we go, so there are no surprises at the end." },
  { label: "After launch", title: "We keep it working", text: "Websites change their layouts, and collectors break when they do. We monitor runs, repair what breaks and look after your site once it is live." },
];

const SIZES = [
  { size: "Small site, up to five pages", includes: "Clear pages, a contact form, a layout that works on phones and the basics for being found in search.", fit: "Local businesses, consultants and new launches." },
  { size: "Larger site or content managed", includes: "Many pages, editable content, a blog or catalogue, forms and visitor analytics.", fit: "Growing businesses and publishers." },
  { size: "Web application", includes: "Logins, dashboards, databases and links to other systems, including the data we collect for you.", fit: "Client portals, internal tools and data dashboards." },
];

const FORMATS = [
  { name: "CSV and Excel", text: "Simple files for teams who live in spreadsheets." },
  { name: "Google Sheets", text: "A sheet that refreshes on its schedule." },
  { name: "JSON", text: "Structured files for developers and data tools." },
  { name: "Database", text: "PostgreSQL or MySQL, with history kept." },
  { name: "API endpoint", text: "Fresh data returned straight to your apps." },
  { name: "A website", text: "A dashboard or public site that we build for you." },
];

const FAQ = [
  { q: "Is web scraping legal?", a: "Collecting public data is often lawful, but it depends on the site's terms, the kind of data and your country. We review each source before we start and tell you plainly if there is a risk. This is general information and not legal advice." },
  { q: "What happens when a website changes?", a: "Collectors can break when a source changes its layout. We monitor every run, repair the collector and let you know what happened, so your data keeps arriving." },
  { q: "How do I receive the data?", a: "As files, a Google Sheet, a database, an API endpoint or a dashboard we build for you. You choose the format and the schedule." },
  { q: "Can you build a website without any scraping?", a: "Yes. Many clients come to us only for a website or a web app. We scope the work to the need, whether that is five pages or a full application." },
  { q: "Can I see something before I commit?", a: "Yes. We share a small sample of real data, or a design direction for a website, before the full build begins." },
];

export default function Home() {
  return (
    <>
      <Header />

      <main id="home">
        <div className="hero">
          <svg className="curve" viewBox="0 0 1440 700" preserveAspectRatio="none" aria-hidden="true">
            <path className="curveTeal" d="M-20 690 C 300 700, 520 640, 820 668 S 1250 700, 1480 646" />
            <path className="curveOrange" d="M1060 -10 C 1180 62, 1300 14, 1470 56" />
          </svg>
          <div className="wrap">
            <div className="heroGrid">
              <div>
                <h1>
                  We collect the data your business needs from the web, and build the <mark>websites</mark> that put it to work.
                </h1>
                <p className="lead">
                  Mandora is a small studio that does two things well. We run web scraping for clients, and we develop websites scoped to what each project actually needs.
                </p>
                <div className="ctaRow">
                  <a className="btn" href="#contact">Talk to us</a>
                  <a className="textLink" href="#process">See how a project runs</a>
                </div>
              </div>
              <CompareSlider />
            </div>
          </div>
        </div>

        <section id="services" className="alt">
          <div className="wrap split">
            <div className="sideCol stick reveal">
              <h2>Two ways we work</h2>
              <p>Hire us for one or for both. Many clients want the data first and a website to display it later, so we keep the two services easy to combine.</p>
            </div>
            <div className="mainCol">
              {SERVICES.map((s) => (
                <article className="work reveal" key={s.letter}>
                  <h3><span>{s.letter}</span>{s.title}</h3>
                  <p>{s.text}</p>
                  <div className="dl">
                    {s.lists.map((l) => (
                      <div key={l.h}>
                        <h4>{l.h}</h4>
                        <ul>{l.items.map((i) => <li key={i}>{i}</li>)}</ul>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="example" className="tinted">
          <div className="wrap split">
            <div className="sideCol reveal">
              <h2>What a price monitor shows after two weeks</h2>
              <p>This is the kind of result our collectors produce. One product, three stores, checked every day. Hover the chart or use the arrow keys to read any day.</p>
              <p className="insight">{buildInsight()}</p>
            </div>
            <div className="mainCol reveal">
              <PriceChart />
            </div>
          </div>
        </section>

        <section id="process" className="alt">
          <div className="wrap split">
            <div className="sideCol stick reveal">
              <h2>How a project runs</h2>
              <p>You see something real before the full build, and nothing is hidden along the way.</p>
            </div>
            <div className="mainCol">
              <ol className="steps" id="steps">
                {STEPS.map((s) => (
                  <li className="reveal" key={s.title}>
                    <small>{s.label}</small>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="websites">
          <div className="wrap">
            <div className="sectionIntro reveal">
              <h2>Websites, sized to the need</h2>
              <p>We scope to the work you actually have. These three sizes cover most projects, and we can place yours between them.</p>
            </div>
            <div className="tbl reveal">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Size</th>
                    <th scope="col">What it usually includes</th>
                    <th scope="col">A good fit for</th>
                  </tr>
                </thead>
                <tbody>
                  {SIZES.map((r) => (
                    <tr key={r.size}>
                      <td>{r.size}</td>
                      <td data-label="What it usually includes">{r.includes}</td>
                      <td data-label="A good fit for">{r.fit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="stackNote reveal">Built with Laravel, React, Next.js and Node. We recommend the simplest option that will last.</p>
          </div>
        </section>

        <section id="delivery" className="alt">
          <div className="wrap split">
            <div className="sideCol reveal">
              <h2>Data arrives where you already work</h2>
              <p>You choose the format and the schedule. We can change either later without rebuilding the collector.</p>
            </div>
            <ul className="mainCol formats reveal">
              {FORMATS.map((f) => (
                <li key={f.name}><b>{f.name}</b><span>{f.text}</span></li>
              ))}
            </ul>
          </div>
        </section>

        <section id="care" className="tinted">
          <div className="wrap split">
            <div className="sideCol reveal"><h2>Careful with sources, honest about limits</h2></div>
            <div className="mainCol prose reveal">
              <p>Scraping touches other people&apos;s websites, so we work with restraint. We collect <strong>public information only</strong>, and we read a site&apos;s terms and robots rules before we write a line of code.</p>
              <p>We keep request rates <strong>gentle</strong> so the source is never strained, and we avoid personal data unless you have a lawful reason to hold it.</p>
              <p>If a project looks like a bad idea, we will say so on the first call, and we would rather lose the job than build something that harms you.</p>
            </div>
          </div>
        </section>

        <section id="faq" className="alt">
          <div className="wrap split">
            <div className="sideCol reveal"><h2>Questions we hear often</h2></div>
            <div className="mainCol reveal">
              <div className="faq">
                {FAQ.map((f, i) => (
                  <details key={f.q} open={i === 0}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="tinted">
          <div className="wrap contactGrid">
            <div className="reveal">
              <h2>Tell us what you need collected or built</h2>
              <p>A few lines are enough to start. We reply with questions and a rough scope.</p>
              <p>Replies usually arrive within two working days.</p>
              <a className="mail" href="mailto:hello@udipmandora.com">hello@udipmandora.com</a>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <span>Mandora. Web scraping and website development.</span>
          <span>udipmandora.com</span>
          <span>2026</span>
        </div>
      </footer>

      <ScrollEffects />
    </>
  );
}
