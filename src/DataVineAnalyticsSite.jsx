import { useState } from "react";

function PerformanceChart() {
  const [pipeline, setPipeline] = useState(false);
  const values = pipeline
    ? [3100, 3800, 4200, 3600, 2700, 1600]
    : [90, 140, 175, 155, 190, 260];
  const labels = values.map(
    (n) => (pipeline ? "$" : "") + n.toLocaleString("en-US"),
  );
  return (
    <>
      <div className="metrics" role="group" aria-label="Compare by signup week">
        <button aria-pressed={!pipeline} onClick={() => setPipeline(false)}>
          Registrations
        </button>
        <button aria-pressed={pipeline} onClick={() => setPipeline(true)}>
          Pipeline per person
        </button>
      </div>
      <svg
        id="chart"
        role="img"
        viewBox="0 0 460 180"
        aria-label={
          (pipeline ? "Pipeline per person" : "Registrations") +
          " by signup week. " +
          labels.join(", ")
        }
      >
        {values.map((n, i) => {
          const x = 42 + i * 75,
            h = (n / Math.max(...values)) * 108;
          return (
            <g key={i}>
              <rect
                x={x - 22}
                y={143 - h}
                width="44"
                height={h}
                rx="5"
                fill={i === 5 ? "#008561" : "#a0e3ce"}
              />
              <text x={x} y={134 - h}>
                {labels[i]}
              </text>
              <text x={x} y="168">
                Week {i + 1}
              </text>
            </g>
          );
        })}
      </svg>
      <p id="insight" aria-live="polite">
        {pipeline
          ? "After 30 days of follow-up per group, the final week had the lowest potential sales value per registrant."
          : "The final week brought the most signups. Select “Pipeline per person” to see the potential sales value behind them."}
      </p>
    </>
  );
}

export default function DataVineAnalyticsSite() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.message.value.trim()) {
      setStatus("Please describe what you need help with.");
      form.message.focus();
      return;
    }
    setSending(true);
    setStatus("Sending…");
    try {
      const result = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(15000),
      });
      if (!result.ok) throw Error();
      form.reset();
      setStatus("Thank you. Your message was sent. We’ll reply by email.");
    } catch {
      setStatus(
        "We couldn’t confirm delivery. Try again or email datavine.analytics@gmail.com.",
      );
    } finally {
      setSending(false);
    }
  }
  return (
    <>
      <meta
        name="description"
        content="DataVine helps technology companies evaluate marketing investments and forecast performance with Snowflake SQL, Tableau dashboards and executive reporting."
      />
      <header>
        <div className="wrap">
          <a className="brand" href="#home">
            <svg width="42" height="44" viewBox="0 0 42 44" fill="#087957">
              <path d="M1 7Q22 6 20 26Q2 26 1 7M22 18Q21 0 41 1Q40 18 22 18M22 41Q20 21 41 21Q40 40 22 41M19 41Q5 40 4 28Q19 27 19 41" />
            </svg>
            <span>
              DataVine<small>CONSULTING</small>
            </span>
          </a>
          <nav
            id="links"
            className={open ? "show" : ""}
            onClick={() => setOpen(false)}
          >
            <a href="#work">Experience</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#faq">FAQs</a>
          </nav>
          <a className="btn" href="#contact">
            Get in touch
          </a>
          <button
            id="menu"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>
      </header>
      <main id="home">
        <section className="hero">
          <div className="wrap">
            <div className="pitch">
                            <b>MARKETING & REVENUE ANALYTICS FOR TECH COMPANIES</b>
              <h1>
                Know where to
                <br />
                <em>invest next.</em>
              </h1>
              <p>
                DataVine helps marketing and revenue leaders at technology
                companies turn fragmented data into decisions they can defend.
                We connect campaign performance to sales pipeline, build trusted
                executive scorecards and identify where to focus the next
                marketing dollar.
              </p>
              <div className="actions">
                <a className="btn" href="#contact">
                  Discuss your analytics challenge
                </a>
                <a className="btn light" href="#work">
                  Explore our experience
                </a>
              </div>
            </div>
            <div className="dashboard">
              <div className="dashhead">
                <strong>Event performance</strong>
                <span>Illustrative example</span>
              </div>
              <h3>How much potential business did each signup represent?</h3>
              <PerformanceChart />
            </div>
          </div>
        </section>
        <section className="block" id="work">
          <div className="wrap">
            <b>Enterprise analytics experience</b>
            <h2>Decisions behind the numbers</h2>
            <p className="intro">
              Selected examples of enterprise analytics experience, including
              work completed before DataVine.
            </p>
            <div className="grid">
              <article>
                <h3>Should we extend the registration campaign?</h3>
                <p>
                  By comparing signup cohorts, we found that late registrants
                  generated less sales pipeline per person than peak-week
                  registrants. This challenged a volume-only view of campaign
                  performance and highlighted what to validate before extending
                  promotion: audience mix and the time available for pipeline to
                  mature.
                </p>
              </article>
              <article>
                <h3>Which cities deserve a closer look?</h3>
                <p>
                  We compared three years of attendee home-city data with
                  estimated market size to identify under-reached audiences,
                  including cities far from event locations. The findings
                  informed annual planning and gave local teams markets to
                  validate before allocating budget.
                </p>
              </article>
              <article>
                <h3>Which programs need attention this morning?</h3>
                <p>
                  We connected overnight Snowflake/Tableau reporting to Google
                  Sheets planning workbooks via scheduled Apps Script. Leaders
                  could review progress against shared targets each morning,
                  while analysts spent less time compiling reports manually.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section id="services" className="block">
          <div className="wrap split">
            <div>
              <b>Services</b>
                            <h2>Analytics services built around business decisions</h2>
              <p>
                Start with the business decision, not the dashboard. We diagnose
                the data behind it, build the analysis or reporting you need,
                and deliver an output your team can use and maintain.
              </p>
            </div>
            <div>
                            <h3>Trusted data & metric foundations</h3>
              <details open>
                <summary>Why do our dashboards disagree?</summary>
                <p>
                  We trace the difference back to individual records and check
                  the filters, dates and counting rules in each report.
                </p>
                <p>
                  <strong>You get</strong> a reconciliation report, agreed KPI
                  definitions and repeatable quality checks so leadership can
                  use one consistent view.
                </p>
              </details>
              <details>
                <summary>Can we combine sales and marketing data?</summary>
                <p>
                  We match customer identifiers across your sales system,
                  warehouse and spreadsheets, then check whether the combined
                  totals still agree with the originals.
                </p>
                <p>
                  <strong>You get</strong> a validated, reusable data model
                  linking marketing activity to sales pipeline, documented
                  definitions and a reporting-ready dataset.
                </p>
              </details>
                            <h3>Executive dashboards & reporting automation</h3>
              <details>
                <summary>Can we stop rebuilding the weekly report?</summary>
                <p>
                  We can use Google Apps Script to update your Google Sheets
                  planning workbook with the latest figures from Tableau each
                  morning.
                </p>
                <p>
                  <strong>You get</strong> an executive scorecard with
                  drilldowns, a scheduled refresh where appropriate, and a
                  documented handover.
                </p>
              </details>
                            <h3>Growth analysis & investment planning</h3>
              <details>
                <summary>What explains the gap against plan?</summary>
                <p>
                  We compare actual performance with targets and prior periods,
                  then identify which programs account for the largest
                  differences.
                </p>
                <p>
                  <strong>You get</strong> an executive variance analysis
                  identifying which programs and metrics drive the gap, the
                  evidence behind likely causes, and the next decisions to
                  prioritize.
                </p>
              </details>
              <details>
                <summary>
                  What happens if an event moves to next quarter?
                </summary>
                <p>
                  We estimate potential sales from past events and expected
                  attendance, then account for the time it takes sales
                  opportunities to appear.
                </p>
                <p>
                  <strong>You get</strong> a scenario model with adjustable
                  assumptions, quarter-end and longer-term pipeline estimates,
                  and monthly targets versus actuals.
                </p>
              </details>
              <details>
                <summary>
                  Where should we spend the next marketing dollar?
                </summary>
                <p>
                  We compare market size, customers reached, repeat attendance
                  and potential sales per attendee. We check whether a few large
                  accounts explain the apparent opportunity.
                </p>
                <p>
                  <strong>You get</strong> a prioritized shortlist of markets or
                  audiences, the supporting evidence and trade-offs, and the
                  assumptions to validate before committing budget.
                </p>
              </details>
            </div>
          </div>
        </section>
        <div
          className="stack wrap"
          role="group"
          aria-label="Analytics technologies"
        >
          <a
            href="https://docs.snowflake.com/en/sql-reference"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#007b94"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0" />
            </svg>
            <span>
              Snowflake<small>Data warehousing</small>
            </span>
          </a>
          <a
            href="https://www.tableau.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#167095"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 20V4m0 16h17M8 15l4-5 3 2 6-7" />
            </svg>
            <span>
              Tableau<small>Data visualization</small>
            </span>
          </a>
          <a
            href="https://cloud.google.com/bigquery"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#6557ac"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6M7 11V9m3 3V6m3 5V8" />
            </svg>
            <span>
              Google BigQuery<small>Cloud analytics</small>
            </span>
          </a>
          <a
            href="https://www.getdbt.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#b6543b"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 9h6V3H3zM15 21h6v-6h-6zM9 6h6q3 0 3 3v3m-3 6H9q-3 0-3-3v-3" />
            </svg>
            <span>
              dbt™<small>Data transformation</small>
            </span>
          </a>
          <a
            href="https://www.microsoft.com/en-us/power-platform/products/power-bi"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#946009"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 4h18v16H3zM3 10h18M11 10v10" />
            </svg>
            <span>
              Power BI<small>Business intelligence</small>
            </span>
          </a>
        </div>
        <section id="about" className="block">
          <div className="wrap split">
            <div>
              <b>About DataVine</b>
              <h2>From the SQL query to the leadership review</h2>
            </div>
            <div>
              <p>
                We combine hands-on analytics engineering with experience
                supporting senior marketing leaders at technology companies. We
                connect sales and marketing data, build reliable KPI models and
                executive scorecards, and translate performance trends into
                actionable choices.
              </p>
              <p>
                Our work doesn’t end at the dashboard. We make the definitions,
                assumptions and sources behind recommendations clear, so teams
                can challenge the evidence, reuse the analysis and maintain the
                reporting.
              </p>
                            <a href="#contact">Talk through your analytics priorities</a>
            </div>
          </div>
        </section>
        <section id="faq" className="block">
          <div className="wrap split">
            <div>
              <b>Common questions</b>
                            <h2>Working with DataVine</h2>
            </div>
            <div>
              <details open>
                                <summary>What is the best way to start?</summary>
                <p>
                  We start with the decision you need to make, your reporting
                  challenges and the data available. We then propose a focused
                  scope, deliverables and a realistic timeline before any work
                  begins.
                </p>
              </details>
              <details>
                                <summary>Can you work with our existing data and BI tools?</summary>
                <p>
                  Yes. We assess your current warehouse, reporting stack and
                  workflows before recommending changes. Where practical, we
                  build on the systems your team already uses.
                </p>
              </details>
              <details>
                                <summary>What do we get at the end of an engagement?</summary>
                <p>
                  A deliverable scoped to your goals, such as a reconciled KPI
                  model, executive scorecard or planning analysis, plus
                  documented assumptions and handover guidance so your team can
                  keep using it.
                </p>
              </details>
            </div>
          </div>
        </section>
        <section id="contact" className="block">
          <div className="wrap split">
            <div>
              <b>Get in touch</b>
              <h2>What decision are you trying to make?</h2>
              <p>
                Tell us what you need to decide, where your reporting falls
                short, and your timing. We’ll suggest a focused next step and
                the deliverables that could help.
              </p>
              <a href="mailto:datavine.analytics@gmail.com">
                datavine.analytics@gmail.com
              </a>
            </div>
            <form
              onSubmit={submit}
              action="https://formspree.io/f/maqnrgrk"
              method="post"
            >
              <label>
                Your name
                <input
                  name="name"
                  autoComplete="name"
                  required
                  pattern=".*\S.*"
                />
              </label>
              <label>
                Email address
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                />
              </label>
              <label>
                What decision or analytics challenge do you need help with?
                <textarea name="message" rows="4" required></textarea>
              </label>
              <p className="privacy">
                Please leave out confidential figures and customer details.
              </p>
              <button disabled={sending} className="btn">
                Discuss my analytics challenge
              </button>
              <div role="status">{status}</div>
            </form>
          </div>
        </section>
      </main>
      <footer className="wrap">
        © DataVine Consulting LLC <a href="#home">Back to top</a>
      </footer>
      <div className="credits wrap">
        DataVine is independent. These links do not imply affiliation with or
        endorsement by any vendor, including dbt Labs. dbt™ is a trademark of
        dbt Labs, LLC. Tableau is a trademark of Salesforce, Inc. Snowflake is a
        trademark of Snowflake Inc. Power BI is a trademark of the Microsoft
        group of companies. Google BigQuery, Google Sheets and Google Apps
        Script are trademarks of Google LLC.
      </div>
    </>
  );
}
