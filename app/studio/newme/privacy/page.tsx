import type { Metadata } from "next";

/** NewMe's settings, App Store Connect and Play Console link to this address, so it must not move. */
const CONTACT = "robert.s.xie@gmail.com";
const UPDATED = "28 December 2026";

export const metadata: Metadata = {
  title: "NewMe privacy policy",
  description: "What NewMe keeps on your phone, what it reads from Apple Health and Health Connect, and how to delete it.",
};

export default function NewMePrivacy() {
  return (
    <article className="pb-28">
      <header className="wrap pt-10 sm:pt-16">
        <h1 className="title-1">NewMe privacy policy</h1>
        <p className="mt-6 max-w-3xl text-[clamp(1.25rem,2.2vw,1.75rem)] leading-[1.4] tracking-[-0.015em] text-ink-2">
          NewMe keeps your training, meals and health information on your own device. I don’t receive any of it from the app.
        </p>
        <p className="mt-6 text-ink-2">Last updated {UPDATED}</p>
      </header>

      <Section title="The short version">
        <List
          items={[
            "NewMe has no account and no server, and it never connects to the internet.",
            "It has no ads, analytics or tracking.",
            "Your information leaves the app only when you export, share or back it up, or when you turn on sharing with Apple Health or Health Connect.",
            "Deleting the app deletes what it stored on that device.",
          ]}
        />
      </Section>

      <Section title="Who this covers">
        <p>
          NewMe is made by Robert Xie (“I” and “me” below). This policy covers the NewMe app on iPhone and Android, and
          its companion app for Wear OS watches.
        </p>
      </Section>

      <Section title="What NewMe stores">
        <p>NewMe stores these on your device so that it can build your plan and show your progress:</p>
        <List
          items={[
            "Your answers when it builds a plan: goal, experience, training days, equipment, and any areas of your body to go easy on.",
            "Workouts, sets, weights and personal bests.",
            "Meals, recipes and notes you add, and your calorie and protein targets.",
            "If you use the calorie helper: sex, age, height, weight, goal weight and activity level.",
            "Any plan or reference notes you import, which may include health details you wrote in them.",
            "On Android with the watch app: heart rate and calories recorded during your workouts.",
            "Your settings.",
          ]}
        />
        <p>All of this is optional, and NewMe uses it only for the features you see in the app.</p>
      </Section>

      <Section title="Apple Health and Health Connect">
        <p>
          If you connect Apple Health on iPhone or Health Connect on Android, you choose which of these NewMe may read:
        </p>
        <List
          items={[
            "Steps, to show today’s total.",
            "Workouts, to show your latest one and to avoid sharing the same session twice.",
            "Sleep, to show last night and in your weekly review.",
            "Weight and body fat, to show trends. Weight is also used in your weekly review and to suggest calorie targets.",
          ]}
        />
        <p>
          NewMe reads these while you use the app and doesn’t keep a copy, with one exception. The calorie helper can
          fill in your latest weight, and if you save the helper, that number is stored with your other answers.
        </p>
        <p>
          NewMe adds to Apple Health or Health Connect only if you turn on “Share finished workouts”, which is off to
          begin with. It then adds each finished workout’s name, times, exercises and sets, plus heart rate and calories
          if they were recorded. Other apps you’ve allowed to read that data can then see it.
        </p>
        <p>
          Health information is used only for these features. It’s never used for advertising or marketing, and I never
          sell it or pass it to anyone.
        </p>
      </Section>

      <Section title="The watch app">
        <p>
          On Android, the watch app can record heart rate and calories while a workout is open, if you allow it. The
          recording goes from the watch to your phone when they’re close to each other, carried by Google Play services on
          your devices. It waits on the watch until the phone has it. It isn’t sent to me.
        </p>
      </Section>

      <Section title="When information leaves the app">
        <List
          items={[
            "Backup files. If you export a backup or turn on automatic backup, NewMe saves a file where you choose. It holds everything listed under “What NewMe stores” and isn’t encrypted, so keep it somewhere private. If you pick a cloud folder, that service’s own privacy policy applies.",
            "iPhone backups. If you back up your iPhone to iCloud or a computer, NewMe’s data is part of that backup, like other apps’ data. On Android, NewMe is left out of the phone’s automatic cloud backup.",
            "Videos. If you make a time-lapse video, it goes only to the app or place you pick. On Android a copy is also saved in your Downloads folder.",
            "The lock screen. During a workout, your exercise and rest timer can show on the lock screen. You can turn this off in Settings.",
          ]}
        />
      </Section>

      <Section title="What I can see">
        <p>The app itself sends me nothing. I can receive a little information in other ways:</p>
        <List
          items={[
            "Apple and Google give developers download numbers. If your phone is set to share diagnostics with developers, they may also pass on crash reports.",
            "If you test NewMe through TestFlight, Apple gives me crash reports, basic details about your device and how you used the test version, and any feedback you send. This can include your name and email address.",
            "If you email me, I get your address and what you wrote. I use it only to reply and to fix the problem, and I’ll delete it if you ask.",
          ]}
        />
        <p>
          This web page is hosted by Vercel, which handles basic connection details such as your IP address in order to
          show it to you.
        </p>
      </Section>

      <Section title="Keeping and deleting your information">
        <p>NewMe keeps your information on your device until you delete it. You’re in control of it:</p>
        <List
          items={[
            "Delete meals, recipes, plans and imported notes inside the app.",
            "Remove a set or workout to take it out of your history and progress. The app keeps a hidden record of it on your device until you delete the app.",
            "Delete everything by deleting NewMe. On Android you can also clear its storage in the phone’s settings. If you use the watch app, delete it there too.",
            "Delete backup files and videos yourself, wherever you saved them. Older iPhone backups may still hold NewMe’s data until you delete those.",
          ]}
        />
        <p>
          You can stop NewMe reading or adding health information at any time in the Apple Health or Health Connect
          permissions. Turning off “Share finished workouts” leaves the workouts already shared. To take one back, remove
          that workout in NewMe while it still has permission, or delete it in Apple Health or Health Connect.
        </p>
        <p>Because the app sends me nothing, I have no copy of your workouts, meals or health information to delete.</p>
      </Section>

      <Section title="Security">
        <p>
          NewMe keeps your information in private storage that other apps can’t normally open. Your phone’s passcode and
          encryption protect it too, so use a screen lock.
        </p>
      </Section>

      <Section title="Children">
        <p>NewMe isn’t meant for children under 13, and I don’t knowingly collect information from them.</p>
      </Section>

      <Section title="Changes and contact">
        <p>
          If NewMe starts handling information differently, I’ll update this page and the date at the top before the
          change reaches you.
        </p>
        <p>
          Questions about privacy? Write to{" "}
          <a href={`mailto:${CONTACT}`} className="underline underline-offset-4">{CONTACT}</a>.
        </p>
      </Section>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="wrap mt-16 grid gap-x-16 gap-y-5 md:grid-cols-[1fr_2fr]">
      <h2 className="title-3">{title}</h2>
      <div className="min-w-0 max-w-[44rem] space-y-5">{children}</div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2.5 pl-5 marker:text-ink-2">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}
