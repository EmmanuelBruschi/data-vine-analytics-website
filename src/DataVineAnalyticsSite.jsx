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
              <b>Enterprise analytics consulting</b>
              <h1>
                Know where to
                <br />
                <em>invest next.</em>
              </h1>
              <p>
                We’ve built executive scorecards and prepared monthly
                performance reviews for senior marketing leaders. At DataVine,
                we help technology companies decide which campaigns to expand,
                where to reach new customers and what to budget next quarter.
              </p>
              <div className="actions">
                <a className="btn" href="#contact">
                  Discuss a challenge
                </a>
                <a className="btn light" href="#work">
                  See examples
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
              These examples include work that predates DataVine.
            </p>
            <div className="grid">
              <article>
                <h3>Should we extend the registration campaign?</h3>
                <p>
                  Grouping registrants by signup week revealed that late signups
                  had much less sales pipeline per person than those who
                  registered during peak weeks.
                </p>
                <p>
                  Pipeline is the value of potential sales. Before expanding the
                  campaign, a marketing lead would want to check who signed up
                  and whether each group had equal time to develop sales
                  opportunities.
                </p>
              </article>
              <article>
                <h3>Which cities deserve a closer look?</h3>
                <p>
                  Three years of attendance records showed where people lived,
                  which could be far from the city hosting the event. Comparing
                  those home cities with estimated market size highlighted
                  places where few potential customers had attended.
                </p>
                <p>
                  The analysis informed annual planning. Local teams still
                  needed to check the market estimates before committing budget.
                </p>
              </article>
              <article>
                <h3>Which programs need attention this morning?</h3>
                <p>
                  Tableau refreshed overnight from Snowflake. Each morning, a
                  scheduled Google Apps Script pulled approved figures from
                  Tableau into the Google Sheets workbooks used for planning.
                </p>
                <p>
                  Leaders could review progress against targets using the same
                  figures as the analysts, who spent less time assembling
                  reports by hand.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section id="services" className="block">
          <div className="wrap split">
            <div>
              <b>Services</b>
              <h2>What do you need your reports to tell you?</h2>
              <p>
                Start with the question you need to answer. Each service
                describes what we’ll investigate and what you’ll take into your
                next meeting.
              </p>
            </div>
            <div>
              <h3>Data foundations</h3>
              <details open>
                <summary>Why do our dashboards disagree?</summary>
                <p>
                  We trace the difference back to individual records and check
                  the filters, dates and counting rules in each report.
                </p>
                <p>
                  <strong>You get</strong> a breakdown of the discrepancy,
                  shared metric definitions and checks you can run after each
                  refresh.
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
                  <strong>You get</strong> reusable SQL queries, a Tableau data
                  source and a guide to where each field comes from.
                </p>
              </details>
              <h3>Dashboards and automation</h3>
              <details>
                <summary>Can we stop rebuilding the weekly report?</summary>
                <p>
                  We can use Google Apps Script to update your Google Sheets
                  planning workbook with the latest figures from Tableau each
                  morning.
                </p>
                <p>
                  <strong>You get</strong> a scorecard that lets you move from
                  overall performance to one program, a refresh guide and
                  scheduled spreadsheet updates where appropriate.
                </p>
              </details>
              <h3>Analysis and planning</h3>
              <details>
                <summary>What explains the gap against plan?</summary>
                <p>
                  We compare actual performance with targets and prior periods,
                  then identify which programs account for the largest
                  differences.
                </p>
                <p>
                  <strong>You get</strong> a short executive review with charts,
                  a clear account of what remains uncertain and the decisions
                  worth discussing.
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
                  <strong>You get</strong> an adjustable forecast that separates
                  what you expect by quarter-end from the eventual total, with
                  monthly targets and actuals.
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
                  <strong>You get</strong> a shortlist of markets or audiences,
                  the trade-offs behind each choice and questions to validate
                  locally.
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
                At DataVine, we work on both sides of a reporting problem. We
                write the SQL that brings sales and marketing records together
                in Snowflake, then build Tableau dashboards that show leaders
                where performance is drifting from plan.
              </p>
              <p>
                That combination matters when a budget decision rests on a
                single number. We can trace it back to the records behind it,
                explain how it was calculated and show how a different
                assumption would change the recommendation.
              </p>
              <a href="#contact">Discuss a reporting challenge</a>
            </div>
          </div>
        </section>
        <section id="faq" className="block">
          <div className="wrap split">
            <div>
              <b>Common questions</b>
              <h2>How we keep the numbers consistent</h2>
            </div>
            <div>
              <details open>
                <summary>How can one sale get counted twice?</summary>
                <p>
                  If two people from one company attend an event, the same sales
                  opportunity can appear on both attendance records. We check
                  what each row represents and compare account totals before and
                  after combining the data.
                </p>
              </details>
              <details>
                <summary>Is this year really behind last year?</summary>
                <p>
                  If this year’s event took place a month ago, we compare it
                  with last year’s results at the same point. An extra two
                  months of sales follow-up can make last year look stronger
                  even when this year is on pace.
                </p>
              </details>
              <details>
                <summary>Does a blank field mean zero?</summary>
                <p>
                  A confirmed zero means someone measured the result and found
                  none. A blank can mean the data hasn’t arrived or the measure
                  doesn’t apply. We keep those cases separate so an incomplete
                  update doesn’t look like a drop in performance.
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
                A few sentences are enough. We’ll reply by email with a
                suggested approach and what we could deliver.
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
                Where does your reporting fall short?
                <textarea name="message" rows="4" required></textarea>
              </label>
              <p className="privacy">
                Please leave out confidential figures and customer details.
              </p>
              <button disabled={sending} className="btn">
                Send message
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
