import { NextResponse } from "next/server";

export async function GET(
  _request: Request,
  context: { params: Promise<{ meetingId: string }> }
) {
  const { meetingId } = await context.params;
  return NextResponse.json({ meetingId }, { status: 200 });
}
