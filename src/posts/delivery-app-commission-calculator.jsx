import { Link } from "react-router-dom";
import CommissionCalculator from "../components/CommissionCalculator";

const ext = { target: "_blank", rel: "noopener noreferrer" };

const DeliveryAppCommission = () => (
  <>
    <p>
      Thirty percent sounds like a number on a contract. It feels different
      when you write it per order, and very different per year. This is a short
      guide to what delivery apps charge, a calculator for what that costs your
      restaurant, and which orders are worth moving to your own website.
    </p>

    <h2>What Uber Eats charges a UK restaurant</h2>
    <p>
      Uber Eats publishes its UK rates on its{" "}
      <a href="https://merchants.ubereats.com/gb/en/pricing/" {...ext}>
        merchant pricing page
      </a>
      . As of 15 December 2026, it listed:
    </p>
    <ul>
      <li>
        <strong>30% of each order</strong> when Uber’s couriers deliver it. The
        page lists 33% for Uber One members.
      </li>
      <li>
        <strong>13%</strong> when you deliver the order yourself, and 13% for
        pickup orders.
      </li>
      <li>
        <strong>£650 as a one-off activation fee</strong>, which covers a tablet,
        a printer, menu setup and professional photos, among other things.
      </li>
    </ul>
    <p>
      All of those are before VAT. Deliveroo and Just Eat rates depend on the
      agreement you sign, so for those, use the figure in your own contract.
    </p>

    <h2>Work out what it costs you</h2>
    <p>
      Put in your own numbers. The calculator starts with a £25 average order,
      100 app orders a week and Uber Eats’ 30% delivery rate.
    </p>
    <CommissionCalculator />

    <h2>A worked example</h2>
    <p>
      With those starting numbers, the app keeps £7.50 of every £25 order. At
      100 orders a week, that’s £750 a week and £39,000 a year, before VAT.
    </p>
    <p>
      Pickup orders through the app cost less, but they’re the ones that sting:
      at 13%, a customer who walks into your restaurant to collect their food
      still costs you £3.25 per £25 order. At 100 pickup orders a week, that’s
      £16,900 a year for customers who came to your door anyway.
    </p>

    <h2>Why restaurants still use the apps</h2>
    <p>
      The apps aren’t the enemy, and for most restaurants leaving them isn’t
      the answer. They bring you people who have never heard of you, they supply
      couriers you don’t have to employ, and they put your restaurant where
      hungry people already scroll. For a new customer, a commission can be a
      fair price for being found.
    </p>
    <p>
      The cost makes less sense for people who already know you: the regular
      who orders the same thing every Friday, the office down the street, the
      customer who picks up in person. They’d order from you directly if it
      were as easy as opening the app. Usually it isn’t, because the
      restaurant’s own website has a PDF menu and a phone number.
    </p>

    <h2>Which orders to move, and how</h2>
    <ul>
      <li>
        <strong>Pickup orders first.</strong> They need no courier, so the app
        adds the least for the most commission. Give people a way to order
        ahead on your own website.
      </li>
      <li>
        <strong>Then your regulars.</strong> Put your own ordering link wherever
        regulars look for you: your Google Business Profile, your Instagram bio,
        your receipts and your shop window.
      </li>
      <li>
        <strong>Keep the apps for discovery.</strong> New customers will keep
        finding you there. The aim is that once they love your food, the second
        order comes to you.
      </li>
    </ul>
    <p>
      Your own ordering doesn’t need an ordering platform either. For the{" "}
      <Link to="/projects/guido-the-goose">Guido &amp; The Goose</Link> concept,
      customers build their order from the menu on the website, and it arrives
      in the restaurant’s WhatsApp as a ready-written message, with no
      commission and no monthly fee. I explained{" "}
      <Link to="/writing/whatsapp-ordering-without-a-backend">
        how that WhatsApp ordering works
      </Link>
      , including what it can’t do.
    </p>

    <h2>What ordering direct costs</h2>
    <p>
      Direct orders aren’t free, so be honest with yourself about the numbers.
      Card payments carry processing fees. Someone has to answer the orders.
      Delivery needs a driver, or you can offer pickup only. And unlike an app,
      your website won’t bring in strangers by itself: it works best for
      customers who already know you, which is exactly who you’re paying
      commission on today.
    </p>
    <p>
      For many small restaurants, those costs are still well below 30%. Run
      your own numbers in the calculator above, then decide how much of the
      difference is worth chasing.
    </p>
    <p>
      If you want your own website to take pickup or delivery orders,{" "}
      <Link to="/services">here’s what I build</Link>.
    </p>
  </>
);

export default DeliveryAppCommission;
