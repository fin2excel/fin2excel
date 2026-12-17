import type { Metadata } from "next"
import { LegalPage } from "@/components/sections/LegalPage"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Learn how Fin2Excel collects, uses, stores and protects personal and financial information.",
  alternates: { canonical: "https://www.fin2excel.com/privacy" },
  openGraph: {
    title: "Privacy Policy | Fin2Excel",
    description: "How Fin2Excel handles personal and financial information.",
    url: "https://www.fin2excel.com/privacy",
  },
}

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy & Data"
      title="Privacy Policy"
      effectiveDate="14 December 2026"
      lastUpdated="14 December 2026"
      introduction='FIN2EXCEL PRIVATE ADVISORY (&quot;Fin2Excel&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) respects your privacy and is committed to protecting your personal and financial information.'
      acknowledgement="By using our website and services, you acknowledge that you have read and understood this Privacy Policy."
      sections={[
        {
          number: "1",
          title: "Introduction",
          content: (
            <>
              <p>This Privacy Policy explains how we collect, use, process, store, disclose and protect information when you visit our website, <a href="https://www.fin2excel.com/">https://www.fin2excel.com/</a>, contact us, request a consultation or engage with our financial concierge, advisory, property management, legal coordination, taxation and related services.</p>
              <p>By accessing our website or voluntarily providing your information, you acknowledge that you have read this Privacy Policy.</p>
            </>
          ),
        },
        {
          number: "2",
          title: "Information We Collect",
          content: (
            <>
              <p>Depending on the nature of your interaction with us, we may collect the following categories of information:</p>
              <p><strong>A. Personal Information</strong></p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Full name</li><li>Email address</li><li>Mobile number and contact details</li>
                <li>Residential and correspondence address</li><li>Nationality and country of residence</li>
                <li>Non-Resident Indian (NRI) status, where relevant</li>
              </ul>
              <p><strong>B. Financial and Tax-Related Information</strong></p>
              <p>Where required to provide our services, we may collect:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>PAN and other tax identification details</li><li>Bank account and financial information</li>
                <li>Investment and asset-related information</li><li>Income and taxation details</li>
                <li>Property ownership and transaction documents</li>
                <li>Information relating to tax deductions, repatriation and regulatory compliance</li>
              </ul>
              <p><strong>C. Property and Legal Information</strong></p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Property ownership documents</li><li>Sale and purchase agreements</li>
                <li>Power of Attorney documents</li><li>Property-related records</li>
                <li>Legal and succession-related documentation</li>
                <li>Other documents necessary for the requested services</li>
              </ul>
              <p><strong>D. Technical Information</strong></p>
              <p>When you access our website, certain technical information may be collected automatically, including:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>IP address</li><li>Browser type and version</li><li>Device and operating system information</li>
                <li>Website usage and navigation details</li><li>Cookies and similar tracking technologies</li>
              </ul>
            </>
          ),
        },
        {
          number: "3",
          title: "How We Use Your Information",
          content: (
            <>
              <p>We may use the information collected for the following purposes:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>To respond to enquiries and consultation requests.</li>
                <li>To understand your financial, taxation and property management requirements.</li>
                <li>To provide financial concierge and advisory-related services.</li>
                <li>To assist with NRI taxation, Lower TDS Certificate (Form 13), Form 15CA/15CB and repatriation-related processes.</li>
                <li>To coordinate with banks, financial institutions, legal professionals, tax consultants and other relevant service providers.</li>
                <li>To manage property-related requirements and provide caretaker and elder care coordination services.</li>
                <li>To communicate service updates, documentation requirements and important notifications.</li>
                <li>To improve our website, customer experience and service delivery.</li>
                <li>To comply with applicable laws, regulatory requirements and legal obligations.</li>
                <li>To prevent fraud, misuse and unauthorised access.</li>
              </ul>
            </>
          ),
        },
        {
          number: "4",
          title: "Legal Basis and Consent",
          content: (
            <>
              <p>We collect and process personal information for legitimate and specified purposes, including responding to your requests, providing contracted services, fulfilling legal obligations and obtaining your consent wherever required under applicable law.</p>
              <p>Where consent is required, you may withdraw it by contacting us. Withdrawal of consent will not affect processing already undertaken lawfully before the withdrawal.</p>
            </>
          ),
        },
        {
          number: "5",
          title: "Sharing of Information",
          content: (
            <>
              <p>Fin2Excel does not sell or rent your personal information to third parties.</p>
              <p>However, where necessary for providing our services, we may share relevant information with:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Banks and financial institutions.</li><li>Chartered Accountants and tax consultants.</li>
                <li>Lawyers and legal professionals.</li><li>Government departments and regulatory authorities.</li>
                <li>Property managers, caretakers and maintenance service providers.</li>
                <li>Technology, website hosting and IT service providers.</li>
                <li>Other authorised professional partners involved in delivering your requested services.</li>
              </ul>
              <p>Information may also be disclosed where required by applicable law, court orders, regulatory directions or lawful government requests.</p>
              <p>We aim to ensure that third parties receiving information use it only for the intended purpose and apply appropriate confidentiality and security safeguards.</p>
            </>
          ),
        },
        {
          number: "6",
          title: "Data Security",
          content: (
            <>
              <p>We take reasonable technical, organisational and administrative measures to protect your personal and financial information against unauthorised access, disclosure, alteration, loss or misuse.</p>
              <p>These measures may include:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Restricted access to confidential information.</li>
                <li>Secure document handling and storage practices.</li>
                <li>Access controls and authentication mechanisms.</li>
                <li>Appropriate safeguards when sharing information with authorised partners.</li>
              </ul>
              <p>However, no method of electronic transmission or storage can be guaranteed to be completely secure. We cannot guarantee absolute security of information transmitted over the internet.</p>
            </>
          ),
        },
        {
          number: "7",
          title: "Data Retention",
          content: (
            <p>We retain personal information only for as long as reasonably necessary to fulfil the purposes for which it was collected, provide our services, maintain business records, comply with applicable legal and regulatory obligations, resolve disputes and enforce our agreements. When information is no longer required, we will take appropriate steps to delete or securely dispose of it, subject to applicable retention requirements.</p>
          ),
        },
        {
          number: "8",
          title: "Cookies and Tracking Technologies",
          content: (
            <>
              <p>Our website may use cookies and similar technologies to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Improve website functionality and performance.</li>
                <li>Understand visitor behaviour and website traffic.</li>
                <li>Remember user preferences.</li>
                <li>Analyse website usage and improve our services.</li>
              </ul>
              <p>You may manage or disable cookies through your browser settings. Disabling certain cookies may affect some website functionalities.</p>
              <p>Where required, we will seek appropriate consent for non-essential cookies and tracking technologies.</p>
            </>
          ),
        },
        {
          number: "9",
          title: "International Data Transfers",
          content: (
            <p>Since Fin2Excel serves clients residing in India and other countries, certain personal information may be processed or shared across international jurisdictions where necessary for service delivery. Any such transfer will be subject to applicable Indian laws and other relevant legal and regulatory requirements.</p>
          ),
        },
        {
          number: "10",
          title: "Your Privacy Rights",
          content: (
            <>
              <p>Subject to applicable laws, you may have the right to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Request information about personal data processed by us.</li>
                <li>Request correction or updating of inaccurate information.</li>
                <li>Request deletion of personal information where legally permissible.</li>
                <li>Withdraw consent where processing is based on consent.</li>
                <li>Raise concerns or complaints regarding the handling of your information.</li>
              </ul>
              <p>To exercise these rights, please contact us using the details provided below.</p>
            </>
          ),
        },
        {
          number: "11",
          title: "Third-Party Websites",
          content: (
            <p>Our website may contain links to third-party websites, financial institutions, service providers or other external resources. Fin2Excel does not control the privacy practices, content or security policies of such third-party websites. We encourage users to review their respective privacy policies before sharing personal information.</p>
          ),
        },
        {
          number: "12",
          title: "Children's Privacy",
          content: (
            <p>Our website and services are primarily intended for adults, HNIs, NRIs and family offices. We do not knowingly collect personal information directly from children without appropriate authorisation or as otherwise permitted by applicable law.</p>
          ),
        },
        {
          number: "13",
          title: "Changes to This Privacy Policy",
          content: (
            <p>Fin2Excel reserves the right to update or modify this Privacy Policy from time to time to reflect changes in our services, business practices, technology or applicable laws. Any updated version will be published on this page with the revised effective or updated date.</p>
          ),
        },
        {
          number: "14",
          title: "Contact Us",
          content: (
            <>
              <p>For questions, concerns, requests or complaints relating to this Privacy Policy or the handling of your personal information, please contact us:</p>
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
