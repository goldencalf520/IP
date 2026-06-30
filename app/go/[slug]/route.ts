import { NextRequest, NextResponse } from "next/server";
import { getToolBySlug, incrementToolClicks } from "@/lib/data";

/** 工具跳转中转：累加点击量后 302 到目标站。 */
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const tool = await getToolBySlug(slug);
  if (!tool) return NextResponse.redirect(new URL("/tools", _req.url));
  void incrementToolClicks(tool.id);
  return NextResponse.redirect(tool.url, { status: 302 });
}
