import { Link } from "react-router-dom";
import CodeBlock from "../components/CodeBlock";
import config from "./snippets/wa-config.txt?raw";
import menu from "./snippets/wa-menu.txt?raw";
import message from "./snippets/wa-message.txt?raw";
import open from "./snippets/wa-open.txt?raw";
import slots from "./snippets/wa-slots.txt?raw";

const WhatsAppOrdering = () => (
  <>
    <p>
      Plenty of small restaurants already take orders on WhatsApp. A customer
      messages the shop, the owner replies, and the order goes to the kitchen.
      The weak spot is usually the first message: dishes typed from memory, a
      missing address, and a few rounds of follow-up questions before anyone
      starts cooking.
    </p>
    <p>
      For a concept site I built for{" "}
      <Link to="/projects/guido-the-goose">Guido &amp; The Goose</Link>, a
      wood-fired pizzeria in Nicosia, I kept WhatsApp as the ordering channel
      but moved the typing onto the website. Customers build the order from the
      menu, and the site writes the message for them. The site is plain HTML,
      CSS and JavaScript on static hosting: no server, no database and no
      ordering platform taking a cut.
    </p>

    <h2>How it works for the customer</h2>
    <ol>
      <li>
        Tap Add on any pizza or drink. The basket keeps count and saves itself
        in the browser, so a reload doesn’t lose it.
      </li>
      <li>Choose pickup or delivery, then “as soon as possible” or a time slot.</li>
      <li>
        Enter a name and phone number, plus an address and an optional map pin
        for delivery.
      </li>
      <li>
        Press send. WhatsApp opens with the whole order written out, addressed
        to the shop. One more tap sends it.
      </li>
    </ol>
    <p>
      The owner gets a tidy order in the chat they already use with customers,
      and replies there to confirm it.
    </p>

    <h2>One menu, read straight from the page</h2>
    <p>
      The menu is ordinary HTML, which is also what search engines and screen
      readers see. Instead of keeping a second copy of the menu in JavaScript,
      the ordering script reads each dish’s name and price from the page when
      it loads:
    </p>
    <CodeBlock code={menu} label="Reading the menu from the page" />
    <p>
      Change a price in the menu and the basket, the totals and the WhatsApp
      message all follow. Sold-out dishes and the day’s chalkboard specials come
      from a small settings file, covered below.
    </p>

    <h2>Writing the message</h2>
    <p>
      The message is built line by line. WhatsApp shows text between asterisks
      in bold, so the order number, the time and the total stand out in the
      chat:
    </p>
    <CodeBlock code={message} label="Building the WhatsApp order message" />
    <p>
      Lines that don’t apply, like the address on a pickup order, are{" "}
      <code>null</code> and get filtered out, so the message never has empty
      labels. Each order gets a short reference built from the time it was
      placed, so the shop and the customer can refer to it later.
    </p>
    <p>
      The website is in English and Greek, but the message is always written in
      English, so the kitchen reads every order the same way. If the customer
      was browsing in Greek, the message ends with a note saying so, and the
      owner can reply in Greek.
    </p>

    <h2>Opening WhatsApp reliably</h2>
    <p>
      A <code>wa.me</code> link with the message in the <code>text</code>{" "}
      parameter opens the WhatsApp app on phones and WhatsApp Web on desktops:
    </p>
    <CodeBlock code={open} label="Opening the WhatsApp link" />
    <p>
      One detail is easy to miss. If you pass <code>noopener</code> to{" "}
      <code>window.open</code>, it returns <code>null</code> even when the new
      tab opened, so you can’t tell success from a blocked pop-up. Opening
      without it and then clearing <code>window.opener</code> gives the same
      protection and still lets the site fall back to opening WhatsApp in the
      current tab.
    </p>

    <h2>Time slots and pre-orders</h2>
    <p>
      Customers can pick a time, so the list has to respect the kitchen. Slots
      run every 15 minutes, starting from opening time (or now) plus the
      preparation time, and stop at a last-orders cut-off before closing:
    </p>
    <CodeBlock code={slots} label="Working out the time slots" />
    <p>
      When the shop is closed, “as soon as possible” disappears and the basket
      becomes a pre-order for the next opening, marked PRE-ORDER at the top of
      the message. Holidays are a list of dates in the settings file. Opening
      hours that run past midnight are handled by moving the closing time to
      the next day.
    </p>

    <h2>Settings the owner can change</h2>
    <p>
      Everything a restaurant changes from week to week lives in one file, so
      nobody has to touch the ordering code:
    </p>
    <CodeBlock code={config} label="The restaurant’s settings file" />
    <p>
      The full file also covers delivery fees, a notice bar across the top of
      the site and upcoming events. Mark a dish as sold out and it can’t be
      added to the basket, and it’s dropped from any basket it was already in.
    </p>

    <h2>Delivery without lost drivers</h2>
    <p>
      For delivery, customers can share their location or drop a pin on a map.
      The map uses Leaflet and OpenStreetMap and only loads when someone opens
      it. The pin goes into the message as a Google Maps link, which is easier
      for a driver to follow than a typed address, and if the address field is
      empty the site fills it in from the pin.
    </p>
    <p>
      If the shop sets delivery zones, the fee comes from the distance between
      the pin and the shop: the straight-line distance, multiplied by 1.25
      because roads are rarely straight.
    </p>

    <h2>WhatsApp’s October 2026 pricing change</h2>
    <p>
      On 1 October 2026, Meta{" "}
      <a href="https://developers.facebook.com/docs/whatsapp/pricing/" target="_blank" rel="noopener noreferrer">
        started charging again
      </a>{" "}
      for two kinds of WhatsApp Business Platform messages that had been free:
      replies to customers beyond the first 1,000 a month per number, and
      order updates sent within 24 hours of the customer’s last message.
      Ordering tools that send automatic confirmations and “your order is on
      its way” updates through the platform now pay for each one, on top of
      their own subscription.
    </p>
    <p>
      This setup doesn’t use the platform at all. The customer sends the order
      from their own WhatsApp, and the shop replies by hand from its phone.
      Meta doesn’t charge for messages customers send to businesses, and the
      platform pricing covers its business API, not the WhatsApp Business app
      on a phone. So the change adds nothing to the cost of ordering this way.
      What you give up is automation: someone at the shop answers each order
      by hand.
    </p>

    <h2>The trade-offs</h2>
    <ul>
      <li>
        The customer still has to press send in WhatsApp. If they don’t, there’s
        no order, and the site can’t know.
      </li>
      <li>
        There’s no online payment. The message states how the customer will
        pay, and they pay the shop directly.
      </li>
      <li>
        Orders live in the shop’s WhatsApp, not a database, so there are no
        sales reports unless the owner keeps them.
      </li>
      <li>
        Prices come from the page, so a stale menu means a stale price. Keeping
        the menu current matters more than usual.
      </li>
    </ul>
    <p>
      For a small restaurant that already runs on WhatsApp, those are fair
      trades for no monthly fees, no commission and no server to maintain. When
      order volume or online payments call for more, the same menu and basket
      can move onto a proper backend.
    </p>
    <p>
      You can try the whole flow on the{" "}
      <a href="https://guidoandthegoose.netlify.app/" target="_blank" rel="noopener noreferrer">
        live Guido &amp; The Goose concept
      </a>
      , and the <Link to="/projects/guido-the-goose">case study</Link> covers the
      rest of the site. If your restaurant takes orders on WhatsApp and you’d
      like this on your website, <Link to="/services">here’s what I build</Link>.
    </p>
  </>
);

export default WhatsAppOrdering;
