import React from "react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head />
      <body>
        <main style={{ fontFamily: "system-ui, sans-serif", padding: 24 }}>{children}</main>
      </body>
    </html>
  );
}
