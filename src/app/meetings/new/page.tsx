import React from "react";
import Link from "next/link";
import { ArrowLeft, Mic } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";

export default function NewMeetingPage() {
  return (
    <AppShell
      title="New Recording"
      subtitle="Capture microphone or browser-tab audio for live transcription."
    >
      <div className="mx-auto max-w-3xl">
        <div className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-400">
            <Mic className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-white">
            Recording Studio
          </h2>
          <p className="mt-1.5 text-sm text-slate-400">
            Audio capture and live transcription controls will be mounted here.
          </p>
          <Link
            href="/dashboard"
            className="mt-6 inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Overview
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
