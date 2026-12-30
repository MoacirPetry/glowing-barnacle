"use client";

import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/react";

export function Header() {
  return (
    <header className="flex h-16 items-center justify-end gap-4 border-b px-4">
      <Show when="signed-out">
        <SignInButton mode="modal" />
        <SignUpButton mode="modal" />
      </Show>
      <Show when="signed-in">
        <UserButton />
      </Show>
    </header>
  );
}
