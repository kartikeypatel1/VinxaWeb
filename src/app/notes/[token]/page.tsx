import React, { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

async function SharedNoteTokenContent({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  return (
    <div className="w-full max-w-lg rounded-xl border border-slate-800 bg-slate-900/70 p-8 text-center">
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-slate-800 bg-slate-900 text-sky-400">
        <FileText className="h-5 w-5" />
      </div>
      <h1 className="mt-4 text-lg font-semibold text-white">
        Shared Meeting Notes
      </h1>
      <p className="mt-1 text-xs text-slate-400">Token: {token}</p>
      <Link
        href="/dashboard"
        className="mt-6 inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </Link>
    </div>
  );
}

export default function SharedNoteTokenPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080d1a] px-4 text-slate-100">
      <Suspense
        fallback={
          <div className="h-48 w-full max-w-lg animate-pulse rounded-xl border border-slate-800 bg-slate-900/50" />
        }
      >
        <SharedNoteTokenContent params={params} />
      </Suspense>
    </main>
  );
}
