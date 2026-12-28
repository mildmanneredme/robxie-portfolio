import Link from "next/link";
import { Email, StudioPage, studioMeta } from "@/components/StudioPage";
import { studio } from "@/content/studio";

export const metadata = studioMeta("Otherwise privacy policy", "What the Otherwise app does with your information.");

export default function OtherwisePrivacy() {
  return (
    <StudioPage
      title="Otherwise privacy policy"
      app="otherwise"
      updated="26 December 2026"
      intro={
        <p>
          Your Otherwise journal and scores stay on your phone. When you use the AI coach, what you write or say in that
          session is sent to our server and OpenAI so the coach can answer. There are no ads, and we don’t sell your
          information.
        </p>
      }
    >
      <p>
        This policy covers the Otherwise apps for Android and iPhone. Otherwise is published by {studio.name}, the app
        studio of {studio.owner} (“we”). Contact: <Email subject="Otherwise privacy" />.
      </p>

      <h2>What stays on your phone</h2>
      <ul>
        <li>Your journal: the questions you work on, your positions and replies, your confidence, and the coach’s feedback.</li>
        <li>Your progress: scores, XP, level, streak, badges and settings.</li>
      </ul>
      <p>
        We can’t see or recover these. Otherwise keeps your journal and scores out of Android, iCloud and computer
        backups. On iPhone, the details used for daily reminders (challenge titles, your streak and the last day you
        practised) can be part of your iPhone backup.
      </p>

      <h2>Your account</h2>
      <p>
        The app makes an account by itself the first time you use the coach. There is nothing to fill in. We use it to
        give each person a fair free allowance and to control the coach’s running costs. On our server, an account holds:
      </p>
      <ul>
        <li>a random account code, and a scrambled (hashed) key for each phone that uses it;</li>
        <li>the date it was made, and counts of how much of your allowance you have used;</li>
        <li>
          a hashed ID for your phone, so that reinstalling carries on with the same allowance. On Android it is made
          from an ID given only to this app. On iPhone it is made from a random ID the app keeps in the phone’s
          keychain, which stays there after you delete the app. Neither can follow you in other apps.
        </li>
      </ul>
      <p>
        The account never holds your name, your email address, or anything you write or say. To stop people making many
        accounts, we also keep a scrambled form of the internet address an account was made from for about a day.
      </p>
      <h3>Google sign-in</h3>
      <p>
        Where it is offered, signing in with Google is optional and brings your account to another phone. Google tells
        us your Google account’s ID and email address. We keep only a hashed form of the ID. Your email address is
        passed to your phone so the app can show which account you used. Our server doesn’t store it.
      </p>

      <h2>What is sent when you use the coach</h2>
      <p>The coach is optional. Warm-up exercises work offline.</p>
      <h3>Typed sessions</h3>
      <p>
        The app sends the question, your position, your replies and your confidence ratings to our server. Our server
        passes them to OpenAI to write the coach’s reply or your scorecard. If you replay a reply, the part of the
        session it needs is sent in the same way. Our server doesn’t store or log what you send.
      </p>
      <h3>Coach memory</h3>
      <p>
        The app makes a short summary of recurring strengths, blind spots and the last thing you were asked to try. It
        can quote a few of your words. The summary is made on your phone and sent with your sessions, so the coach can
        work on your habits. Our server doesn’t store it. You can see it, clear it or turn it off under{" "}
        <strong>Coach memory</strong> in Settings.
      </p>
      <h3>Live voice</h3>
      <p>
        During a live voice session, the app sends your microphone audio straight to OpenAI, with the question, your
        position and the coach memory summary if it is on. OpenAI turns your speech into text and speaks back. The
        transcript is kept on your phone and sent for scoring like a typed session. We don’t record or keep the audio.
      </p>
      <h3>What OpenAI keeps</h3>
      <p>
        We ask OpenAI not to store typed sessions as application data. OpenAI doesn’t use this data to train its models
        by default, and may keep it for up to 30 days to check for abuse. See{" "}
        <a href="https://developers.openai.com/api/docs/guides/your-data">how OpenAI handles API data</a>.
      </p>

      <h2>Dictation, microphone and reminders</h2>
      <ul>
        <li>
          <strong>Dictation and read-aloud</strong> use your phone’s own speech features. Depending on your phone and
          language, Apple, Google or another speech provider may process the audio online under its own privacy policy.
          Otherwise receives only the text.
        </li>
        <li><strong>The microphone</strong> is used only while you speak an answer or a live session. The app asks first.</li>
        <li><strong>Daily reminders</strong> are optional and made on your phone.</li>
      </ul>

      <h2>Reporting a coach response</h2>
      <p>
        If you tap <strong>Report</strong>, the app sends us the coach’s words, the reason you pick, where in the app it
        happened and the app version. The coach’s words may quote a few of yours. We use reports to improve the coach
        and keep them for up to a year.
      </p>

      <h2>Usage counts and crash reports</h2>
      <p>To see whether the app works, it sends our server:</p>
      <ul>
        <li>
          daily counts of a few actions, such as opening the app or finishing a session, with the difficulty level, app
          version, date and a broad range for how long ago you first opened the app;
        </li>
        <li>the type of error, where in the app’s code it happened, and the app and system version.</li>
      </ul>
      <p>
        These carry no name, account code or device ID and are not connected to your account. They are kept as daily
        totals for up to 400 days. You can turn them off under <strong>Usage and crash reports</strong> in Settings.
      </p>
      <p>
        If you share diagnostics with Google or Apple in your phone’s settings, they may also give us crash and
        performance statistics under their own privacy policies.
      </p>

      <h2>Who handles information for us</h2>
      <ul>
        <li><strong>OpenAI</strong> runs the coach, scoring and live voice.</li>
        <li>
          <strong>Vercel</strong> hosts our server. It handles your internet address and basic request details to
          deliver requests, and may keep them briefly in its logs.
        </li>
        <li><strong>Upstash</strong> stores the account records, reports and daily totals described above.</li>
      </ul>
      <p>
        These companies may handle information in countries other than yours, including the United States. We don’t sell
        your information, share it for advertising, or track you across other apps and websites.
      </p>

      <h2>How long information is kept</h2>
      <ul>
        <li><strong>Your journal and progress:</strong> on your phone until you delete them or the app.</li>
        <li><strong>Your account:</strong> until you delete it, or 400 days after it was last used.</li>
        <li>
          <strong>After you delete your account:</strong> the record of allowance already used stays under a random
          number, with the hashed phone ID, for up to 90 days. This stops deletion from being a way to get another free
          allowance.
        </li>
        <li><strong>Reports about the coach:</strong> up to a year.</li>
        <li><strong>Usage and crash totals:</strong> up to 400 days.</li>
      </ul>

      <h2>Deleting your information</h2>
      <p>
        Follow the steps to <Link href="/studio/otherwise/delete-account">delete your Otherwise account</Link>. You can
        delete journal entries in the app. Uninstalling the app removes the whole journal.
      </p>

      <h2>Security</h2>
      <p>Information is encrypted while it travels between your phone, our server and the companies above.</p>

      <h2>Children</h2>
      <p>Otherwise is for adults aged 18 and over. We don’t knowingly collect information from children.</p>

      <h2>Your rights and questions</h2>
      <p>
        Depending on where you live, you may have rights to see, correct, delete or object to the use of your personal
        information, and to complain to your local privacy regulator. Email <Email subject="Otherwise privacy" />. Your
        account doesn’t say who you are, so we usually need the account code from Settings to find it. We use your
        address and message only to answer you and keep a record of the request.
      </p>

      <h2>Changes</h2>
      <p>If this policy changes, we will update this page and the date at the top. We will also tell you in the app about significant changes.</p>
    </StudioPage>
  );
}
