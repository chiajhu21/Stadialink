// app/casebook-md/privacy/page.tsx
import type { Metadata } from "next";

const EFFECTIVE_DATE = "October 16, 2026";
const CONTACT = "helpdesk@stadialink.com";

export const metadata: Metadata = {
  title: "CaseBook MD Privacy Policy — Stadia Consulting Group",
  description:
    "How the CaseBook MD app collects, uses and deletes information.",
  openGraph: {
    title: "CaseBook MD Privacy Policy",
    url: "https://www.stadialink.com/casebook-md/privacy",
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

export default function CaseBookPrivacyPage() {
  const mail = <a className="text-accent underline underline-offset-4" href={`mailto:${CONTACT}`}>{CONTACT}</a>;
  return (
    <main className="relative">
      <section className="relative pt-32 pb-10 lg:pt-40">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <p className="text-xs font-mono text-accent uppercase tracking-[0.25em]">CaseBook MD</p>
          <h1 className="mt-4 font-display font-extrabold text-4xl md:text-5xl tracking-tight">Privacy Policy</h1>
          <p className="mt-4 text-sm text-muted font-body">
            Effective {EFFECTIVE_DATE}. CaseBook MD is developed by Stadia Consulting Group, LLC (&ldquo;Stadia&rdquo;, &ldquo;we&rdquo;). Contact: {mail}.
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-6 lg:px-8 pb-32 space-y-10">
        <Section title="What CaseBook MD is">
          <p>
            CaseBook MD is a note-taking app for healthcare professionals. You record notes by voice or document photo;
            an AI service transcribes them, and you review and confirm the text. The app is in an early trial with invited
            testers. <strong className="text-foreground">During this trial, use invented patients and values only. Do not enter real patient
            information.</strong> CaseBook MD does not diagnose, predict outcomes or recommend treatment.
          </p>
          <p>
            During the trial the server also holds de-identified research records from a tester&rsquo;s institution, loaded
            by the developer with that tester; they name no person.
          </p>
        </Section>

        <Section title="Information we collect">
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-foreground">Your Google account email address and account ID,</strong> and the name on your Google account when it provides one. You sign in with Google, and we use these to confirm you are an invited tester. Your name, or your email address when there is no name, is shown to colleagues as the author of notes you share with them (see &ldquo;Sharing with colleagues&rdquo; below).</li>
            <li><strong className="text-foreground">Voice recordings and document photos.</strong> These are sent only when you are signed in and the app transcribes a recording or reads a photo.</li>
            <li><strong className="text-foreground">Note text:</strong> the transcript or reading of each recording or photo, your corrections, and the text you confirm.</li>
            <li><strong className="text-foreground">Timing information:</strong> when a recording or photo was captured, and your device&rsquo;s time zone.</li>
            <li><strong className="text-foreground">Your labels and filing:</strong> the patient, study and idea labels you create, exactly as you typed them, and which labels each note is filed under. We keep them so that the Ask feature can find your notes by patient, study or idea, and so that colleagues you share with see the same labels.</li>
            <li><strong className="text-foreground">A search index of your confirmed note text,</strong> used only to find the notes that can answer a question you ask.</li>
          </ul>
          <p>
            We do not collect your location, contacts, advertising data or usage analytics. The only device identifier we
            collect is the Firebase push token that lets us deliver team chat alerts (see &ldquo;Team chat and alerts&rdquo; below).
            We store it only for that purpose. At sign-out it is deleted from the phone and from our server; our server also
            removes it when Google reports it is no longer registered. The app contains no ads.
          </p>
        </Section>

        <Section title="Asking the AI about your notes">
          <p>
            When you ask a question in the app, the question and the text of the confirmed notes it may concern are sent to
            the AI provider. Before they are sent, the patient, study and idea labels in them are replaced by stand-ins such as
            &ldquo;Patient 1&rdquo; or &ldquo;Study 1&rdquo;, and the author of each note is not named. Our server keeps a record that a
            question was asked, when, and what it cost, but not the question, the answer or the note text. If you report an
            answer as wrong or unsafe, the question and the answer are stored with your report so we can look into it.
          </p>
        </Section>

        <Section title="Sharing with colleagues">
          <p>
            You can share a patient, study or idea with colleagues who are also invited testers, forming a team. Members of a
            team can read every note you file under the shared label, as the text you confirmed, together with the patient,
            study and idea labels on those notes exactly as you typed them, your name or email address as the author, and when
            the note was recorded. A team&rsquo;s Ask feature can read every member&rsquo;s shared notes. Invitations are sent to a
            colleague&rsquo;s email address; nothing is visible to them until they accept. Notes you have shared stay with the team
            after you leave or are removed, until you delete the note or the team&rsquo;s owner ends the team. We record team
            actions (created, invited, joined, left and so on) as codes, without names, labels or note text.
          </p>
        </Section>

        <Section title="Team chat and alerts">
          <p>
            If you share a patient, study or idea with colleagues, you and they can chat about it. Chat messages are stored on
            our server and are readable by members of that team until their author deletes them or the team ends. The
            team&rsquo;s Ask feature can read the chat to answer questions, and shows it as chat, not as a confirmed record. When a
            doctor asks the AI a question inside a shared team, the team&rsquo;s recent chat text is sent to the AI provider with
            the same treatment as notes: patient codes are replaced by stand-ins such as &ldquo;Patient 1&rdquo;, and authors are
            named only as &ldquo;Doctor 1&rdquo;, &ldquo;Doctor 2&rdquo; and so on.
          </p>
          <p>
            When a message arrives, your phone can show a &ldquo;New team message&rdquo; alert. Alerts are delivered through
            Google&rsquo;s Firebase Cloud Messaging and contain only an internal team identifier, never message text or names; your
            phone creates the alert wording itself. To deliver alerts, we store a Firebase device token for your phone. You can
            turn alerts off for each team in that team&rsquo;s Settings (&ldquo;Alert me about new messages&rdquo;).
          </p>
        </Section>

        <Section title="Information that stays on your phone">
          <p>
            Searches you run on your phone, the copies of your notes and recordings stored in the app, and notes you record
            before signing in are never sent to us. The one exception is a search in a shared study: it is sent to our
            server to search the notes your colleagues shared with you, and it is not kept. Uninstalling the app removes
            what is stored on your phone.
          </p>
        </Section>

        <Section title="How we use information">
          <p>
            We use your information only to run the app: to sign you in; to transcribe, read and store your notes so you can
            review and confirm them; to answer the questions you ask about your notes; and to show your shared notes and
            messages to the colleagues you share with. We do not sell your information or use it for advertising.
          </p>
        </Section>

        <Section title="Service providers">
          <p>We use these providers, which process data on our behalf, to run the app:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-foreground">Google</strong>: sign-in.</li>
            <li><strong className="text-foreground">Google Firebase Cloud Messaging</strong>: delivering team chat alerts. It receives your phone&rsquo;s device token and an internal team identifier, and the alert it delivers carries no message text or names.</li>
            <li><strong className="text-foreground">Cloudflare</strong>: hosting the CaseBook MD server and storing recordings, photos, note records, labels and team data.</li>
            <li>
              <strong className="text-foreground">Microsoft</strong>, through its Azure OpenAI Service: transcribing recordings, reading document photos, helping with corrections you request, and answering the questions you ask.
              According to Microsoft&rsquo;s documentation, prompts and outputs are not made available to OpenAI and are not used to train AI models.
              To detect misuse, Microsoft&rsquo;s abuse monitoring may store a sample of flagged prompts and outputs in the United States for review by authorized Microsoft staff.
              Transcription uses a global deployment, so recordings may be processed in any region where Microsoft runs that model; data Microsoft stores stays in the United States.
            </li>
          </ul>
        </Section>

        <Section title="Security">
          <p>
            Information is sent over encrypted (HTTPS) connections, stored privately, and the app&rsquo;s server is only
            accessible to invited, signed-in testers. No method of storage or transmission is completely secure.
          </p>
        </Section>

        <Section title="How long we keep information">
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-foreground">Recordings and photos:</strong> deleted automatically 7 days after you confirm the note.</li>
            <li><strong className="text-foreground">Confirmed notes:</strong> kept until you delete them in the app.</li>
            <li><strong className="text-foreground">Unconfirmed drafts, with their recordings or photos:</strong> deleted automatically 30 days after capture.</li>
            <li><strong className="text-foreground">Your labels and filing:</strong> kept until you change or remove them in the app.</li>
            <li><strong className="text-foreground">Shared notes and team chat messages:</strong> readable by the team until the note or message is deleted or the team ends.</li>
            <li><strong className="text-foreground">Your email address and name:</strong> kept while you are an invited tester.</li>
          </ul>
        </Section>

        <Section title="Your choices">
          <p>You can use the app to record and organize notes on your phone without signing in; nothing is sent to us until you do.</p>
          <p>To ask us to delete your information, or with any question about this policy, contact {mail}.</p>
        </Section>

        <Section title="Children">
          <p>
            CaseBook MD is intended for adult healthcare professionals. It is not directed at children, and we do not
            knowingly collect information from children.
          </p>
        </Section>

        <Section title="Changes">
          <p>We will update this policy when the app changes and show the new effective date above.</p>
        </Section>
      </div>
    </main>
  );
}
