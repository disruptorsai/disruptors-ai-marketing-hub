import React from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta, breadcrumb } from '@/hooks/usePageMeta';

const EMAIL = 'support@disruptorsmedia.com';
const PHONE_DISPLAY = '(435) 264-8667';
const PHONE_HREF = 'tel:+14352648667';
const TERMS_MAIL = `mailto:${EMAIL}?subject=${encodeURIComponent('Terms question')}`;

const TOC = [
  ['acceptance', 'Acceptance of these terms'],
  ['eligibility', 'Eligibility'],
  ['services', 'The website and our services'],
  ['client-agreements', 'Client agreements'],
  ['no-guarantee', 'No guarantee of results'],
  ['your-content', 'Your ads, content, and platform rules'],
  ['sms', 'Text-message program'],
  ['accounts', 'Accounts'],
  ['intellectual-property', 'Intellectual property'],
  ['license', 'License to use the site'],
  ['submissions', 'Information you submit'],
  ['acceptable-use', 'Acceptable use'],
  ['third-parties', 'Third-party links and services'],
  ['disclaimers', 'Disclaimers'],
  ['liability', 'Limitation of liability'],
  ['indemnity', 'Indemnification'],
  ['governing-law', 'Governing law and venue'],
  ['disputes', 'Dispute resolution'],
  ['termination', 'Termination'],
  ['changes', 'Changes'],
  ['general', 'Other terms'],
  ['contact', 'Contact'],
];

export default function Terms() {
  usePageMeta({
    title: 'Terms and Conditions | Disruptors Media',
    description: 'Terms and conditions for using the Disruptors Media website and for marketing services, including advertising, text messages, and Utah law.',
    path: '/terms',
    jsonLd: breadcrumb('Terms and Conditions', '/terms'),
  });

  return (
    <div className="py-20 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#111111]/10 rounded-3xl p-8 sm:p-12 shadow-lg">
          <h1 className="text-4xl font-bold mb-8">Terms and Conditions</h1>
          <div className="prose prose-lg max-w-none text-gray-700 prose-headings:text-gray-900 prose-headings:scroll-mt-36 prose-a:text-indigo-600 hover:prose-a:text-indigo-800">
            <p><strong>Effective date: December 8, 2026</strong></p>
            <p><strong>Last updated: 01/01/2027</strong></p>

            <p>
              These Terms and Conditions are an agreement between you and Disruptors Media LLC for use of disruptorsmedia.com and for the way our marketing services relate to that website. Please read them with our <Link to="/privacy">Privacy Policy</Link>.
            </p>

            <nav aria-label="On this page">
              <h2>On this page</h2>
              <ul>
                {TOC.map(([id, label]) => (
                  <li key={id}><a href={`#${id}`}>{label}</a></li>
                ))}
              </ul>
            </nav>

            <h2 id="acceptance">Acceptance of these terms</h2>
            <p>
              By using the website, creating an account, booking time with us, or asking us to contact you, you agree to these Terms. If you do not agree, do not use the site. If you use the site for a company, you represent that you can bind that company, and &quot;you&quot; includes the company.
            </p>
            <p>
              In these Terms, &quot;we,&quot; &quot;us,&quot; and &quot;our&quot; mean Disruptors Media LLC. The &quot;site&quot; means disruptorsmedia.com and the pages and tools we operate on it. &quot;Services&quot; means the marketing and advertising work we do for clients, which is governed by a separate client agreement as described below.
            </p>

            <h2 id="eligibility">Eligibility</h2>
            <p>
              The site is a business website. You must be at least 18 years old to create an account, book a strategy session, opt in to text messages, or hire us. We do not direct the site to children under 13. See the children&apos;s section of the <Link to="/privacy">Privacy Policy</Link>.
            </p>
            <p>
              You represent that you are not barred from using the site under U.S. sanctions or export rules, and that you are not located in a country subject to a U.S. embargo or on a U.S. government list of prohibited parties.
            </p>

            <h2 id="services">The website and our services</h2>
            <p>
              Disruptors Media LLC is a marketing and advertising agency. The public site describes services such as marketing strategy, paid advertising, search and local visibility, content, social media, podcasting, CRM and automation, and related systems. Pages, articles, audits, and tools on the site are general information and product demonstrations. They are not a promise to do a particular project and they are not legal, financial, or tax advice.
            </p>
            <p>
              Some tools produce a result from information you type, including an audit or a draft. Output can be incomplete or wrong. You are responsible for reviewing anything you rely on before you publish it or act on it.
            </p>

            <h2 id="client-agreements">Client agreements</h2>
            <p>
              Paid agency work is governed by a separate proposal, statement of work, insertion order, or other client agreement. That agreement covers scope, fees, timing, and ownership of work product for the engagement. If a client agreement and these Terms conflict on the same subject, the client agreement controls for that engagement. These Terms still apply to use of the public website, and they apply to any subject the client agreement does not cover.
            </p>
            <p>
              A booking on the strategy-session calendar is a request for a conversation. It is not a contract for ongoing services and it does not set a fee. Fees are set only in a client agreement or an invoice you accept.
            </p>

            <h2 id="no-guarantee">No guarantee of results</h2>
            <p>
              Advertising, search, and social platforms change their systems without notice. We do not guarantee rankings, traffic, impressions, leads, cost per lead, return on ad spend, revenue, audience growth, or any other result. Examples and case studies describe past work. They are not a promise that you will see the same outcome. Recommendations in an audit or a strategy session are opinions based on the information available at the time.
            </p>

            <h2 id="your-content">Your ads, content, and platform rules</h2>
            <p>
              If we advertise for you, including on Meta (Facebook and Instagram) or Google, you are responsible for the offer, the claims, the landing pages, and the creative you ask us to use. You agree that this material will comply with the law and with the rules of each platform it runs on, including <a href="https://www.facebook.com/policies/ads/" target="_blank" rel="noopener noreferrer">Meta&apos;s Advertising Standards</a> and the advertising policies of Google and any other platform in the campaign. You will give us accurate information about the business and the rights we need to use your name, marks, and content in the work.
            </p>
            <p>
              Meta, Google, and other platforms can reject an ad, limit delivery, require a change, disable a pixel or dataset, or suspend an ad account or a page. They can also change their terms, auction, or targeting tools. Those decisions are outside our control. A rejection or suspension is not a breach of these Terms by us. How a platform decision affects fees, timelines, or a replacement plan is governed by the client agreement.
            </p>
            <p>
              You will not ask us to run ads that are unlawful, deceptive, or that infringe someone else&apos;s rights, and you will pull a claim promptly if we tell you a platform or the law requires it.
            </p>

            <h2 id="sms">Text-message program</h2>
            <p>
              If you opt in to texts from Disruptors Media, you agree to this program as well as the texting section of the <Link to="/privacy">Privacy Policy</Link>.
            </p>
            <ul>
              <li>Program: informational messages about appointments, events, and requests you made, and marketing messages only when the opt-in you accepted says so.</li>
              <li>Consent is not a condition of purchase.</li>
              <li>Message frequency varies based on your request and any program you joined. Message and data rates may apply.</li>
              <li>Reply STOP to cancel. Reply HELP for help. You can also call {PHONE_DISPLAY} or email {EMAIL}.</li>
              <li>Carriers are not liable for delayed or undelivered messages.</li>
              <li>We do not share mobile opt-in data or consent records with third parties or affiliates for their own marketing. Vendors that deliver messages for us, including our CRM, may receive the number only to send the message.</li>
            </ul>
            <p>
              We may suspend texting to a number that is reassigned, that fails, or that replies STOP. You represent that you are the subscriber for the number, or that the subscriber authorized you to opt in.
            </p>

            <h2 id="accounts">Accounts</h2>
            <p>
              Some tools require an account. You can register with email and a password or with Google. You are responsible for the activity on your account and for keeping the password confidential. Tell us promptly at {EMAIL} if you believe the account is being used without your permission. We may refuse, suspend, or close an account that violates these Terms or that we reasonably believe is being misused.
            </p>

            <h2 id="intellectual-property">Intellectual property</h2>
            <p>
              The site, including its design, text, graphics, logos, and the selection and arrangement of content, is owned by Disruptors Media LLC or its licensors. Our name, logo, and other marks are our trademarks. You may not use them without our written permission, except that a client may use materials the client agreement says the client owns or may use.
            </p>
            <p>
              Client deliverables, and who owns them, are set in the client agreement. These Terms do not transfer ownership of a client&apos;s existing marks or of work product a client agreement assigns to the client. They also do not assign our pre-existing tools, templates, and know-how to a client unless the client agreement says so.
            </p>

            <h2 id="license">License to use the site</h2>
            <p>
              We grant you a limited, non-exclusive, revocable license to access the site for your own information and for your internal business evaluation of our services. You may not copy the site for a competing product, scrape it in a way that degrades the service, frame it, or remove proprietary notices. All rights we do not grant expressly are reserved.
            </p>

            <h2 id="submissions">Information you submit</h2>
            <p>
              You keep ownership of information you submit, such as form answers, briefs, and files. You grant us a non-exclusive license to use that information to operate the site, respond to you, provide any services you request, and meet legal duties. You represent that you have the rights needed to give us that information and that it does not violate the law or anyone else&apos;s rights.
            </p>
            <p>
              If you give us feedback about the site, we may use it without obligation to you. Public comments, if a page allows them, can be read by others. Do not submit information you are not willing to have handled as this section describes.
            </p>

            <h2 id="acceptable-use">Acceptable use</h2>
            <p>You agree not to:</p>
            <ul>
              <li>use the site in a way that breaks the law, or to promote an unlawful offer;</li>
              <li>interfere with the site, probe or bypass security, or attempt to access an account or system that is not yours;</li>
              <li>upload malware or send spam through the site;</li>
              <li>misrepresent your identity or your authority to bind a business;</li>
              <li>use the site to collect personal information about other people without a lawful basis;</li>
              <li>overload the site or resell access to a tool except as a client agreement allows.</li>
            </ul>
            <p>We may investigate a violation and cooperate with law enforcement where the law allows or requires it.</p>

            <h2 id="third-parties">Third-party links and services</h2>
            <p>
              The site links to other websites and embeds services we do not control, including the GoHighLevel booking calendar and YouTube videos. Your use of those services is between you and that company and is subject to their terms. We are not responsible for their content, availability, or policies. A link is not an endorsement.
            </p>
            <p>
              Ads we place for clients run on third-party platforms. Those platforms&apos; terms apply to the ad account and to end users who see the ads. We do not control a platform&apos;s decision to approve, reject, or suspend an ad or an account.
            </p>

            <h2 id="disclaimers">Disclaimers</h2>
            <p>
              The site and any free tools, audits, and articles are provided &quot;as is&quot; and &quot;as available.&quot; To the fullest extent the law allows, we disclaim all warranties, whether express, implied, or statutory, including implied warranties of merchantability, fitness for a particular purpose, title, and non-infringement. We do not warrant that the site will be uninterrupted, error-free, or free of harmful components, or that information on it is complete or current.
            </p>
            <p>
              AI-assisted output and automated audits are tools. They can omit facts or state something that is incorrect. You are responsible for checking output before you publish or rely on it.
            </p>
            <p>
              Some states do not allow certain warranty disclaimers. In those states, the disclaimers apply to the fullest extent the law allows. If you are a consumer in the European Union, you keep any mandatory rights of the country where you live.
            </p>

            <h2 id="liability">Limitation of liability</h2>
            <p>
              To the fullest extent the law allows, Disruptors Media LLC and its members, employees, and suppliers will not be liable for any indirect, incidental, special, consequential, or punitive damages, or for lost profits, lost data, or business interruption, arising out of or related to the site or these Terms, even if we have been told that such damages are possible.
            </p>
            <p>
              For claims that relate to use of the website, and not to a paid engagement covered by a client agreement, our total liability for all claims together will not exceed the greater of the amount you paid us for the website transaction that gave rise to the claim or one hundred U.S. dollars (USD $100).
            </p>
            <p>
              Liability for paid services is governed by the client agreement. If a client agreement does not set a different limit, the limit in the previous paragraph applies to the extent the law allows.
            </p>
            <p>
              These limits do not apply to liability that cannot be limited under the law that governs these Terms, including liability for our fraud or for a willful injury. Some states do not allow certain limitations. In those states, our liability is limited to the fullest extent the law allows.
            </p>

            <h2 id="indemnity">Indemnification</h2>
            <p>
              If you submit content, book services, or ask us to advertise for you, you will defend, indemnify, and hold harmless Disruptors Media LLC and its members and employees from claims, damages, losses, and reasonable attorneys&apos; fees arising out of your content, your products or claims, your breach of these Terms, your violation of a platform&apos;s advertising rules, or your violation of someone else&apos;s rights. We will give you prompt notice of a claim we expect you to cover, and we may participate in the defense with our own counsel. You will not settle a claim in a way that admits fault by us or imposes a duty on us without our written consent.
            </p>
            <p>
              This section does not require a person who only reads the public site, and who does not submit content or request advertising, to indemnify us for our own conduct.
            </p>

            <h2 id="governing-law">Governing law and venue</h2>
            <p>
              Utah law governs these Terms and your use of the site, without regard to conflict-of-law rules that would apply another state&apos;s law. The state and federal courts located in Utah are the exclusive venue for a dispute that is not resolved informally, and you consent to personal jurisdiction in those courts. We may still seek injunctive relief in a court that has jurisdiction if that is needed to protect intellectual property or to stop misuse of the site.
            </p>

            <h2 id="disputes">Dispute resolution</h2>
            <p>
              Before either of us files a lawsuit, we will try to resolve the dispute informally. Send a written notice that describes the dispute and the relief you want to the contact address below. If we have not resolved it within 30 days after we receive that notice, either party may file in the courts described above.
            </p>
            <p>
              These Terms do not require arbitration, and they do not waive the right to participate in a class action. A court with jurisdiction will decide any dispute that remains after the informal step.
            </p>

            <h2 id="termination">Termination</h2>
            <p>
              You may stop using the site at any time. We may suspend or end your access to the site or to an account if you breach these Terms, if we stop offering a tool, or if we need to protect the site or other users. Ending access does not, by itself, terminate a client agreement. A client agreement ends only as that agreement says. Sections that by their nature should survive, including intellectual property, disclaimers, limitation of liability, indemnification, governing law, and dispute resolution, survive termination.
            </p>

            <h2 id="changes">Changes</h2>
            <p>
              We may update these Terms by posting a new version on this page and changing the date above. The new version applies to use of the site after it is posted. If you have a client agreement, a change to these Terms does not change that agreement. If you do not agree to the updated Terms, stop using the site. Continued use after the effective date of an update is acceptance of the update.
            </p>

            <h2 id="general">Other terms</h2>
            <h3>Entire agreement</h3>
            <p>
              These Terms and the <Link to="/privacy">Privacy Policy</Link> are the entire agreement between you and us about use of the website. They do not replace a client agreement. If a court holds a provision unenforceable, the rest of the Terms stay in effect, and the unenforceable provision will be modified to the minimum extent needed to make it enforceable.
            </p>
            <h3>Waiver</h3>
            <p>
              If we do not enforce a provision, that is not a waiver of the right to enforce it later. A waiver must be in writing to be effective.
            </p>
            <h3>Assignment</h3>
            <p>
              You may not assign these Terms without our consent. We may assign them to a successor of the business.
            </p>
            <h3>Language</h3>
            <p>
              These Terms are in English. If we provide a translation, the English text controls if the two differ.
            </p>

            <h2 id="contact">Contact</h2>
            <p>Questions about these Terms:</p>
            <p>
              Disruptors Media LLC<br />
              650 N Main St<br />
              North Salt Lake, UT 84054<br />
              Email: <a href={TERMS_MAIL}>{EMAIL}</a><br />
              Phone: <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
            </p>
            <p>
              <strong>Effective date: December 8, 2026.</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
