import React, { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";

async function MeetingDetailContent({
  params,
}: {
  params: Promise<{ meetingId: string }>;
}) {
  const { meetingId } = await params;

  return (
    <div className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-8">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-sky-400">
          <FileText className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-base font-semibold text-white">{meetingId}</h2>
          <p className="text-xs text-slate-400">
            Transcript, AI summary, decisions, and action items view
          </p>
        </div>
      </div>

      <div className="mt-6">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Overview
        </Link>
      </div>
    </div>
  );
}

export default function MeetingDetailPage({
  params,
}: {
  params: Promise<{ meetingId: string }>;
}) {
  return (
    <AppShell
      title="Meeting Intelligence"
      subtitle="Viewing meeting transcript, summary, and action items."
    >
      <div className="mx-auto max-w-4xl">
        <Suspense
          fallback={
            <div className="h-40 animate-pulse rounded-xl border border-slate-800 bg-slate-900/50" />
          }
        >
          <MeetingDetailContent params={params} />
        </Suspense>
      </div>
    </AppShell>
  );
}
