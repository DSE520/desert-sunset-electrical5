
import type { Metadata } from "next";
import "./globals.css";
import NavBar from "@/components/NavBar";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: `${site.name} — ${site.tagline}`,
  description: "Electrical services, panel upgrades, lighting, and maintenance plans in Oracle, AZ and surrounding areas.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <NavBar />
        <main className="container py-8">{children}</main>
        <footer className="container py-8 text-xs text-neutral-500">
          <div className="border-t pt-4 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between">
            <span>{site.name} · {site.roc} · {site.insurance}</span>
            <span><a href="tel:+15203495277">{site.phone}</a> • <a href={`mailto:${site.email}`}>{site.email}</a></span>
          </div>
        </footer>
      </body>
    </html>
  );
}
