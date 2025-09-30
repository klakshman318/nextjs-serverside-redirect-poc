import { redirect } from "next/navigation";
import { resolveRoute } from "@/utils";

type PageProps = {
    params: { slug: string[] };
    searchParams?: { [key: string]: string | string[] | undefined };
};

export default function CatchAllPage({ searchParams }: PageProps) {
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
            <h1>No decision for this route</h1>
            <p>Pass a code in the query string to test, for example:</p>
            <ul>
                <li>/anything?code=1 → external Google</li>
                <li>/anything?code=2 → /login</li>
                <li>/anything?code=3 → /dashboard</li>
            </ul>
        </main>
    );
}
