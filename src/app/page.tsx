import { redirect } from "next/navigation";
import { resolveRoute } from "@/utils";

export default function Home({
  searchParams,
}: {
  searchParams?: Record<string, string | string[] | undefined>;
}) {
  const raw = searchParams?.code;
  const code = Array.isArray(raw) ? raw[0] : raw ?? null;

  const routeResolve = resolveRoute(code);

  if (routeResolve.action === "external") {
    return (
      <html>
        <head>
          <meta httpEquiv="refresh" content={`0;url=${routeResolve.url}`} />
        </head>
        <body>
          <p>Redirecting...</p>
          <script
            dangerouslySetInnerHTML={{
              __html: `location.replace(${JSON.stringify(routeResolve.url)});`,
            }}
          />
        </body>
      </html>
    );
  }

  if (routeResolve.action === "internal") {
    redirect(routeResolve.path);
  }

  return (
    <main style={{ padding: 24 }}>
      <h1>Home</h1>
      <p>Try <code>/?code=1</code>, <code>/?code=2</code>, or <code>/?code=3</code>.</p>
    </main>
  );
}
