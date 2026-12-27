// app/idcrowd/privacy/page.tsx
import type { Metadata } from "next";

const EFFECTIVE_DATE = "December 26, 2026";
const CONTACT = "helpdesk@stadialink.com";

export const metadata: Metadata = {
  title: "IDCrowd App Privacy Policy — Stadia Consulting Group",
  description:
    "How the IDCrowd phone app collects, uses, keeps and deletes information.",
  openGraph: {
    title: "IDCrowd App Privacy Policy",
    url: "https://www.stadialink.com/idcrowd/privacy",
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

export default function IDCrowdPrivacyPage() {
  const mail = <a className="text-accent underline underline-offset-4" href={`mailto:${CONTACT}`}>{CONTACT}</a>;
  return (
    <main className="relative">
      <section className="relative pt-32 pb-10 lg:pt-40">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <p className="text-xs font-mono text-accent uppercase tracking-[0.25em]">IDCrowd app</p>
          <h1 className="mt-4 font-display font-extrabold text-4xl md:text-5xl tracking-tight">Privacy Policy</h1>
          <p className="mt-4 text-sm text-muted font-body">
            Effective {EFFECTIVE_DATE}. The IDCrowd app is published by Stadia Consulting Group, LLC (&ldquo;Stadia&rdquo;, &ldquo;we&rdquo;). Contact: {mail}.
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-6 lg:px-8 pb-32 space-y-10">
        <Section title="What the IDCrowd app is">
          <p>
            The IDCrowd app lets managers of IDCrowd centers and program managers see case counts, case lists, the
            cases of their own center, and reports from IDCrowd on their phone. A manager can invite consultants to a case of
            their own center. The app does not change anything else in a case. You need an existing
            IDCrowd account; you cannot create one in the app.
          </p>
          <p>
            This policy covers the iPhone and Android app. The IDCrowd websites have their own privacy notice.
          </p>
        </Section>

        <Section title="Information we collect">
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-foreground">Your email address, and your password if you use it,</strong> when you sign in. The app sends them to the IDCrowd server to check who you are. The app does not save your password.</li>
            <li><strong className="text-foreground">Sign-in codes:</strong> when you ask for a code by email, the time, your internet (IP) address, and scrambled (hashed) forms of your email address and the code.</li>
            <li><strong className="text-foreground">Sign-in records:</strong> your IDCrowd user ID, your center, whether the phone is an iPhone or an Android phone, and when you signed in, last used the sign-in and signed out.</li>
            <li><strong className="text-foreground">Failed sign-ins:</strong> the time, your internet (IP) address and a scrambled (hashed) form of the email address typed. We use these to block guessing of passwords and codes.</li>
            <li><strong className="text-foreground">Reports and cases you open:</strong> your IDCrowd user ID, which report or case list you opened and the dates it covered; and for a case, its number, which part or file of it you asked to open, and when.</li>
            <li><strong className="text-foreground">Invitations you send:</strong> your IDCrowd user ID, the case, whom you invited, the note you typed, when, and whether each email was sent.</li>
            <li><strong className="text-foreground">Server logs:</strong> your IDCrowd user ID, center and IP address, and which page, report, case or file the app asked for. They never contain your password, a sign-in code or a note you typed.</li>
          </ul>
          <p>
            The app does not collect your location, contacts, photos, camera or microphone. It has no ads, no analytics or
            crash-reporting service, and it does not track you across other apps or websites.
          </p>
        </Section>

        <Section title="Information the app shows you">
          <p>
            After you sign in, the app shows your name and center, and the counts, reports and case lists your account is
            allowed to see. A case list can show a case&rsquo;s number, the question that was asked, dates, kind,
            who asked, and details such as the state, city or type of institution. A manager can open a case of their
            own center. It shows the question and narrative, the case profile, treatment and test results, the
            discussion, files and memos, and the names of the people involved, with the requester&rsquo;s email address
            and phone number. When a manager invites, the app shows the names, occupations and institutions of the
            center&rsquo;s consultants, and which of them are already on the case. IDCrowd&rsquo;s rules do not allow users to enter information that
            identifies a patient.
          </p>
        </Section>

        <Section title="What is kept on your phone">
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-foreground">A sign-in token,</strong> so you stay signed in. It is kept in the phone&rsquo;s secure storage (the iPhone Keychain, or storage protected by the Android Keystore).</li>
            <li><strong className="text-foreground">Whether the app lock is on.</strong> If you turn it on, your phone checks your face, fingerprint or passcode. The app only learns whether the check passed. It never receives your face, fingerprint or passcode.</li>
            <li><strong className="text-foreground">How you last chose to view the lists.</strong> This holds no case or report data.</li>
            <li><strong className="text-foreground">Case lists, cases and their files are not saved.</strong> They are held only while their screen is open, and the app has no way to share, save or print them. Opening a case needs the app lock, except in our demo center, whose cases are made up.</li>
          </ul>
          <p>
            The app hides its screen in the list of recent apps. On Android it also blocks screenshots of case lists,
            cases and files.
            iPhones do not let an app block screenshots.
          </p>
        </Section>

        <Section title="How we use information">
          <p>
            We use this information only to sign you in, show you the data your account is allowed to see, send the invitations
            you ask for, keep the service secure, and keep a record of which reports and cases are opened. We do not use it for advertising.
          </p>
        </Section>

        <Section title="Who we share it with">
          <p>We do not sell your information. These companies process it for us so the app can work:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-foreground">Cloudflare</strong> carries and protects the connection between the app and the IDCrowd server. It also stores the files attached to cases.</li>
            <li><strong className="text-foreground">Our hosting providers, including Microsoft Azure,</strong> run the IDCrowd server and store its database.</li>
            <li><strong className="text-foreground">Amazon Web Services</strong> sends the sign-in code emails and the invitations. It receives the email address each message goes to, and the message.</li>
          </ul>
          <p>
            <strong className="text-foreground">The consultants you invite</strong>{" "}
            get an email with your note and the case: its number, question,
            narrative and profile, and the requester&rsquo;s name, occupation, email address and phone number. They can then
            open the case on the IDCrowd website.
          </p>
          <p>
            If you tap &ldquo;Forgot password&rdquo;, the app opens your center&rsquo;s IDCrowd website in your phone&rsquo;s
            browser, and that website&rsquo;s privacy notice applies there.
          </p>
        </Section>

        <Section title="Security">
          <p>
            The app and the server talk only over encrypted (HTTPS) connections. The server stores sign-in tokens
            and sign-in codes only in hashed form, and limits how many times someone can try to sign in or ask for a
            code. No method of storage or transmission is completely secure.
          </p>
        </Section>

        <Section title="How long we keep information">
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-foreground">The sign-in token on your phone:</strong> until you sign out. It stops working after 30 days without use, or when your IDCrowd password changes or your access is removed.</li>
            <li><strong className="text-foreground">Sign-in codes:</strong> a code works once, for 10 minutes. We keep the record of it for 1 day. Older ones are deleted the next time someone asks for a code.</li>
            <li><strong className="text-foreground">Failed sign-ins:</strong> 30 days. Older ones are deleted the next time someone signs in.</li>
            <li><strong className="text-foreground">Sign-in records and the record of reports and cases opened:</strong> these have no automatic deletion date. You can ask us to delete yours.</li>
            <li><strong className="text-foreground">Invitations:</strong> who was invited, and your note, are part of the case and stay with it on the IDCrowd website. The record that an invitation came from the app, and whether its email was sent, has no automatic deletion date.</li>
            <li><strong className="text-foreground">Your IDCrowd account:</strong> managed by your center, under the IDCrowd website&rsquo;s privacy notice.</li>
          </ul>
        </Section>

        <Section title="Your choices">
          <p>
            You can sign out at any time from the Me page, which deletes the sign-in token from your phone. You can
            turn the app lock on or off there too.{" "}
            <strong className="text-foreground">Sign out before you delete the app:</strong> an iPhone can keep the token
            in its Keychain after an app is deleted.
          </p>
          <p>
            To ask for a copy of your information, to have it deleted, or to close your IDCrowd account, write to {mail}{" "}
            or ask your center&rsquo;s IDCrowd administrator.
          </p>
        </Section>

        <Section title="Children">
          <p>
            The IDCrowd app is for professional staff. It is not directed at children, and we do not knowingly collect
            information from children.
          </p>
        </Section>

        <Section title="Changes">
          <p>We will update this policy when the app changes and show the new effective date above.</p>
        </Section>

        <Section title="Contact">
          <p>Stadia Consulting Group, LLC, Towson, Maryland, United States. Email: {mail}.</p>
        </Section>
      </div>
    </main>
  );
}
