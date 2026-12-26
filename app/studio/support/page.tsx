import Link from "next/link";
import { Email, StudioPage, studioMeta } from "@/components/StudioPage";
import { studio } from "@/content/studio";

export const metadata = studioMeta("Support", `Get help with NewMe and Otherwise, from ${studio.name}.`);

export default function Support() {
  return (
    <StudioPage
      title="Support"
      intro={<p>Need help with NewMe or Otherwise? Email {studio.name} at <Email subject="App support" />.</p>}
    >
      <p>
        Please say which app you use, its version, your phone model and what happened. Leave out health details,
        passwords and anything private from your journal.
      </p>

      <h2 id="newme">NewMe</h2>
      <h3>Moving to a new phone</h3>
      <p>
        Your data stays on your phone, so take it with you as a file. Choose <strong>Export everything</strong> in NewMe’s settings, copy the
        file to the new phone, then choose <strong>Restore from backup</strong> there.
      </p>
      <h3>Steps, sleep or weight are missing</h3>
      <p>
        Check that NewMe is allowed to read them in Health Connect on Android, or in the Health app on iPhone. On
        Android, these readings need Android 14 or later.
      </p>
      <h3>Deleting your data</h3>
      <p>
        NewMe has no account and we hold none of your data. The{" "}
        <Link href="/studio/newme/privacy#delete">NewMe privacy policy</Link> explains how to delete everything from
        your phone.
      </p>

      <h2 id="otherwise">Otherwise</h2>
      <h3>The coach isn’t answering</h3>
      <p>
        The coach needs an internet connection, and free use has a limit. Your remaining allowance is shown in the
        app’s settings. Warm-up exercises work offline.
      </p>
      <h3>Keeping a copy of your journal</h3>
      <p>
        Choose <strong>Export my data</strong> in Settings. Your journal is only on your phone, so we can’t recover it
        if you delete the app.
      </p>
      <h3>The coach said something wrong or harmful</h3>
      <p>Tap <strong>Report</strong> on the coach’s response. The coach is an AI and can make mistakes.</p>
      <h3>Deleting your account</h3>
      <p>Follow the steps to <Link href="/studio/otherwise/delete-account">delete your Otherwise account</Link>.</p>
    </StudioPage>
  );
}
