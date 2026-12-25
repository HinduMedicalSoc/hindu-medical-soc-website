import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Svasthya 2025 Travel Form | HMSA",
  description: "Travel and lodging form for registered attendees of Svasthya, the HMSA National Conference 2025.",
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
