import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { EstimateProvider } from "@/components/EstimateProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CLINICIANS, STUDIO } from "@/data/veridian";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://veridian-dental.vercel.app";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-outfit",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF9F6" },
    { media: "(prefers-color-scheme: dark)", color: "#0C1618" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${STUDIO.name} | Surgical Implantology & Prosthodontics in Westlake Hills, Austin`,
    template: `%s | ${STUDIO.name}`,
  },
  description:
    "Specialist dental implant surgery, 3D CBCT planning, full-arch zirconia bridges, and conservative prosthodontic rehabilitation in Westlake Hills, Austin, TX.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: STUDIO.name,
    title: `${STUDIO.name} — Westlake Hills, Austin`,
    description:
      "Oral & maxillofacial surgery and specialist prosthodontics under one roof. Transparent itemized USD plans and 3D CBCT-guided implantology.",
    images: [
      {
        url: "/og-veridian.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Veridian Dental & Implant Studio — Specialist Implantology & Prosthodontics in Westlake Hills, Austin",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${STUDIO.name} — Westlake Hills, Austin`,
    description:
      "Surgical implantology and prosthodontic reconstruction in Austin, TX. Transparent fees and 3D CBCT diagnostics.",
    images: [
      {
        url: "/og-veridian.jpg",
        width: 1200,
        height: 630,
        alt: "Veridian Dental & Implant Studio — Westlake Hills, Austin",
      },
    ],
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('veridian-theme');
    if (stored === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

const clinicJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Dentist", "MedicalClinic"],
  name: STUDIO.name,
  description:
    "Illustrative clinical showcase for Veridian Dental & Implant Studio: oral & maxillofacial surgery, 3D CBCT-guided dental implants, full-arch zirconia bridges, and specialist prosthodontics in Westlake Hills, Austin, TX.",
  url: SITE_URL,
  image: `${SITE_URL}/og-veridian.jpg`,
  telephone: "+1-512-555-0194",
  email: STUDIO.email,
  priceRange: "$$$",
  medicalSpecialty: ["OralAndMaxillofacialSurgery", "Prosthodontics"],
  address: {
    "@type": "PostalAddress",
    streetAddress: STUDIO.addressLine1,
    addressLocality: "Westlake Hills",
    addressRegion: "TX",
    postalCode: "78746",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: STUDIO.coordinates.lat,
    longitude: STUDIO.coordinates.lng,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:30",
      closes: "17:00",
    },
  ],
  employee: CLINICIANS.map((c) => ({
    "@type": "Person",
    name: `${c.name}${c.credentials ? `, ${c.credentials}` : ""}`,
    jobTitle: c.role,
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${outfit.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-canvas text-ink antialiased flex flex-col">
        <ThemeProvider>
          <EstimateProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </EstimateProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
