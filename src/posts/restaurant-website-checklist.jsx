import { Link } from "react-router-dom";
import Checklist from "../components/Checklist";

const ext = { target: "_blank", rel: "noopener noreferrer" };

const groups = [
  {
    name: "The first ten seconds",
    items: [
      "Opening hours for every day, written as text",
      "Holiday and seasonal hours, kept up to date",
      "The full address, with a map link and directions",
      "A phone number you can tap to call",
      "One obvious button for the main action: order, book or call",
    ],
  },
  {
    name: "The menu",
    items: [
      "The menu as text on the page, not a PDF or a photo",
      "Prices next to every dish",
      "Vegetarian and vegan dishes marked",
      "Allergen information on the menu, or one click away",
    ],
  },
  {
    name: "Ordering and booking",
    items: [
      "A way to order from you directly, at least for pickup",
      "Links to the delivery apps you use, for each branch",
      "A booking link, or a clear note that you don’t take bookings",
    ],
  },
  {
    name: "On a phone",
    items: [
      "Loads quickly on mobile data",
      "Readable without zooming, with buttons big enough to tap",
    ],
  },
  {
    name: "Being found",
    items: [
      "Your own domain name",
      "A page title that says what you are and where, like “Neapolitan pizza in Nicosia”",
      "Structured data with your address, hours and cuisine",
      "The same name, address, phone and hours as on Google and the apps",
    ],
  },
  {
    name: "Trust",
    items: [
      "Real photos of your food and your place",
      "Answers to the questions people ask: parking, dogs, children, step-free access",
    ],
  },
];

const verdicts = [
  { min: 18, text: "In good shape. Now keep it current, especially the hours." },
  { min: 12, text: "A solid base with a few gaps worth fixing." },
  { min: 1, text: "Customers are probably giving up and going somewhere easier to check." },
];

const RestaurantWebsiteChecklist = () => (
  <>
    <p>
      Most people who look at a restaurant’s website want one of four things:
      is it open, where is it, what’s on the menu, and how do I order or book.
      A website that answers those in a few seconds on a phone beats a
      beautiful one that doesn’t.
    </p>
    <p>
      This is the checklist I work through when I build a restaurant website.
      It’s written for owners, not developers. Each section explains why the
      items matter, and the whole list is at the end so you can tick off what
      your site already has and get a score.
    </p>

    <h2>The first ten seconds</h2>
    <p>
      Hours, address, phone and one clear action belong at the top of the home
      page, as text, not inside a photo or a slideshow. Hours are where most
      restaurant sites go wrong: the regular hours are fine, then a holiday
      closure never makes it onto the website, and someone turns up to a
      locked door. If your hours change, the website has to change the same
      day.
    </p>
    <p>
      If your restaurant closes after midnight, even a simple “open now” label
      needs care. I wrote up{" "}
      <Link to="/writing/open-now-after-midnight">
        how to make an open-now badge that stays right after midnight
      </Link>
      .
    </p>

    <h2>The menu</h2>
    <p>
      Put the menu on the page as text, with a price next to every dish. A PDF
      or a photo of the printed menu is hard to read on a phone, impossible to
      search, and hard for Google and AI assistants to read reliably. Text
      also lets you mark vegetarian and vegan dishes, which is exactly what
      people filter for.
    </p>
    <p>
      If you’re in the UK, allergens aren’t optional. Food businesses must tell
      customers which of the 14 major allergens are in their food, and the{" "}
      <a href="https://www.gov.uk/government/publications/allergen-information-for-non-prepacked-foods-best-practice/allergen-information-for-non-prepacked-foods-best-practice" {...ext}>
        Food Standards Agency’s guidance
      </a>{" "}
      says that information must be accurate and easy to get. For online and
      phone orders, its best-practice advice is to give it in writing before
      the order is placed, on the menu itself or no more than one click away,
      and again when the food is delivered.
    </p>

    <h2>Ordering and booking</h2>
    <p>
      Give people a way to order from you directly, even if it’s only for
      pickup. Delivery apps are useful for being found, but every order through
      them costs you commission, including from regulars who would happily
      order from you. I worked out{" "}
      <Link to="/writing/delivery-app-commission-calculator">
        what that commission really costs a restaurant
      </Link>
      , with a calculator for your own numbers. Ordering direct doesn’t need an
      expensive platform: on the{" "}
      <Link to="/projects/guido-the-goose">Guido &amp; The Goose</Link> concept,
      orders arrive in the restaurant’s WhatsApp.
    </p>
    <p>
      Keep the delivery app links too, one set per branch, so customers who
      prefer an app can still find you there. If you take bookings, link to
      your booking page. If you don’t, say so, and say what people should do
      instead.
    </p>

    <h2>On a phone</h2>
    <p>
      Most visitors are on a phone, often on mobile data, often standing
      outside deciding where to eat. Google’s guidance for a good experience is
      that the main content{" "}
      <a href="https://web.dev/articles/vitals" {...ext}>
        appears within 2.5 seconds
      </a>
      . Big photo sliders, autoplaying background videos and heavy page
      builders are the usual reasons a restaurant site misses that. Text should
      be readable without zooming, and every button big enough for a thumb.
    </p>

    <h2>Being found</h2>
    <p>
      Use your own domain name, not an address on a website builder’s domain.
      It looks more trustworthy, it gives you a matching email address, and it
      stays yours if you ever change who builds the site.
    </p>
    <p>
      Give each page a title that says what you are and where. Add structured
      data, a small block of code that tells search engines exactly which text
      is your address, your cuisine and your Friday closing time. And check
      that your name, address, phone and hours are identical on your website,
      your Google Business Profile and every app. AI assistants now read all of
      these, and when they disagree, the AI has to guess. I explained{" "}
      <Link to="/writing/will-chatgpt-recommend-your-restaurant">
        what ChatGPT and Google’s AI Mode read about a restaurant
      </Link>{" "}
      in more detail.
    </p>
    <p>
      If many of your customers speak another language, give them the whole
      site in that language, not a translate button. The{" "}
      <Link to="/projects/the-big-bad-wolf">Big Bad Wolf</Link> concept runs in
      English and Greek, with tags that tell search engines which version to
      show.
    </p>

    <h2>Trust</h2>
    <p>
      Use real photos of your food and your place. Stock photos are easy to
      spot, and people want to see what will actually arrive at the table. Then
      answer the small questions that decide a visit: is there parking, are
      dogs welcome, is it good for children, is there step-free access. Each
      one you answer is one less reason to pick somewhere else.
    </p>

    <h2>Score your website</h2>
    <p>
      Open your website on your phone and tick off what it already has.
    </p>
    <Checklist
      id="restaurant-website"
      title="Restaurant website checklist"
      groups={groups}
      verdicts={verdicts}
    />
    <p>
      Missing a few? Most of these take minutes once the website is built well:
      changing hours, adding a dish, marking it vegan. If your current site
      makes those changes hard, that’s the real problem to fix.
    </p>
    <p>
      If you’d like a website that ticks every box,{" "}
      <Link to="/services">here’s what I build</Link>.
    </p>
  </>
);

export default RestaurantWebsiteChecklist;
