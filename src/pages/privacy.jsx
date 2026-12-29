import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta, breadcrumb } from '@/hooks/usePageMeta';
import { DO_NOT_SHARE_KEY } from '@/lib/analytics';

const EMAIL = 'support@disruptorsmedia.com';
const PHONE_DISPLAY = '(435) 264-8667';
const PHONE_HREF = 'tel:+14352648667';
const PRIVACY_MAIL = `mailto:${EMAIL}?subject=${encodeURIComponent('Privacy request')}`;
const OPT_OUT_MAIL = `mailto:${EMAIL}?subject=${encodeURIComponent('Do Not Sell or Share My Personal Information')}`;

const TOC = [
  ['who-we-are', 'Who we are'],
  ['information-we-collect', 'Information we collect'],
  ['how-we-use-information', 'How we use information'],
  ['legal-bases', 'Legal bases'],
  ['cookies-and-tracking', 'Cookies and tracking'],
  ['meta-advertising', 'Meta paid advertising'],
  ['google-and-analytics', 'Google and other measurement'],
  ['how-we-share', 'How we share information'],
  ['your-privacy-choices', 'Do Not Sell or Share'],
  ['sms-and-phone', 'Texts and phone calls'],
  ['email', 'Email'],
  ['us-state-privacy-rights', 'U.S. state privacy rights'],
  ['europe-and-uk', 'Europe and the United Kingdom'],
  ['retention', 'How long we keep information'],
  ['security', 'Security'],
  ['international-transfers', 'International transfers'],
  ['children', "Children's privacy"],
  ['third-party-links', 'Third-party links'],
  ['changes', 'Changes to this policy'],
  ['contact', 'Contact us'],
];

function DoNotShareControl() {
  const [status, setStatus] = useState('ready');

  useEffect(() => {
    let saved = false;
    let gpc = false;
    try {
      saved = window.localStorage.getItem(DO_NOT_SHARE_KEY) === '1';
    } catch {
      saved = false;
    }
    gpc = window.navigator.globalPrivacyControl === true;
    if (saved) setStatus('saved');
    else if (gpc) setStatus('gpc');
  }, []);

  const optOut = () => {
    try {
      window.localStorage.setItem(DO_NOT_SHARE_KEY, '1');
    } catch {
      setStatus('blocked');
      return;
    }
    window.location.reload();
  };

  return (
    <div className="not-prose my-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6">
      <p className="mb-2 text-sm font-semibold text-[#fafafa]">Your privacy choices on this browser</p>
      {status === 'saved' && (
        <p className="mb-4 text-sm text-white/75">
          Your opt-out is saved on this browser. The Meta Pixel and Google Analytics stay off when you visit this site here.
        </p>
      )}
      {status === 'gpc' && (
        <p className="mb-4 text-sm text-white/75">
          Your browser is sending a Global Privacy Control signal. We treat that as an opt-out of sale and sharing, so the Meta Pixel and Google Analytics stay off on this browser. You can also save an opt-out on this device in case that signal is turned off later.
        </p>
      )}
      {status === 'blocked' && (
        <p className="mb-4 text-sm text-white/75">
          This browser blocked site storage, so the on-page opt-out could not be saved. Email us and we will process the request, and you can use the Meta and industry opt-out tools below.
        </p>
      )}
      {(status === 'ready' || status === 'gpc' || status === 'blocked') && (
        <button
          type="button"
          onClick={optOut}
          className="inline-flex min-h-[44px] items-center justify-center rounded-[3px] bg-[#BF953F] px-5 py-2.5 text-sm font-semibold text-[#0b0b0c] hover:bg-[#AA771C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCF6BA]"
        >
          Opt out of sale or sharing
        </button>
      )}
      {status === 'saved' && (
        <p className="text-sm font-semibold text-[#fafafa]">Opt-out saved on this browser.</p>
      )}
      <p className="mt-4 text-sm text-white/65">
        This control covers tags we load on disruptorsmedia.com. It does not delete information a provider already received, and it does not control cookies set inside an embedded booking calendar or video. For those, use the provider&apos;s own settings, or email{' '}
        <a className="text-[#BF953F] underline underline-offset-2 hover:text-[#FCF6BA]" href={OPT_OUT_MAIL}>{EMAIL}</a>.
      </p>
    </div>
  );
}

export default function Privacy() {
  usePageMeta({
    title: 'Privacy Policy | Disruptors Media',
    description: 'How Disruptors Media LLC collects, uses, and shares personal information, including Meta advertising, texts, and your privacy choices.',
    path: '/privacy',
    jsonLd: breadcrumb('Privacy Policy', '/privacy'),
  });

  return (
    <div className="bg-[#080a0d] py-20 text-[#fafafa] sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 sm:p-12">
          <h1 className="mb-8 text-4xl font-bold text-[#fafafa]">Privacy Policy</h1>
          <div className="legal-doc max-w-none">
            <p><strong>Effective date: January 1, 2027</strong></p>
            <p><strong>Last updated: 01/01/2027</strong></p>

            <p>
              This policy explains what Disruptors Media LLC does with personal information when you use disruptorsmedia.com, contact us, book time with us, or use a signed-in tool on the site. It also explains the choices you have, including how to opt out of the advertising measurement described below.
            </p>

            <nav aria-label="On this page">
              <h2>On this page</h2>
              <ul>
                {TOC.map(([id, label]) => (
                  <li key={id}><a href={`#${id}`}>{label}</a></li>
                ))}
              </ul>
            </nav>

            <h2 id="who-we-are">Who we are</h2>
            <p>
              The business responsible for personal information described in this policy is Disruptors Media LLC, a marketing and advertising agency in Utah. In this policy, &quot;we,&quot; &quot;us,&quot; and &quot;our&quot; mean Disruptors Media LLC.
            </p>
            <p>
              Disruptors Media LLC<br />
              650 N Main St<br />
              North Salt Lake, UT 84054<br />
              United States
            </p>
            <p>
              Email: <a href={PRIVACY_MAIL}>{EMAIL}</a><br />
              Phone: <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
            </p>
            <p>
              The website is <a href="https://disruptorsmedia.com">disruptorsmedia.com</a>. If you hire us, the contract for that work is a separate client agreement. This policy still describes how the website and our advertising measurement work.
            </p>

            <h2 id="information-we-collect">Information we collect</h2>
            <p>We collect information you give us, information collected automatically from the site, and information from a few other companies that help us run the site or that you choose to sign in with.</p>

            <h3>Information you provide</h3>
            <ul>
              <li>
                <strong>Booking a strategy session.</strong> The booking calendar on pages such as the strategy-session page and the billboard page is an embedded form from our customer system, GoHighLevel (the calendar is served by LeadConnector). You enter your details there. We typically receive your name, email address, phone number, and the time you book, plus anything else you type into that form. We cannot see keystrokes inside the frame until the booking is submitted to that system.
              </li>
              <li>
                <strong>Marketing audit.</strong> The free marketing audit asks about a business: its name, website, industry, revenue and budget ranges, current marketing, goals, and challenges. That form does not ask for your email address or phone number. A completed audit can be recorded as a lead in our advertising measurement, using the page and form name, not the answers themselves.
              </li>
              <li>
                <strong>Other site tools.</strong> Some tools ask for a website address so they can review that site. Event and kiosk check-in pages, when they are in use, ask for a name and contact details and, if you check the box, permission to text you about the event and a short follow-up.
              </li>
              <li>
                <strong>Accounts.</strong> Signed-in tools (such as the content writer, keyword research, business brain, and carousel tools) use an account. You can register with an email address and password, or with Google. If you use Google, Google shares the basic profile information that sign-in provides, such as your name and email address. We store what you type into those tools so they can run.
              </li>
              <li>
                <strong>Messages.</strong> If you email or call us, we keep the content of that conversation and your contact details so we can reply and keep a record.
              </li>
              <li>
                <strong>Newsletter and waitlist fields.</strong> The site includes an email field in the footer and, in places, a waitlist form. Those fields are on the page. As of this policy, submitting them in the browser does not send the address to a mailing platform. If we connect them later, we will use the address only as described in the email section of the policy then in effect.
              </li>
            </ul>

            <h3>Information collected automatically</h3>
            <p>When you use the site, the browser and our providers collect technical information, including:</p>
            <ul>
              <li>IP address, general location derived from it, browser type, device type, operating system, and language;</li>
              <li>pages you open, referring pages, and the date and time of the visit;</li>
              <li>cookie identifiers and similar IDs set by the Meta Pixel and, when it is turned on, Google Analytics;</li>
              <li>a lead or page event after certain actions, such as opening the booking calendar or finishing a marketing audit.</li>
            </ul>
            <p>
              We also store a small amount of information in your browser so the site can work. That includes a sign-in session if you have an account, a record of whether you closed the homepage billboard offer (so it does not appear on every visit), a version check so a new release can reload cleanly, and the opt-out flag described below if you set it. A service worker may cache site files on your device so pages load faster. That cache is not used to build an advertising profile.
            </p>

            <h3>Information from other companies</h3>
            <ul>
              <li><strong>Google,</strong> if you choose &quot;Continue with Google&quot; on a signed-in tool.</li>
              <li><strong>Meta,</strong> which receives the events described in the Meta section and may return aggregated reporting about our ads.</li>
              <li><strong>GoHighLevel,</strong> which holds booking records created in the calendar.</li>
              <li><strong>DataForSEO,</strong> when someone uses the keyword tool. The words they search are sent to that provider so it can return search data.</li>
            </ul>
            <p>
              We do not buy consumer lists to fill this website, and we do not ask you to log in with Facebook, Instagram, X, or LinkedIn. Links to our social profiles leave our site and are governed by those companies.
            </p>

            <h2 id="how-we-use-information">How we use information</h2>
            <p>We use personal information to:</p>
            <ul>
              <li>answer you, book and host appointments, and provide the marketing services a client hires us for;</li>
              <li>run the website, remember a sign-in, and keep the site secure;</li>
              <li>measure which pages and offers are used, and understand whether advertising brought someone to the site;</li>
              <li>show and measure our own ads on Meta (Facebook and Instagram) and, when we use them, other ad systems, including audiences built from site visits;</li>
              <li>send texts or emails you agreed to receive, and send messages that are part of a booking or an account;</li>
              <li>run signed-in tools you ask us to run;</li>
              <li>keep records we need for taxes, disputes, carrier rules for texting, and other legal duties;</li>
              <li>detect abuse and enforce our <Link to="/terms">Terms and Conditions</Link>.</li>
            </ul>
            <p>
              We do not use this information to make decisions that produce legal or similarly significant effects about you solely by automated means.
            </p>

            <h2 id="legal-bases">Legal bases</h2>
            <p>
              If a privacy law that applies to you requires a legal basis, we rely on the following. Several can apply to the same activity.
            </p>
            <ul>
              <li><strong>Contract, or steps you ask for before a contract.</strong> Booking a conversation, creating an account, and doing the work a client agreement describes.</li>
              <li><strong>Consent.</strong> Text messages, marketing email where consent is required, and cookies or advertising tags where the law says we must ask first. You can withdraw consent as described in this policy. Withdrawing consent does not affect processing that already happened.</li>
              <li><strong>Legitimate interests.</strong> Keeping the site secure, understanding how it is used, measuring our own advertising, and telling people who have contacted us about related services. We balance those interests against your rights, and you can opt out of sale, sharing, and targeted advertising.</li>
              <li><strong>Legal obligation.</strong> Keeping records the law or a carrier requires, and responding to a valid legal request.</li>
            </ul>

            <h2 id="cookies-and-tracking">Cookies and tracking</h2>
            <p>
              Cookies are small text files a site or a provider stores on your device. We also use local storage in the browser for the purposes above. This site does not show a separate cookie pop-up. The tags below load when you open the site unless your browser sends Global Privacy Control or you have already opted out on that browser.
            </p>
            <ul>
              <li>
                <strong>Necessary storage.</strong> Sign-in, security, load balancing and hosting logs, the version check, and your saved privacy choice. The site is hosted on Cloudflare, which processes IP addresses and request data to deliver and protect the site.
              </li>
              <li>
                <strong>Advertising and measurement.</strong> The Meta Pixel, and Google Analytics 4 when that tag is enabled for a build of the site. These can recognize a browser across visits and help us see which ads and pages lead to a booking or a completed form.
              </li>
              <li>
                <strong>Embedded services.</strong> If you open the booking calendar, GoHighLevel may set its own cookies inside that frame. If you play a YouTube video embedded on a page, YouTube may set cookies and collect viewing data under Google&apos;s policies.
              </li>
            </ul>
            <p>
              You can block or delete cookies in your browser. If you block storage entirely, sign-in and the on-page opt-out may not work. Browser controls and the choices in the next sections work together. They do not all do the same job.
            </p>

            <h2 id="meta-advertising">Meta paid advertising</h2>
            <p>
              We use Meta paid advertising. That means we run ads on Facebook and Instagram, and we use Meta technologies to measure and improve those ads.
            </p>
            <p>On this website that includes:</p>
            <ul>
              <li>
                <strong>The Meta Pixel.</strong> A script from Meta (connect.facebook.net) that sends Meta a page view when you load the site, a content view when you open the booking calendar, and a lead event when a measured form succeeds. The lead event includes a form name and an event ID. It is not the text you typed into the form.
              </li>
              <li>
                <strong>The Conversions API.</strong> Meta&apos;s server-side tool for sending matching conversion events. The site creates an event ID so a browser event and a server event can be recognized as the same action and not counted twice. We may send those server events ourselves or through GoHighLevel. Use of the Conversions API can include the same kinds of event data as the Pixel, and match keys Meta supports, such as a hashed email or phone number when we have one.
              </li>
              <li>
                <strong>Custom audiences and lookalike audiences.</strong> Meta can build an audience of people who visited the site or took an action on it. We may also create a custom audience from customer information we are allowed to use, such as a list of emails or phone numbers, to reach those people or to exclude them. A lookalike audience is a group Meta identifies as similar to a custom audience. We use these audiences to advertise our own services and our clients&apos; campaigns that we operate, under the rules of the account that runs the ads.
              </li>
            </ul>
            <p>
              Information shared with Meta through these tools can include your IP address, browser and device data, cookie identifiers, the pages and events above, and, when a matching event includes them, hashed contact details. Meta uses that information under its own terms, including to provide ad measurement and to improve its advertising systems. Meta&apos;s explanation of its data use is in the <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">Meta Privacy Policy</a>.
            </p>
            <p>You can limit this in several ways:</p>
            <ul>
              <li>Use <strong>Your privacy choices</strong> below. That turns the Pixel off on later visits from this browser, and we treat it as an opt-out of sale and sharing.</li>
              <li>Turn on <strong>Global Privacy Control</strong> in a browser that offers it. We treat that signal as an opt-out of sale and sharing for this site.</li>
              <li>Adjust ads in your Facebook and Instagram settings, including ad topics and advertisers. Meta describes those controls at <a href="https://www.facebook.com/settings?tab=ads" target="_blank" rel="noopener noreferrer">Facebook ad preferences</a> and in the Instagram app.</li>
              <li>Use the industry opt-out pages: the <a href="https://optout.aboutads.info/" target="_blank" rel="noopener noreferrer">Digital Advertising Alliance</a>, the <a href="https://optout.networkadvertising.org/" target="_blank" rel="noopener noreferrer">Network Advertising Initiative</a>, and <a href="https://youradchoices.com/" target="_blank" rel="noopener noreferrer">YourAdChoices</a>. Those pages control participating companies&apos; interest-based ads in that browser. They do not delete information we hold, and a mobile app may need its own limit-ad-tracking setting.</li>
            </ul>
            <p>
              Client ad accounts that we manage are also subject to Meta&apos;s and Google&apos;s platform terms. Those accounts are covered by the client agreement and by our <Link to="/terms">Terms and Conditions</Link>.
            </p>

            <h2 id="google-and-analytics">Google and other measurement</h2>
            <p>
              We use Google Analytics 4 when a measurement ID is configured for the site. The tag is Google&apos;s gtag.js library. It records page views and events such as button clicks and completed lead actions, so we can see how the site is used. Google Analytics may set its own cookies and receive your IP address, browser data, and the pages you open. Google&apos;s description is in the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>. The same opt-out and Global Privacy Control signal that stop the Meta Pixel also stop this tag.
            </p>
            <p>
              The website code does not include a Google Tag Manager container, a Google Ads conversion tag, or pixels for TikTok, LinkedIn, Microsoft, Pinterest, Hotjar, or similar products. If we add one, we will update this policy. We did not find a live chat widget on the site.
            </p>
            <p>
              Embedded YouTube videos are loaded from YouTube when a page includes one, including on the podcast and some project pages. Playing a video is governed by Google and YouTube.
            </p>

            <h2 id="how-we-share">How we share information</h2>
            <p>We share personal information with these kinds of recipients:</p>
            <ul>
              <li>
                <strong>Service providers</strong> that process information for us and under our instructions. They include GoHighLevel / LeadConnector (booking calendar, customer records, and messages that system sends), Supabase (accounts, database, and file storage), Cloudflare (hosting and security), Cloudinary and Supabase Storage (images and video delivered to your browser), DataForSEO (keyword lookups you start in the keyword tool), and the email or texting tools that deliver a message you asked for or agreed to. Providers receive only what they need for that job.
              </li>
              <li>
                <strong>Advertising and analytics partners,</strong> mainly Meta and Google, as described above. Under California law, sharing identifiers for cross-context behavioral advertising can be a &quot;share,&quot; and in some cases a &quot;sale,&quot; even when no money changes hands. See Your privacy choices.
              </li>
              <li>
                <strong>Professional advisers and authorities,</strong> when we need advice or when the law, a court, or a government request requires it, or when disclosure is needed to protect the rights, property, or safety of our users, the public, or us.
              </li>
              <li>
                <strong>A buyer or successor,</strong> if we sell or transfer the business or a substantial part of its assets. We will require the recipient to honor this policy or tell you about a new one.
              </li>
            </ul>
            <p>
              We do not sell personal information for money. We do not share mobile opt-in data or consent records with third parties or affiliates for their own marketing. A vendor that sends a text or email on our behalf may receive the phone number or email address only to deliver that message. We also do not share visitor information with affiliates for their own marketing.
            </p>

            <h2 id="your-privacy-choices" className="scroll-mt-36">Do Not Sell or Share My Personal Information</h2>
            <p>
              This section is the site&apos;s Do Not Sell or Share notice. Older links that pointed at a separate opt-out URL now land here. You can opt out of the sale or sharing of personal information for cross-context behavioral advertising, and out of targeted advertising, as follows.
            </p>
            <ul>
              <li>
                <strong>On this browser.</strong> Use the button below. We store your choice in local storage under the name &quot;{DO_NOT_SHARE_KEY}&quot; and reload the page. After that, this browser does not load the Meta Pixel or Google Analytics. Cookies those companies already set remain until you clear them.
              </li>
              <li>
                <strong>Global Privacy Control.</strong> If your browser sends Global Privacy Control, we treat it as a request to opt out of sale and sharing. The Pixel and Google Analytics do not load while that signal is on. We read the signal in the browser. A private signal sent only as a network header, with JavaScript turned off, is not visible to the page script.
              </li>
              <li>
                <strong>By email.</strong> Send a request to <a href={OPT_OUT_MAIL}>{EMAIL}</a> with the subject &quot;Do Not Sell or Share My Personal Information.&quot; Include the email address or phone number you want us to apply the opt-out to, so we can find booking or account records. We will stop using that information for cross-context advertising and audience uploads, subject to the verification steps in the state rights section. We may deny a request that we cannot match to a person, and we will tell you if we do.
              </li>
            </ul>
            <DoNotShareControl />
            <p>
              The opt-out does not stop a message you asked us to send, such as an appointment confirmation, and it does not close an account. You can still ask us to delete information under the rights below.
            </p>
            <p>
              There is no separate consent-management vendor on the site. The button, Global Privacy Control, your browser settings, and an email to us are the mechanisms we provide.
            </p>

            <h2 id="sms-and-phone">Texts and phone calls</h2>
            <p>
              If you give us a phone number, we may call or text you about the request you made, such as a booked appointment. We send marketing or follow-up texts only if you agree. On an event check-in, the agreement is the checkbox that says you agree to receive reminders and a short feedback message. Booking and customer messages may also be sent through GoHighLevel.
            </p>
            <p>When you opt in to texts from Disruptors Media:</p>
            <ul>
              <li>You authorize Disruptors Media LLC to send recurring informational and, if the opt-in says so, marketing text messages to the number you provide. Consent is not a condition of buying anything.</li>
              <li>Message frequency varies. Message and data rates may apply.</li>
              <li>Reply <strong>STOP</strong> to cancel. Reply <strong>HELP</strong> for help, or contact us at {PHONE_DISPLAY} or {EMAIL}.</li>
              <li>Carriers are not liable for delayed or undelivered messages.</li>
              <li>We keep a record of your consent and of STOP requests, as carriers and the Telephone Consumer Protection Act framework require.</li>
              <li>Mobile information, including your opt-in, will not be shared with third parties or affiliates for their marketing or promotional purposes. We may share it with vendors who help us deliver the messages, such as our CRM and texting platform, only so they can send them.</li>
            </ul>
            <p>
              If you call the phone number on the site, normal caller-ID and phone records are created by the phone network. We use those records to return the call and to run the business.
            </p>

            <h2 id="email">Email</h2>
            <p>
              We follow the CAN-SPAM Act for commercial email. A marketing email will identify it as an advertisement where the law requires that, will include our business name and postal address, and will include a working way to unsubscribe. We honor unsubscribe requests promptly and, in any case, within the time the law allows (ten business days under CAN-SPAM). After you unsubscribe, we may still send transactional messages about a booking, an account, or a service you asked for.
            </p>
            <p>
              Please do not treat a footer or waitlist field as a confirmed subscription until you receive a message that says you are on a list. Those fields are not connected to a mailing platform in the current site.
            </p>

            <h2 id="us-state-privacy-rights">U.S. state privacy rights</h2>
            <p>
              Depending on where you live, state privacy laws may give you rights over personal information we hold. Those laws include the California Consumer Privacy Act as amended by the CPRA, the Utah Consumer Privacy Act, and the consumer privacy laws of Colorado, Virginia, Connecticut, Texas, Oregon, and other states that have adopted similar rights. We apply the rights below to people those laws cover. Some rights depend on the state and on whether we meet that state&apos;s size or data thresholds. Sending a request does not expand a right the law does not give you, and we will tell you if a request is one we cannot complete.
            </p>
            <p>Those rights generally include:</p>
            <ul>
              <li><strong>Access / know.</strong> Ask whether we process personal information about you and for a copy of the categories and specific pieces we have, including the categories of sources and recipients.</li>
              <li><strong>Correction.</strong> Ask us to correct inaccurate personal information.</li>
              <li><strong>Deletion.</strong> Ask us to delete personal information you provided or that we collected, subject to exceptions such as completing a transaction, security, and legal retention.</li>
              <li><strong>Portability.</strong> Ask for a copy in a readily usable format so you can move it, where the law provides that right.</li>
              <li><strong>Opt out.</strong> Opt out of sale, sharing, and targeted advertising, as described in Your privacy choices. We do not use personal information for profiling that produces legal or similarly significant effects.</li>
              <li><strong>Appeal.</strong> If we deny a request, reply to that decision and ask us to reconsider. We will respond within the time the applicable law requires and, where required, tell you how to contact your state attorney general.</li>
              <li><strong>Non-discrimination.</strong> We will not deny you the website, charge a different price, or provide a lower level of service because you exercised a privacy right. If we cannot finish a booking or run a tool without information you asked us to delete, we will say so.</li>
            </ul>
            <p>
              <strong>Authorized agents.</strong> Where your state allows it, an agent may submit a request for you. We will ask for proof of the agent&apos;s authority, such as a signed permission, and we may still contact you to confirm the request.
            </p>
            <p>
              <strong>Verification.</strong> We will take steps to confirm that a request comes from you, or from an authorized agent. We may ask for your name, email address, phone number, or a detail of a recent booking or account. We will use the information you send only to verify and complete the request.
            </p>
            <p>
              <strong>California.</strong> In the last 12 months, the categories of personal information this site collects are identifiers (name, email, phone, IP address, cookie IDs), commercial or business information you submit in a form, internet activity on our site, professional information you choose to give (company and role), and inferences drawn by advertising platforms from site events, such as an audience. We do not knowingly collect sensitive personal information to infer characteristics, and we do not use or disclose sensitive personal information for purposes that California treats as a separate right to limit. California residents may also request the categories of third parties to whom we disclose personal information. We do not offer financial incentives for personal information.
            </p>
            <p>
              Send requests to <a href={PRIVACY_MAIL}>{EMAIL}</a>. We will respond within the time your state law requires, generally 45 days, with one extension when the law allows it and we tell you why. If we need the extension, we will explain the reason before the first deadline.
            </p>

            <h2 id="europe-and-uk">Europe and the United Kingdom</h2>
            <p>
              If the GDPR or the UK GDPR applies to our processing of your information (for example because you are in the European Economic Area, the United Kingdom, or Switzerland and the processing is covered by those laws), you have the right to access your information, correct it, delete it, restrict processing, object to processing based on legitimate interests, and receive certain information in a portable format. Where we rely on consent, you may withdraw it at any time.
            </p>
            <p>
              You may also lodge a complaint with a supervisory authority. In the United Kingdom, that is the Information Commissioner&apos;s Office. In the EEA, it is the authority in your country of residence, place of work, or the place of an alleged infringement. We ask that you contact us first so we can try to resolve the issue.
            </p>
            <p>
              We are established in the United States. We have not appointed a European representative or a data protection officer. Contact {EMAIL} for privacy requests from these regions.
            </p>

            <h2 id="retention">How long we keep information</h2>
            <p>We keep personal information only as long as we need it for the purposes in this policy, including legal, tax, and carrier recordkeeping.</p>
            <ul>
              <li><strong>Inquiries and bookings</strong> are kept for the conversation and for a reasonable period afterward so we can follow up, keep a business record, and handle a dispute.</li>
              <li><strong>Account information and content you store in a tool</strong> are kept while the account is open. You may ask us to delete the account.</li>
              <li><strong>Advertising and analytics data</strong> are kept according to the settings of those tools and our reporting needs. The browser opt-out stops new collection from that browser. It does not shorten Meta&apos;s or Google&apos;s own retention.</li>
              <li><strong>Text-message consent and opt-out records</strong> are kept as long as the texting program needs them and as long as carriers and law require proof of consent or of a STOP request.</li>
              <li><strong>Server and security logs</strong> are kept for a limited operational period unless we need a longer copy to investigate abuse.</li>
            </ul>
            <p>When we no longer need information, we delete it or de-identify it.</p>

            <h2 id="security">Security</h2>
            <p>
              We use reasonable administrative and technical safeguards designed to protect personal information, including HTTPS, access controls on our systems, and a hosted database with authentication for accounts. No website, email, or storage system is perfectly secure. Please use a unique password for your account and email us if you believe your account has been accessed without permission.
            </p>

            <h2 id="international-transfers">International transfers</h2>
            <p>
              We are in the United States, and our providers may process information in the United States and in other countries where they operate. Those countries may not provide the same privacy protections as the country where you live. If you use the site from outside the United States, you understand that your information will be processed in the United States. Where a law that applies to you requires a specific transfer tool, contact us and we will describe the mechanism that applies to that processing.
            </p>

            <h2 id="children">Children&apos;s privacy</h2>
            <p>
              The site is aimed at businesses and adults. It is not directed to children under 13, and we do not knowingly collect personal information from children under 13. In line with the Children&apos;s Online Privacy Protection Act, if we learn that we have collected personal information from a child under 13, we will delete it. We also do not sell or share the personal information of anyone we know to be under 16. If you are a parent or guardian and you believe a child has provided personal information to us, email {EMAIL} and we will delete it.
            </p>

            <h2 id="third-party-links">Third-party links</h2>
            <p>
              The site links to other websites and embeds the booking calendar and YouTube videos. Those companies have their own privacy policies. A link or an embed is not an endorsement of that company&apos;s practices. Read their policies before you submit information to them.
            </p>

            <h2 id="changes">Changes to this policy</h2>
            <p>
              We will post changes on this page and update the date at the top. If a change materially affects how we use information we already have, we will take any additional step the law requires, such as a notice on the site or an email when we have your email address and the law says we must send one. Please review this page from time to time. The date above is the effective date of this version.
            </p>

            <h2 id="contact">Contact us</h2>
            <p>Questions, privacy requests, and opt-out emails go to:</p>
            <p>
              Disruptors Media LLC<br />
              650 N Main St<br />
              North Salt Lake, UT 84054<br />
              Email: <a href={PRIVACY_MAIL}>{EMAIL}</a><br />
              Phone: <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
            </p>
            <p>
              The terms that govern use of the site are in our <Link to="/terms">Terms and Conditions</Link>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
