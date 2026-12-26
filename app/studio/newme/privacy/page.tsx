import { Email, StudioPage, studioMeta } from "@/components/StudioPage";
import { studio } from "@/content/studio";

export const metadata = studioMeta("NewMe privacy policy", "What the NewMe app does with your information.");

export default function NewMePrivacy() {
  return (
    <StudioPage
      title="NewMe privacy policy"
      app="newme"
      dated
      intro={
        <p>
          NewMe keeps your workouts, meals and health information on your phone. It has no account, no ads and no
          analytics, and it never sends your information to us.
        </p>
      }
    >
      <p>
        This policy covers the NewMe apps for Android, Wear OS watches and iPhone. NewMe is published by{" "}
        {studio.name}, the app studio of {studio.owner} (“we”). Contact: <Email subject="NewMe privacy" />.
      </p>

      <h2>What you put in the app</h2>
      <p>NewMe stores what you enter or import so it can show your plan and progress:</p>
      <ul>
        <li>workouts, sets, weights and personal bests;</li>
        <li>meals, recipes, calories and protein;</li>
        <li>your plans and any documents you import;</li>
        <li>body details you choose to give, such as sex, age, height, weight and goals;</li>
        <li>your settings.</li>
      </ul>
      <p>
        This stays in the app’s private storage. The Android app has no permission to use the internet. The iPhone app
        doesn’t connect to it. We can’t see your information.
      </p>

      <h2>Health Connect and Apple Health</h2>
      <p>
        Connecting is optional. You choose what NewMe may read from Health Connect on Android or Apple Health on
        iPhone: steps, workouts, sleep, weight and body fat. NewMe shows these readings while the app is open and
        doesn’t keep a copy of them.
      </p>
      <p>
        NewMe adds your finished workouts to Health Connect or Apple Health only if you turn on{" "}
        <strong>Share finished workouts</strong>. It adds the workout’s name, times and sets, plus heart rate and
        calories if they were recorded. Other health apps you have allowed can then read them there.
      </p>
      <p>
        We never use health information for advertising or marketing, never sell it, and never share it with anyone.
        You can withdraw access at any time in Health Connect or in the Health app.
      </p>

      <h2>Watch</h2>
      <p>
        If you use NewMe on a Wear OS watch and allow it, the watch records your heart rate and calories during a
        workout and sends them to your phone. They are kept on the phone with that workout, and are included in backups
        you make.
      </p>

      <h2>When information leaves the app</h2>
      <ul>
        <li>
          <strong>Backups you make.</strong> A backup file holds your NewMe data. It goes where you choose to save it.
          If you turn on automatic backup, NewMe keeps that file up to date. If you save it with a cloud service such
          as Google Drive or iCloud Drive, that service’s privacy policy applies.
        </li>
        <li>
          <strong>Videos you share.</strong> A progress video goes only to the app you pick.
        </li>
        <li>
          <strong>Your phone’s own backup.</strong> On Android, NewMe is left out of the phone’s automatic backup. On
          iPhone, NewMe’s data is part of your iPhone backup if you use one.
        </li>
        <li>
          <strong>Google and Apple.</strong> If you share diagnostics with Google or Apple in your phone’s settings,
          they may give us crash and performance statistics under their own privacy policies.
        </li>
      </ul>

      <h2>Notifications</h2>
      <p>If you allow them, NewMe uses notifications to show your workout and rest timer. They are made on your phone.</p>

      <h2 id="delete">Keeping and deleting your information</h2>
      <p>
        Your information stays on your phone until you delete it. You can delete meals, recipes and plans in the app.
        Workouts and sets you remove are hidden from your history but stay in the app’s storage, so that you can put
        them back.
      </p>
      <p>To delete everything:</p>
      <ol>
        <li>Uninstall NewMe, or clear its storage in Android’s settings.</li>
        <li>Delete any backup files you saved, and any old iPhone backups that include NewMe.</li>
        <li>
          Delete workouts you shared, if you want them gone, in Health Connect or Apple Health. You can also remove
          them in NewMe before uninstalling.
        </li>
      </ol>
      <p>There is no account to close, and we have nothing to delete on our side.</p>

      <h2>Security</h2>
      <p>
        Your phone’s own protections keep other apps out of NewMe’s private storage. Backup files are not encrypted by
        NewMe, so save them somewhere you trust.
      </p>

      <h2>Children</h2>
      <p>NewMe is meant for people aged 16 and over and is not directed at children.</p>

      <h2>If you email us</h2>
      <p>We use your address and message only to reply and to keep a record of the request. You can ask us to delete them.</p>

      <h2>Your rights and questions</h2>
      <p>
        Depending on where you live, you may have rights to see, correct or delete personal information. Because
        NewMe’s data is only with you, you can do this on your phone. For anything else, email{" "}
        <Email subject="NewMe privacy" />.
      </p>

      <h2>Changes</h2>
      <p>If this policy changes, we will update this page and the date at the top.</p>
    </StudioPage>
  );
}
