import { Link } from "react-router-dom";

const ext = { target: "_blank", rel: "noopener noreferrer" };

const DoesASmallBusinessNeedAWebsite = () => (
  <>
    <p>
      Plenty of small businesses do well without a website. A café with a busy
      Instagram, a salon booked solid through word of mouth, a takeaway that
      lives on the delivery apps. So it’s a fair question: if customers already
      find you on Google Maps and social media, why pay for a website at all?
    </p>
    <p>
      My honest answer: you can get by without one, but three things changed
      recently that make going without a website riskier than it used to be.
    </p>

    <h2>1. People check your website after they read your reviews</h2>
    <p>
      BrightLocal’s{" "}
      <a href="https://www.brightlocal.com/research/local-consumer-review-survey/" {...ext}>
        2026 Local Consumer Review Survey
      </a>
      , of 1,002 US adults, asked what people do after reading positive reviews
      of a local business. The most common answer, at 54%, was to check the
      business’s website, up from 32% when they last asked in 2019. Only 24%
      went to the business’s social media.
    </p>
    <p>
      Reviews get people interested. Then they want the details: prices, what
      you actually offer, where exactly you are, how to book. If the next click
      finds nothing, or a Facebook page last updated two years ago, plenty of
      them go back to the search results.
    </p>

    <h2>2. AI assistants now recommend local businesses</h2>
    <p>
      The same survey found that 45% of consumers used ChatGPT or another AI
      tool to get recommendations for local businesses, up from 6% a year
      earlier. That made AI the third most used source of recommendations,
      behind Google and Facebook.
    </p>
    <p>
      AI assistants answer from what they can read: your Google listing,
      review sites and your website. A website is the one place where you
      write your own description, services, prices and opening hours, in full,
      in your own words. Without one, an AI can only describe you from what
      other sites say, if it mentions you at all. For restaurants, I went into{" "}
      <Link to="/writing/will-chatgpt-recommend-your-restaurant">
        what AI search reads and how to show up in it
      </Link>
      .
    </p>

    <h2>3. You don’t own your social media accounts</h2>
    <p>
      In 2025, Meta disabled large numbers of Facebook and Instagram accounts
      in what{" "}
      <a href="https://techcrunch.com/2025/07/02/meta-users-say-paying-for-verified-support-has-been-useless-in-the-face-of-mass-bans/" {...ext}>
        TechCrunch described as a mass ban wave
      </a>
      . Small businesses lost their pages overnight, appeals stalled for weeks
      or months, and even people paying for Meta Verified support reported
      getting little help. Meta publicly acknowledged only part of the
      problem.
    </p>
    <p>
      If Instagram is your whole online presence, an account you rent from a
      platform holds your business’s front door. A website on your own domain
      is the one address nobody can switch off for you. Keep your social
      accounts, they’re great for reaching people, but point them at a home
      you own.
    </p>

    <h2>What a website does that the platforms can’t</h2>
    <ul>
      <li>
        <strong>All the facts in one place.</strong> Google shows your hours,
        Instagram shows your photos, the delivery app shows half your menu. A
        website shows everything, the way you want it shown.
      </li>
      <li>
        <strong>Orders and bookings without commission.</strong> Delivery and
        booking platforms charge for each customer, including the ones who
        already know you.{" "}
        <Link to="/writing/delivery-app-commission-calculator">
          Here’s what that adds up to
        </Link>{" "}
        for a restaurant.
      </li>
      <li>
        <strong>Answers to the questions that decide a visit.</strong> Prices,
        parking, accessibility, what to bring, how long it takes. Each answer
        is one less reason to pick a competitor.
      </li>
      <li>
        <strong>A professional email address.</strong> Your own domain gives
        you an address like hello@yourbusiness.com, which looks more
        professional than a free webmail address.
      </li>
      <li>
        <strong>Something that’s still there in five years.</strong> Platforms
        change their rules, their fees and their algorithms. Your website
        changes only when you decide.
      </li>
    </ul>

    <h2>When you can wait</h2>
    <p>
      If you’re just starting and still testing the idea, a complete Google
      Business Profile and an active Instagram account are a fine first step.
      Fill in every field on your Google profile, keep your hours right, and
      answer your reviews. When you have regular customers and a clear offer,
      build the website.
    </p>
    <p>
      Don’t wait for a big budget, though. A small business website doesn’t
      need to be large. One fast page with what you do, your prices or menu,
      your hours, where you are and how to contact you covers most of what
      customers look for, and a simple static site like that can be hosted for
      free or close to it.
    </p>

    <h2>What it should include</h2>
    <p>
      Whatever you sell, the basics are the same: what you do, where you are,
      when you’re open, what it costs, and one obvious way to get in touch or
      buy. For restaurants and cafés I made a{" "}
      <Link to="/writing/restaurant-website-checklist">
        20-point website checklist
      </Link>{" "}
      you can score your site against. Most of it applies to any local
      business.
    </p>
    <p>
      I build websites for restaurants, cafés and other small local businesses,
      working remotely with owners in the UK, Europe, the US, Canada and Australia. If you’re
      ready for one, <Link to="/services">here’s how I work</Link>.
    </p>
  </>
);

export default DoesASmallBusinessNeedAWebsite;
