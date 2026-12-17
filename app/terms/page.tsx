import type { Metadata } from "next"
import { LegalPage } from "@/components/sections/LegalPage"

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Read the Terms & Conditions governing Fin2Excel's website and private advisory services.",
  alternates: { canonical: "https://www.fin2excel.com/terms" },
  openGraph: {
    title: "Terms & Conditions | Fin2Excel",
    description: "Terms governing access to Fin2Excel's website and advisory services.",
    url: "https://www.fin2excel.com/terms",
  },
}

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal Information"
      title="Terms & Conditions"
      effectiveDate="14 December 2026"
      lastUpdated="14 December 2026"
      introduction="Welcome to FIN2EXCEL PRIVATE ADVISORY (&quot;Fin2Excel&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;). These Terms & Conditions govern your access to and use of our website, https://www.fin2excel.com/, and the services offered by Fin2Excel."
      acknowledgement="By accessing and using the Fin2Excel website, you acknowledge that you have read, understood and agreed to these Terms & Conditions."
      sections={[
        {
          number: "1",
          title: "Introduction",
          content: (
            <>
              <p>By accessing our website, submitting an enquiry, requesting a consultation or engaging our services, you agree to be bound by these Terms &amp; Conditions.</p>
              <p>If you do not agree with any part of these Terms, please discontinue using our website and services.</p>
            </>
          ),
        },
        {
          number: "2",
          title: "Our Services",
          content: (
            <>
              <p>Fin2Excel provides private financial concierge, advisory, coordination and related support services to individuals, High-Net-Worth Individuals (HNIs), Non-Resident Indians (NRIs) and family offices.</p>
              <p><strong>A. Property &amp; Investment Services</strong></p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Property portfolio management and oversight.</li>
                <li>Investment-related coordination and advisory, subject to applicable authorisations.</li>
                <li>Real estate transaction support.</li>
                <li>Asset management coordination.</li>
              </ul>
              <p><strong>B. Legal &amp; Taxation Services</strong></p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Assistance with Lower TDS Certificate applications (Form 13).</li>
                <li>Assistance and coordination for Forms 15CA and 15CB.</li>
                <li>NRI taxation and repatriation-related assistance.</li>
                <li>Tax planning coordination and documentation support.</li>
                <li>Legal and regulatory compliance coordination.</li>
              </ul>
              <p><strong>C. Property Management Services</strong></p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Residential and commercial property oversight.</li>
                <li>Property maintenance coordination.</li>
                <li>Tenant and vendor coordination.</li>
                <li>Property caretaker arrangements.</li>
                <li>Periodic property updates and reporting.</li>
              </ul>
              <p><strong>D. Elder Care &amp; Family Concierge Services</strong></p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Coordination of elder care requirements.</li>
                <li>Assistance with local logistical arrangements.</li>
                <li>Coordination with healthcare and other service providers.</li>
                <li>Family support and related concierge services.</li>
              </ul>
              <p>The scope of each engagement will depend on the services agreed upon with the client.</p>
            </>
          ),
        },
        {
          number: "3",
          title: "Eligibility",
          content: (
            <>
              <p>By using our website or engaging our services, you confirm that:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>You are at least 18 years of age.</li>
                <li>You have the legal capacity to enter into a binding agreement.</li>
                <li>The information and documents provided by you are accurate and complete.</li>
                <li>You are authorised to provide any personal, financial, property or third-party information shared with us.</li>
              </ul>
            </>
          ),
        },
        {
          number: "4",
          title: "Enquiries and Consultations",
          content: (
            <>
              <p>Submitting an enquiry or booking a consultation through our website does not automatically establish a client-advisor relationship or guarantee acceptance of a service engagement.</p>
              <p>Fin2Excel reserves the right to review each enquiry, determine service suitability and decide whether to accept an engagement.</p>
              <p>A formal client relationship will be established only after the scope of services, commercial terms and other applicable conditions have been agreed upon.</p>
            </>
          ),
        },
        {
          number: "5",
          title: "Engagement and Scope of Services",
          content: (
            <>
              <p>Specific services will be provided based on the mutually agreed scope of work, proposal, engagement letter, service agreement or other written confirmation.</p>
              <p>The scope may specify:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Nature and description of services.</li>
                <li>Deliverables and responsibilities.</li>
                <li>Applicable professional fees and other charges.</li>
                <li>Timelines and expected completion dates.</li>
                <li>Client documentation and cooperation requirements.</li>
                <li>Applicable terms of termination and cancellation.</li>
              </ul>
              <p>Any additional work or services outside the agreed scope may attract additional charges, subject to mutual agreement.</p>
            </>
          ),
        },
        {
          number: "6",
          title: "Fees and Payments",
          content: (
            <>
              <p>All professional fees, service charges, consultation fees and other applicable costs will be communicated to the client before commencement of the relevant engagement.</p>
              <p>Unless otherwise agreed in writing:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Payments must be made according to the agreed payment schedule.</li>
                <li>Applicable taxes, including GST, will be charged wherever required.</li>
                <li>Third-party charges, government fees, stamp duties, statutory charges and other out-of-pocket expenses may be payable separately.</li>
                <li>Delays in payment may result in suspension or postponement of services.</li>
                <li>Any refund, cancellation or adjustment will be governed by the applicable engagement agreement.</li>
              </ul>
            </>
          ),
        },
        {
          number: "7",
          title: "Client Responsibilities",
          content: (
            <>
              <p>Clients are responsible for:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Providing accurate, complete and updated information.</li>
                <li>Sharing relevant documents and records within the required timelines.</li>
                <li>Providing valid authorisations, declarations and permissions wherever necessary.</li>
                <li>Responding promptly to requests for clarification or additional documentation.</li>
                <li>Reviewing documents and information before submission to relevant authorities.</li>
                <li>Informing Fin2Excel of any changes that may affect the services being provided.</li>
                <li>Making payments within the agreed timelines.</li>
              </ul>
              <p>Fin2Excel shall not be responsible for delays, errors or adverse outcomes arising from inaccurate information, incomplete documentation, non-disclosure or delayed cooperation by the client.</p>
            </>
          ),
        },
        {
          number: "8",
          title: "Professional Advisory Disclaimer",
          content: (
            <>
              <p>Information available on our website is intended for general informational and educational purposes only.</p>
              <p>Any financial, taxation, property, investment or legal-related information provided through our website or during preliminary consultations should not be treated as a substitute for individual professional advice.</p>
              <p>Specific recommendations, opinions or services will be provided only within the scope of the applicable engagement and by appropriately qualified or authorised professionals, wherever required.</p>
              <p>Nothing on this website should be interpreted as:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>A guarantee of investment returns or financial performance.</li>
                <li>A promise of approval of tax certificates, applications or regulatory permissions.</li>
                <li>A guarantee of property appreciation or rental income.</li>
                <li>A guarantee of successful repatriation or financial transactions.</li>
                <li>A substitute for independent legal, tax or financial advice.</li>
              </ul>
              <p>Clients should evaluate the suitability of any financial or investment decision based on their individual circumstances.</p>
            </>
          ),
        },
        {
          number: "9",
          title: "No Guarantee of Outcomes",
          content: (
            <>
              <p>Fin2Excel will make reasonable efforts to provide professional and timely services.</p>
              <p>However, certain outcomes depend on external authorities, banks, financial institutions, government departments, legal professionals, property counterparties and other third parties.</p>
              <p>We do not guarantee:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Approval or issuance of Lower TDS Certificates.</li>
                <li>Processing or approval of tax and repatriation applications within a specific period.</li>
                <li>Completion of property transactions within estimated timelines.</li>
                <li>Investment returns or capital appreciation.</li>
                <li>Availability or performance of third-party service providers.</li>
              </ul>
              <p>Any timelines communicated are estimates unless expressly agreed otherwise in writing.</p>
            </>
          ),
        },
        {
          number: "10",
          title: "Third-Party Services and Partners",
          content: (
            <>
              <p>To facilitate service delivery, Fin2Excel may coordinate with independent professionals, financial institutions, banks, legal advisors, chartered accountants, property managers, caretakers and other service providers.</p>
              <p>Such third parties may operate under their own contractual terms, policies and regulatory obligations.</p>
              <p>Fin2Excel shall not be responsible for independent decisions, acts, omissions, service interruptions or failures of third-party providers, except to the extent liability cannot be excluded under applicable law or arises from Fin2Excel&apos;s own breach or misconduct.</p>
            </>
          ),
        },
        {
          number: "11",
          title: "Website Usage and Restrictions",
          content: (
            <>
              <p>You agree not to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Use the website for unlawful or fraudulent purposes.</li>
                <li>Submit false, misleading or unauthorised information.</li>
                <li>Attempt to gain unauthorised access to the website or its systems.</li>
                <li>Introduce viruses, malicious code or harmful software.</li>
                <li>Copy, reproduce, distribute or commercially exploit website content without prior written permission.</li>
                <li>Interfere with website functionality or security.</li>
                <li>Use website content in a manner that infringes intellectual property rights.</li>
              </ul>
              <p>Fin2Excel reserves the right to restrict access or take appropriate action in cases of misuse.</p>
            </>
          ),
        },
        {
          number: "12",
          title: "Intellectual Property Rights",
          content: (
            <>
              <p>All content available on the Fin2Excel website, including text, graphics, logos, designs, images, branding, layout and other materials, is owned by or licensed to Fin2Excel unless otherwise stated.</p>
              <p>Unauthorised reproduction, modification, distribution or commercial use of such materials is prohibited without prior written permission.</p>
            </>
          ),
        },
        {
          number: "13",
          title: "Confidentiality",
          content: (
            <>
              <p>Fin2Excel recognises the confidential nature of client information, particularly financial, taxation, property and family-related information.</p>
              <p>We will take reasonable measures to maintain the confidentiality of information shared with us and will disclose such information only where necessary for service delivery, with appropriate authorisation, or where required by applicable law.</p>
              <p>Confidentiality obligations will also be subject to the terms of the applicable client engagement agreement.</p>
            </>
          ),
        },
        {
          number: "14",
          title: "Limitation of Liability",
          content: (
            <>
              <p>To the maximum extent permitted under applicable law, Fin2Excel shall not be liable for indirect, incidental, special or consequential losses arising from the use of our website or services.</p>
              <p>We shall not be responsible for losses arising from:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Decisions made by clients based on general website information.</li>
                <li>Delays or decisions of government authorities or financial institutions.</li>
                <li>Incorrect or incomplete information supplied by clients.</li>
                <li>Independent actions or omissions of third-party service providers.</li>
                <li>Temporary website interruptions or technical failures beyond our reasonable control.</li>
              </ul>
              <p>Nothing in these Terms excludes liability for fraud, wilful misconduct, gross negligence or any liability that cannot legally be excluded or limited.</p>
              <p>Any additional limitations of liability relating to a specific engagement will be governed by the applicable written agreement and mandatory law.</p>
            </>
          ),
        },
        {
          number: "15",
          title: "Indemnification",
          content: (
            <p>You agree to indemnify and hold Fin2Excel, its authorised representatives and personnel harmless against claims, losses, liabilities and expenses arising from your unlawful use of the website, intentional misrepresentation, infringement of third-party rights or material breach of these Terms, to the extent permitted by applicable law.</p>
          ),
        },
        {
          number: "16",
          title: "Suspension and Termination",
          content: (
            <>
              <p>Fin2Excel reserves the right to suspend or discontinue access to the website or terminate a service engagement in accordance with the applicable agreement if:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>There is a material breach of these Terms.</li>
                <li>False, misleading or fraudulent information is provided.</li>
                <li>Required payments are not made.</li>
                <li>Continued service delivery becomes unlawful or commercially impracticable.</li>
                <li>The client fails to provide necessary information or cooperation.</li>
              </ul>
              <p>Any outstanding payment obligations and applicable termination provisions will survive termination.</p>
            </>
          ),
        },
        {
          number: "17",
          title: "Website Availability",
          content: (
            <>
              <p>We endeavour to keep our website accessible and operational. However, we do not guarantee uninterrupted availability or error-free functionality.</p>
              <p>We reserve the right to modify, suspend, update or discontinue any website feature or content without prior notice.</p>
            </>
          ),
        },
        {
          number: "18",
          title: "Amendments to Terms",
          content: (
            <>
              <p>Fin2Excel may revise these Terms &amp; Conditions from time to time.</p>
              <p>Updated terms will be published on this page with the revised effective date. Continued use of the website after publication of the updated terms will be subject to applicable law and the revised terms.</p>
              <p>Changes to existing client engagements will be governed by the relevant contractual provisions and mutually agreed amendments.</p>
            </>
          ),
        },
        {
          number: "19",
          title: "Governing Law and Jurisdiction",
          content: (
            <p>These Terms &amp; Conditions shall be governed by and interpreted in accordance with the laws of India. Subject to applicable law, courts located in New Delhi, India, shall have exclusive jurisdiction over disputes arising out of or relating to these Terms &amp; Conditions or the use of our website.</p>
          ),
        },
        {
          number: "20",
          title: "Contact Information",
          content: (
            <>
              <p>For questions, concerns or clarification regarding these Terms &amp; Conditions, please contact:</p>
              <p><strong>FIN2EXCEL PRIVATE ADVISORY</strong></p>
              <p>Address: E-578, Greater Kailash II, New Delhi – 110070, India</p>
              <p>Email: <a href="mailto:info@fin2excel.com">info@fin2excel.com</a></p>
              <p>Phone: <a href="tel:+919560759494">+91 95607 59494</a> / <a href="tel:+919891096567">+91 98910 96567</a></p>
              <p>Website: <a href="https://www.fin2excel.com/">https://www.fin2excel.com/</a></p>
            </>
          ),
        },
      ]}
    />
  )
}
