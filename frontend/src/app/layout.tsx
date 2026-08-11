import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "Antariksh Drishti — India's Air, Observed",
  description:
    "Satellite-derived Surface AQI & HCHO Hotspot Detection over India. Using INSAT-3D, Sentinel-5P, CPCB and ERA5 Reanalysis Data.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="app-shell">
          <Sidebar />
          <main className="main-content">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
