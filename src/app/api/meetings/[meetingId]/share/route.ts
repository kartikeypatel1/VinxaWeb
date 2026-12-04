import { NextResponse } from "next/server";

export async function POST(
  _request: Request,
  context: { params: Promise<{ meetingId: string }> }
) {
  const { meetingId } = await context.params;
  return NextResponse.json({ meetingId, shared: true }, { status: 200 });
}
