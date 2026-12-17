import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { BOOKING_URL } from "@/lib/site";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getCurrentUser } from "../auth";
import Sidebar from "../sidebar";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Clove OS · Customer console",
  description:
    "The Clove OS customer console: live tokens, requests, latency, and self-serve API keys.",
  robots: { index: false, follow: false },
};

// Supabase env vars missing: the gate cannot verify anyone. A quiet panel
// instead of an exception; the rest of the site keeps working.
const SEES = [
  ["01", "Usage", "Tokens in and out, requests and success rate across every key on the account."],
  ["02", "Keys", "Generate and revoke API keys yourself, one per environment."],
  ["03", "Latency", "Per-model latency, slowest first, so you know what to tune."],
];

function NotConfigured() {
  return (
    <div className="min-h-svh">
      <section>
        <div className="container-x max-w-2xl pt-12 pb-10 sm:pt-20">
          <p className="eyebrow">| · CUSTOMER CONSOLE · |</p>
          <h1 className="display mt-5 text-[clamp(2.2rem,4.6vw,3.2rem)] text-[var(--ink)]">
            Accounts are not configured yet.
          </h1>
          <p className="lead mt-6">
            The console signs you in with an email and password, and that
            service is not switched on for this deployment yet. Everything
            else on the site keeps working.
          </p>
          <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn btn-primary mt-9">
            Book a call
          </a>
        </div>
      </section>
      <section className="pb-24">
        <div className="container-x max-w-2xl">
          <p className="eyebrow">| · WHAT YOU WILL SEE HERE · |</p>
          <ul className="mt-6">
            {SEES.map(([n, t, b]) => (
              <li key={n} className="grid grid-cols-[48px_1fr] gap-3 border-t border-[var(--line)] py-6">
                <span className="mono text-xs text-[var(--faint)]">{n}</span>
                <div>
                  <h2 className="text-xl font-medium text-[var(--ink)]">{t}</h2>
                  <p className="mt-1 text-[var(--muted)]">{b}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

// Session gate: no live Supabase session, no console. Signed-in visitors get
// the console shell; the session user id scopes every store call below it.
export default async function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!isSupabaseConfigured()) {
    return <NotConfigured />;
  }

  const user = await getCurrentUser();
  if (!user) {
    redirect("/portal/login");
  }

  return (
    <div className="min-h-svh bg-[var(--paper)]">
      <div className="md:flex">
        <Sidebar email={user.email} />
        <div className="min-w-0 flex-1">
          <main className="mx-auto w-full max-w-6xl px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
