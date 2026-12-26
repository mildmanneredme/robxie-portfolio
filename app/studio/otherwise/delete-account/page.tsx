import Link from "next/link";
import { Email, StudioPage, studioMeta } from "@/components/StudioPage";
import { studio } from "@/content/studio";

export const metadata = studioMeta("Delete your Otherwise account", "How to delete your Otherwise account and its data.");

export default function DeleteOtherwiseAccount() {
  return (
    <StudioPage
      title="Delete your Otherwise account"
      app="otherwise"
      intro={<p>You can delete your account for the Otherwise app, by {studio.name}, in the app or on the web. It can’t be undone.</p>}
    >
      <h2>In the app</h2>
      <ol>
        <li>Open Otherwise and go to <strong>Settings</strong>.</li>
        <li>Under your account, open <strong>Account options</strong>.</li>
        <li>Choose <strong>Delete account</strong> and confirm.</li>
      </ol>

      <h2>On the web</h2>
      <p>
        You need your account code, which is under <strong>Account options</strong> in the app, or the Google account
        you signed in with.
      </p>
      <p>
        <a className="studio-btn" href="https://otherwise-api.hellosoi.com/account.html">Open the deletion form</a>
      </p>

      <h2>By email</h2>
      <p>
        Email <Email subject="Delete my Otherwise account" /> with your account code. If you have already uninstalled
        the app and don’t have the code, we may not be able to tell which account is yours. An unused account is deleted
        by itself after 400 days.
      </p>

      <h2>What is deleted</h2>
      <ul>
        <li>Your account, its link to Google, and the sign-in for every phone, straight away.</li>
      </ul>

      <h2>What is kept, and for how long</h2>
      <ul>
        <li>
          The record of free allowance already used, under a random number with a hashed phone ID, for up to 90 days.
          This stops deletion from being a way to get another free allowance.
        </li>
        <li>
          Reports you sent about the coach, for up to a year, and usage and crash totals, for up to 400 days. These are
          not connected to your account, so we can’t tell which are yours.
        </li>
      </ul>

      <h2>Your journal and scores</h2>
      <p>
        These are only on your phone, so deleting your account doesn’t remove them. Delete entries in the app, or
        uninstall it to remove everything. You can choose <strong>Export my data</strong> in Settings first.
      </p>
      <p>Read the <Link href="/studio/otherwise/privacy">Otherwise privacy policy</Link> for more.</p>
    </StudioPage>
  );
}
