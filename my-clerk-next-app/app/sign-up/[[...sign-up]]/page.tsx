import { Suspense } from "react";
import { SignUpClient } from "./sign-up-client";

export function generateStaticParams() {
  return [{ "sign-up": [] }];
}

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Suspense>
        <SignUpClient />
      </Suspense>
    </div>
  );
}
