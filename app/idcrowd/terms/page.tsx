// app/idcrowd/terms/page.tsx
// The text is the IDCrowd website's own (Views/Shared/_misc/_terms.cshtml), word for word. Change it there first.
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "IDCrowd Terms of Use — Stadia Consulting Group",
  description: "The terms of use of the IDCrowd website and phone app.",
  openGraph: {
    title: "IDCrowd Terms of Use",
    url: "https://www.stadialink.com/idcrowd/terms",
    type: "article",
  },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="font-display font-bold text-xl md:text-2xl tracking-tight">{title}</h2>
      <div className="space-y-3 text-muted font-body leading-relaxed">{children}</div>
    </section>
  );
}

export default function IDCrowdTermsPage() {
  return (
    <main className="relative">
      <section className="relative pt-32 pb-10 lg:pt-40">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <p className="text-xs font-mono text-accent uppercase tracking-[0.25em]">IDCrowd</p>
          <h1 className="mt-4 font-display font-extrabold text-4xl md:text-5xl tracking-tight">Terms of Use</h1>
          <p className="mt-4 text-sm text-muted font-body">
            For the IDCrowd website and the IDCrowd phone app. The text is the same as on the website.
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-6 lg:px-8 pb-32 space-y-10">
        <Section title="USE OF IDCROWD FOR TUBERCULOSIS CENTERS OF EXCELLENCE SERVICES">
          <p>Discussions documented in this web-based platform are intended for licensed health care professionals, are formulated remotely on the basis of documentation provided and/or discussion with a physician or provider who submitted the query. These discussions are not meant to represent patient care in any way by the COE discussants and shall not be made part of the patient’s medical record. These discussions are not a substitute for medical care or consultation with local experts or public health authorities. Information offered is advisory in nature, is not intended to replace local health care decision-making expertise or provision and does not represent a transfer of care. Final clinical decisions are the sole responsibility of the health care provider.</p>
          <p>IDCROWD is a web-based platform designed by Stadia Consulting Group to facilitate clinician education by offering a resource to share cases (without protected health information), and discuss diagnostic and treatment approaches with each other. Your access to and use of IDCROWD (&quot;We&quot;, &quot;Our&quot;, &quot;IDcrowd.com&quot;) is conditioned on your acceptance of and compliance with these Terms of Use. These Terms of Use apply to all visitors, users and others (&quot;Users&quot;) who access or use IDCROWD. By accessing or using IDCROWD you (&quot;User&quot;) agree to be bound by these Terms of Use. If you disagree with any part of the Terms of Use then you may not access IDCROWD.</p>
          <p>Users agree to utilize IDCrowd professionally, including avoidance of abusive language, and only accessing records to which they have been invited or created. IDcrowd or system managers reserve the right to remove any users from the system.</p>
          <p>By using IDCrowd, the User acknowledges and agrees that information shared on IDCROWD may be accessed by the TB Center of Excellence managers and consultants, as well as some other USERS, as well as site administrators. Users agree to refrain from posting any sensitive or sensitive information, which includes but is not restricted to protected health information.</p>
          <p>IDcrowd allows users to submit images, text, and links to external sites. USERS take responsibility for all content posted to the site, and agree to take responsibility for any malicious software or phishing links submitted to IDcrowd as part of information sharing on the platform.</p>
        </Section>
        <Section title="No Warranties and Limitation of Liability">
          <p>IDCROWD allows clinicians to share and discuss cases. All content and information posted by users is their own. IDCROWD makes no attempt to verify the accuracy of case descriptions, or user recommendations. Users acknowledge that recommendations may or may not be consistent with current standards of care. Stadia Consulting or its employees or partners are not liable for omissions or errors, or for any damage or loss of any other kind involving clinician users or their patients. Users are encouraged to independently investigate content published in IDCROWD. IDCROWD is provided as distributed, without warranty, expressed or implied, and use of the information is at the risk of the User. <strong className="text-foreground">You should never disregard medical advice or delay in seeking it because of something you have read on this site. IF YOU HAVE AN EMERGENCY, CALL 911.</strong></p>
          <p>IDCROWD is intended for licensed healthcare providers and medical trainees for <strong className="text-foreground">educational purposes only</strong>. The purpose of the website is to facilitate sharing of information related to the prevention, diagnosis, and treatment of infectious diseases. IDCROWD does not explicitly endorse medical advice or treatment guidance provided between USERS for patient care. Users agree to use their medical judgment to determine care and treatment for their patients. Users agree that information contained in IDCROWD does not constitute advice about specific medical conditions or treatment, and patients are urged to contact a licensed medical practitioner with health questions or concerns. No doctor-patient relationship results from use of IDCROWD, or between any consultants or users posting opinions or advice on the platform, and subscribers/users/callers should not delay seeking medical attention based on briefing contents. Final clinical decisions are the sole responsibility of the healthcare provider.</p>
        </Section>
        <Section title="Indemnification">
          <p>Subscribers or Users agree to defend, indemnify, and hold harmless IDCROWD or its creators or editors or staff or partners from and against any claims, actions, or demands, including without limitation reasonable legal and accounting fees, resulting from, or alleged to result from, a User&apos;s use of IDCROWD or breach of the Terms of Use. Consultants posting opinions or advice and TB Centers of Excellence do so as an educational service. The medical consultation service is not a substitute for medical care or consultation with local experts or public health authorities. Requestors, Callers, Users are free to disregard any advice offered. Final clinical decisions are the sole responsibility of the healthcare provider. Tuberculosis is a reportable disease and as such, healthcare professionals have a responsibility to act in accordance with local, regional, and state protocols, administrative rules and statutes. You are strongly encouraged to contact the TB program in your jurisdiction.</p>
        </Section>
        <Section title="Governing Law">
          <p>Terms of Use Agreement is governed by the laws of the State of Maryland without regard to its conflict of laws rules. A subscriber or user expressly agrees that exclusive jurisdiction for any claim or dispute with IDCROWD or any of its legal partners, staff, contributors, or service providers, resides in the courts of Maryland, and further consent and agree to personal jurisdiction by the state and federal courts sitting in the State of Maryland in connection with any such dispute.</p>
        </Section>
        <Section title="Copyright">
          <p>Contents of IDCROWD are provided to users in good faith for purposes of nonprofit educational use. The content, in part or in total, has been provided pursuant to the doctrine of &quot;Fair Use&quot; as defined in United States copyright law. Subscribers agree to the requirements of &quot;Fair Use,&quot; and unauthorized use applications may violate copyright, trademark, service mark, or other laws. Subscribers agree not to copy or adapt the HTML or other code used to generate website pages. Subscribers agree not to sell or modify contents without express permission of IDCROWD.</p>
        </Section>
        <Section title="Registration">
          <p>Subscribers must provide true, accurate, and current information in the registration form and should make every effort to maintain the registration information current in the event of changes.</p>
        </Section>
        <Section title="Privacy Policy">
          <p>These Terms of Use incorporate the entirety of the IDCROWD Privacy Policy. Do not enter or store individually identifiable patient health information or data (Protected Health Information; PHI) as described by The Health Insurance Portability and Accountability Act of 1996 on IDCROWD.</p>
          <p>Stadia Consulting Group does not sell User information with any third-parties, except if directed by law.</p>
        </Section>
        <Section title="Modifications">
          <p>We reserve the right, at our sole discretion, to modify or replace these Terms of Use at any time. If a revision is material we will try to provide at least 30 days notice prior to any new terms taking effect. By continuing to access or use IDCROWD after those revisions become effective, you agree to be bound by the revised terms. If you do not agree to the new terms, please stop using IDCROWD. These Terms of Use were last updated on January 24, 2023</p>
        </Section>
      </div>
    </main>
  );
}
