import { Link } from "react-router-dom";
import CodeBlock from "../components/CodeBlock";
import data from "./snippets/hours-data.txt?raw";
import now from "./snippets/hours-now.txt?raw";
import schema from "./snippets/hours-schema.txt?raw";
import status from "./snippets/hours-status.txt?raw";

const OpenNowAfterMidnight = () => (
  <>
    <p>
      For a takeaway, the most useful line on the website is often the shortest
      one: open now, or not. For a concept site I built for{" "}
      <Link to="/projects/the-big-bad-wolf">The Big Bad Wolf</Link>, a souvlaki
      and burger bar with four branches in Cyprus, each branch shows a live
      label such as “Open now, closes 00:00” or “Closed, opens 12:00”.
    </p>
    <p>
      Two things make that harder than it looks: branches that close after
      midnight, and visitors who aren’t in Cyprus.
    </p>

    <h2>The obvious check breaks at midnight</h2>
    <p>
      The obvious test is “open if now is after opening time and before closing
      time”. For Friday hours of 12:00 to 01:00, that fails twice. At 18:00 on
      Friday, 18:00 isn’t before 01:00, so it says closed. At 00:30 on Saturday
      morning the bar is still open on Friday’s hours, but the check looks at
      Saturday’s, and 00:30 is before Saturday’s noon opening.
    </p>

    <h2>Store the hours the way the owner says them</h2>
    <p>
      Each branch keeps its hours as an opening and closing time per weekday,
      written the way the restaurant would say them. A closing time earlier
      than the opening time means after midnight, and a closed day is{" "}
      <code>null</code>:
    </p>
    <CodeBlock code={data} label="Opening hours for one branch" />
    <p>
      In the concept, opening at noon is confirmed from Google. The closing
      times are stand-ins until the owners confirm them, which is exactly why
      they live in one data file.
    </p>

    <h2>Use the restaurant’s clock, not the visitor’s</h2>
    <p>
      <code>new Date().getHours()</code> gives the time on the visitor’s device.
      Someone in London planning a trip, or a phone still set to another time
      zone, would get the wrong answer. <code>Intl.DateTimeFormat</code> can
      give the time in any time zone, so the site asks for Cyprus time
      directly:
    </p>
    <CodeBlock code={now} label="The current weekday and time in Cyprus" />
    <p>
      <code>formatToParts</code> avoids parsing a formatted string, and{" "}
      <code>hourCycle: &quot;h23&quot;</code> keeps midnight as 00 rather than
      24. Daylight saving comes from the browser’s time zone data, so the
      switch between winter and summer time needs no code.
    </p>

    <h2>Check yesterday’s late shift first</h2>
    <p>
      With the weekday and the minutes past midnight in Cyprus, the status takes
      three steps:
    </p>
    <CodeBlock code={status} label="Working out open or closed" />
    <ul>
      <li>
        <strong>Yesterday first.</strong> If yesterday’s hours run past midnight
        and it’s still before yesterday’s closing time, the bar is open on
        yesterday’s hours. This is the case the obvious check misses.
      </li>
      <li>
        <strong>Then today.</strong> If today’s hours run past midnight, being
        after opening time is enough. Otherwise it also has to be before
        closing time.
      </li>
      <li>
        <strong>Otherwise closed.</strong> The label shows the next opening
        time: later today, or the next day with hours.
      </li>
    </ul>

    <h2>Show something true before JavaScript runs</h2>
    <p>
      The site is static, built with Astro, so the live label is filled in by
      the browser. Before the script runs, each label shows the branch’s opening
      time, which is true at any hour. The script then updates every label on
      the page, and runs again every minute so a page left open over closing
      time doesn’t go stale. The label sits in a polite live region, so screen
      readers hear the change.
    </p>

    <h2>Tell search engines the same thing</h2>
    <p>
      The same hours feed the Restaurant structured data for each branch, so
      search engines and AI assistants read the hours the visitor sees.
      Structured data uses the same convention: a closing time earlier than the
      opening time runs into the next day.
    </p>
    <CodeBlock code={schema} label="Late opening hours in structured data" />
    <p>
      Because the labels and the structured data both come from one data file,
      a closing time changed once is right everywhere, in English and Greek.
    </p>
    <p>
      The <Link to="/projects/the-big-bad-wolf">case study</Link> covers the
      rest of the site, and you can see the labels on the{" "}
      <a href="https://thebigbadwolf.netlify.app/" target="_blank" rel="noopener noreferrer">
        live concept
      </a>
      . If your restaurant’s website still says “open” at 2am, or “closed” at
      dinner time, <Link to="/services">here’s what I build</Link>.
    </p>
  </>
);

export default OpenNowAfterMidnight;
