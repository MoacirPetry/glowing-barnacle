import { Suspense } from "react";
import { SignInClient } from "./sign-in-client";

export function generateStaticParams() {
  return [{ "sign-in": [] }];
}

export default function SignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Suspense>
        <SignInClient />
      </Suspense>
    </div>
  );
}
