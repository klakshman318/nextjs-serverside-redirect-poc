export type RouteResolution =
    | { action: "external"; url: string }
    | { action: "internal"; path: string }
    | { action: "none" };

export function resolveRoute(code?: string | null): RouteResolution {
    switch (code) {
        case "1":
            return { action: "external", url: "https://www.google.com" };
        case "2":
            return { action: "internal", path: "/login" };
        case "3":
            return { action: "internal", path: "/dashboard" };
        default:
            return { action: "none" };
    }
}
