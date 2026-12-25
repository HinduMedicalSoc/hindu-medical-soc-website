import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AuthProvider } from "@/app/auth/AuthContext";
import { JsonLd, LOGO, ORG_ID, SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: "Hindu Medical Society of America (HMSA), a community of medical students, residents and professionals.",
  icons: {
    icon: "/favicon.ico",
  },
};

const jsonLd = {
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE_NAME,
      alternateName: "HMSA",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}${LOGO.url}`,
      description:
        "A community of medical students, residents, and professionals committed to practicing medicine through the principles of Hindu Dharma.",
      email: "hindumedicalsoc@gmail.com",
      sameAs: ["https://www.instagram.com/hindumedicalsoc/"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: "HMSA",
      url: `${SITE_URL}/`,
      publisher: { "@id": ORG_ID },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en'>
      <body>
        <JsonLd data={jsonLd} />
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
