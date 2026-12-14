import { Link } from "react-router-dom";
import CodeBlock from "../components/CodeBlock";
import schema from "./snippets/ai-restaurant-schema.txt?raw";

const ext = { target: "_blank", rel: "noopener noreferrer" };

const WillChatGPTRecommend = () => (
  <>
    <p>
      “Find a table for two at a dog-friendly Italian restaurant in Shoreditch
      for Saturday at 7 p.m.” That’s not a search a person would have typed into
      Google a few years ago. It’s the example{" "}
      <a href="https://blog.google/company-news/inside-google/around-the-globe/google-europe/united-kingdom/ai-mode-restaurants-uk/" {...ext}>
        Google itself used
      </a>{" "}
      on 10 April 2026, when AI Mode in Search started booking restaurants
      across the UK. You describe what you want, and it shows a short list of
      restaurants with open tables, with links to finish the booking through
      TheFork, SevenRooms, ResDiary, OpenTable and a few other partners.
    </p>
    <p>
      ChatGPT, Gemini and Perplexity answer the same kind of question every
      day. So the question for a restaurant owner has changed. It used to be
      “do we rank on Google?” Now it’s also “when someone asks an AI where to
      eat, are we in the answer, and is what it says about us right?”
    </p>

    <h2>How many people actually ask AI where to eat?</h2>
    <p>
      Fewer than the hype suggests, but enough to matter. In DoorDash’s{" "}
      <a href="https://about.doordash.com/en-us/news/doordash-restaurant-industry-trends-report-2026" {...ext}>
        2026 Restaurant Industry Trends Report
      </a>
      , based on a survey of more than 3,000 US consumers in March 2026, about
      22% had used an AI tool such as ChatGPT or Gemini to help choose a
      restaurant. Some vendor surveys put the figure much higher. I’d trust the
      lower one, and it’s still roughly one diner in five.
    </p>
    <p>
      The bigger problem is how few restaurants make it into the answers. A{" "}
      <a href="https://uberall.com/en-us/company/news-press/uberall-report-reveals-the-discovery-gap-in-restaurant-industry" {...ext}>
        May 2026 Uberall report
      </a>{" "}
      tested how ChatGPT, Gemini, Perplexity, Copilot and Google’s AI Overviews
      recommend restaurants, across more than 300 quick-service brands in the
      US, the UK, France and Germany. For a question like “where can I get a
      good pizza near me tonight”, only 17% of the restaurants ever appeared,
      even though 86% of them had some presence on Google. An AI answer usually
      names three to five places. There is no page two.
    </p>
    <p>
      Those were chains with marketing teams. An independent restaurant starts
      further back, which is also the opportunity: most of your local
      competitors haven’t done anything about this yet.
    </p>

    <h2>AI can only repeat what it can read</h2>
    <p>
      An AI assistant doesn’t visit your restaurant. It builds its answer from
      what it can find and read: your Google Business Profile, review and
      listing sites, delivery and booking platforms, and your own website. When
      those sources agree and the facts are easy to read, you’re a safe
      recommendation. When they disagree, or the facts are locked inside a PDF
      or a photo, the AI either leaves you out or gets you wrong. Being
      recommended with last year’s opening hours is arguably worse than not
      being mentioned at all.
    </p>
    <p>
      Your website is the one source on that list you fully control. Here’s
      what it should do.
    </p>

    <h2>1. Put the menu in text, not a PDF or a photo</h2>
    <p>
      A menu uploaded as a PDF or a photo of the printed menu is hard for search
      engines and AI tools to read reliably, and it’s miserable to pinch and
      zoom on a phone. A menu written as text on the page can be read by search
      engines, AI assistants and screen readers, and you can update one price
      without reprinting anything.
    </p>
    <p>
      Text also lets you mark what people ask for. Google’s own AI Mode example
      was a sushi restaurant “that also serves vegan tempura”. If nothing on
      your site says a dish is vegan, nothing can match that question. On the{" "}
      <Link to="/projects/guido-the-goose">Guido &amp; The Goose</Link> concept,
      the menu is plain HTML with filters for vegetarian, vegan, no pork and
      nut-free, and an allergy notice written out in full. On{" "}
      <Link to="/projects/the-big-bad-wolf">The Big Bad Wolf</Link>, dishes carry
      vegan, vegetarian and spicy tags.
    </p>

    <h2>2. Write your hours, address and phone as text, and as data</h2>
    <p>
      The basics need to be on the page as normal text: opening hours for every
      day, the full address, a phone number, and how to order or book. Then say
      the same thing again in structured data, a small block of code that
      search engines read to understand exactly which piece of text is the
      address and which is the Friday closing time.
    </p>
    <p>
      The Big Bad Wolf concept has four branches, so its structured data
      describes one organisation with four restaurants, each with its own
      address, map link, menu and opening hours. It’s generated from the same
      branch data that the pages display, so the visible hours and the hours
      in the data can never disagree:
    </p>
    <CodeBlock code={schema} label="Structured data for a restaurant with four branches (Astro)" />
    <p>
      If you have several locations, list every one with its own address, hours
      and directions. “Find us in Nicosia” isn’t enough when someone asks for
      the nearest branch open right now.
    </p>

    <h2>3. Make sure the page works without JavaScript</h2>
    <p>
      Many restaurant websites load the menu, the hours or even the whole page
      with JavaScript after it opens. That’s fine for a person in a browser.
      It’s a problem for AI crawlers: in a{" "}
      <a href="https://vercel.com/blog/the-rise-of-the-ai-crawler" {...ext}>
        December 2024 study by Vercel and MERJ
      </a>
      , none of the major AI crawlers, including OpenAI’s and Anthropic’s, ran
      JavaScript. They read the HTML the server sends, and nothing more. If
      your menu only appears after a script runs, those crawlers may never see
      it.
    </p>
    <p>
      Static sites avoid this by sending the full text in the HTML. Both of my
      Cyprus concepts are built this way: The Big Bad Wolf with Astro, Guido
      &amp; The Goose with plain HTML, CSS and JavaScript. I wrote up{" "}
      <Link to="/writing/ai-crawlers-dont-run-javascript">
        how to check your own site, and how I fixed this on a React site
      </Link>
      .
    </p>

    <h2>4. Answer the questions people actually ask</h2>
    <p>
      People ask AI the questions they used to ask a friend. Is it dog-friendly?
      Is there outdoor seating? Do you deliver to my area? Are you open after
      midnight on Fridays? Is there anything for a coeliac? Answer each one in a
      plain sentence on your website, on the relevant page or in a short
      questions section. You can’t be matched on a detail you never wrote down.
    </p>

    <h2>5. If you take bookings, be bookable where Google looks</h2>
    <p>
      In the UK, AI Mode finishes bookings through partners such as TheFork,
      SevenRooms, ResDiary, Mozrest, Foodhub, Dojo, DesignMyNight and
      OpenTable. If you take reservations through one of them, link to your
      booking page from your website and your Google Business Profile. If you
      don’t take bookings, say so clearly, along with what people should do
      instead: walk in, order ahead, or call.
    </p>

    <h2>6. Say the same thing everywhere</h2>
    <p>
      Check that your name, address, phone number, opening hours and menu match
      across your website, Google Business Profile, Instagram and every
      delivery or booking app. Holiday closures are where this usually breaks.
      When two sources disagree, an AI has to guess, and it may guess the old
      one.
    </p>

    <h2>Check what AI says about you</h2>
    <p>
      Once a month, open ChatGPT (with search on), Gemini, Perplexity and
      Google’s AI Mode in a private window and ask what a customer would ask:
    </p>
    <ul>
      <li>“Best pizza near [your area] open now”</li>
      <li>“[Your restaurant’s name] opening hours”</li>
      <li>“Vegan options near [your street]”</li>
    </ul>
    <p>
      Note whether you’re named, whether the facts are right, and which
      websites it cites. Those sources are where your details need to be
      correct. Ask the same questions with the same wording each month, so
      you can see what changes.
    </p>

    <h2>What nobody can promise</h2>
    <p>
      Nobody can honestly guarantee that ChatGPT or Google will recommend your
      restaurant. The answers are built from many sources, change from day to
      day, and depend on reviews and reputation as much as on your website.
      What you can do is make the facts about your restaurant easy to read,
      consistent everywhere, and true. That makes you a safe recommendation,
      and it helps every human visitor too.
    </p>
    <p>
      If you’d like a website built this way, with the menu, hours and every
      branch written for both people and AI to read,{" "}
      <Link to="/services">here’s what I build</Link>.
    </p>
  </>
);

export default WillChatGPTRecommend;
