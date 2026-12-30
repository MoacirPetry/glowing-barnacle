"use client";

import { Show, SignInButton, SignUpButton } from "@clerk/react";

type DashboardCard = {
  title: string;
  description: string;
  badge: string;
  action: string;
  isDefined?: boolean;
};

const cards: DashboardCard[] = [
  {
    title: "Drugs Approved",
    description: "Browse FDA-approved drugs and their approval details.",
    badge: "FDA",
    action: "View approvals",
    isDefined: true,
  },
  ...Array.from({ length: 8 }, (_, index) => ({
    title: "To Be Defined",
    description: `Dashboard module ${index + 2} is ready for a purpose.`,
    badge: "TBD",
    action: "Coming soon",
  })),
];

function Card({ card, index }: { card: DashboardCard; index: number }) {
  return (
    <a
      href="#"
      onClick={(event) => event.preventDefault()}
      className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <span
            className={`flex h-11 w-11 items-center justify-center rounded-xl text-sm font-semibold ${
              card.isDefined
                ? "bg-blue-600 text-white"
                : "border border-dashed border-zinc-300 bg-zinc-50 text-zinc-400 dark:border-zinc-700 dark:bg-zinc-900"
            }`}
            aria-hidden="true"
          >
            {card.isDefined ? "FDA" : String(index + 1).padStart(2, "0")}
          </span>
          <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">
            {card.badge}
          </span>
        </div>
        <h2 className="mt-5 text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          {card.title}
        </h2>
        <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
          {card.description}
        </p>
      </div>
      <div className="mt-6 flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400">
        {card.action}
        <span
          className="transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        >
          &rarr;
        </span>
      </div>
    </a>
  );
}

export function Dashboard() {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 dark:bg-black">
      <Show when="signed-out">
        <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-6 py-24 text-center">
          <span className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
            Dashboard
          </span>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Sign in to view your dashboard
          </h1>
          <p className="mt-4 max-w-md text-base leading-7 text-zinc-600 dark:text-zinc-400">
            Access FDA-approved drug listings and the rest of your workspace
            once you&apos;re signed in.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <SignInButton mode="modal">
              <button className="rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-zinc-50 dark:text-black dark:hover:bg-zinc-200">
                Sign in
              </button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button className="rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900">
                Sign up
              </button>
            </SignUpButton>
          </div>
        </section>
      </Show>

      <Show when="signed-in">
        <main className="mx-auto w-full max-w-6xl px-6 py-12">
          <div className="mb-10">
            <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Dashboard
            </h1>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Your workspace modules, all in one place.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card, index) => (
              <Card key={index} card={card} index={index} />
            ))}
          </div>
        </main>
      </Show>
    </div>
  );
}
