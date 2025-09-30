import { NextResponse } from "next/server";
import { resolveRoute } from "@/utils";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");

  const routeResolve = resolveRoute(code);

  if (routeResolve.action === "external") {
    return NextResponse.redirect(routeResolve.url, 302);
  }

  if (routeResolve.action === "internal") {
    const target = new URL(routeResolve.path, url.origin).toString();
    return NextResponse.redirect(target, 302);
  }

  return NextResponse.json(
    { status: "no-decision", message: "No matching code" },
    { status: 200 }
  );
}
