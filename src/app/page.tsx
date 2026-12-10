import ProtectedForm from "@/components/ProtectedForm";

const steps = [
  {
    title: "Bot Detector on the page",
    text: "One script in the root layout adds a hidden token to every form and collects behaviour signals: mouse, keyboard, headless-browser traits.",
  },
  {
    title: "Server-side check",
    text: "The Route Handler sends email, IP, text and the token to CleanTalk. The verdict comes back in about 200 ms with a reason and rule codes.",
  },
  {
    title: "No CAPTCHA for people",
    text: "Real visitors never see a puzzle. Blocked senders get a text reason under the form, and every request is visible in your CleanTalk dashboard.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12">
      <header className="mb-10 flex items-center justify-between">
        <span className="text-lg font-bold">Northwind Studio</span>
        <nav className="flex gap-4 text-sm">
          <a href="#contact">Contact</a>
          <a href="#order">Order a website</a>
          <a href="#how">How it works</a>
        </nav>
      </header>

      <section className="mb-12">
        <p className="mb-3 inline-block rounded-full border border-teal-600 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-teal-700">
          Next.js + CleanTalk Anti-Spam starter
        </p>
        <h1 className="text-4xl font-bold tracking-tight">Forms that reject spam, not visitors</h1>
        <p className="mt-3 max-w-2xl text-zinc-600">
          A sample agency site with two forms. Every submission is checked server-side by the CleanTalk Anti-Spam API
          before you do anything with it. Try the email <code className="rounded bg-zinc-200 px-1">stop_email@example.com</code>:
          CleanTalk always marks it as spam, so you can see the block without real spam.
        </p>
      </section>

      <div className="grid gap-8 md:grid-cols-2">
        <section id="contact">
          <ProtectedForm
            form="contact"
            title="Contact us"
            messageLabel="Message"
            messagePlaceholder="Tell us about your project"
          />
        </section>
        <section id="order">
          <ProtectedForm
            form="order"
            title="Order a website"
            messageLabel="What do you need"
            messagePlaceholder="Landing page, online store, number of pages, deadline"
          />
        </section>
      </div>

      <section id="how" className="mt-16">
        <h2 className="text-2xl font-semibold">How it works</h2>
        <ol className="mt-6 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
              <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-zinc-900 text-sm font-bold text-white">
                {i + 1}
              </span>
              <h3 className="font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-zinc-600">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <footer className="mt-16 border-t border-zinc-200 pt-6 text-sm text-zinc-500">
        Built with{" "}
        <a className="underline" href="https://www.npmjs.com/package/cleantalk-antispam">
          cleantalk-antispam
        </a>{" "}
        and Next.js App Router. Source:{" "}
        <a className="underline" href="https://github.com/CleanTalk/nextjs-cleantalk-antispam-starter">
          GitHub
        </a>
        . Get an access key at{" "}
        <a className="underline" href="https://cleantalk.org/register?product_name=anti-spam&platform=vercel_template">
          cleantalk.org
        </a>{" "}
        (7-day trial, no card).
      </footer>
    </main>
  );
}
