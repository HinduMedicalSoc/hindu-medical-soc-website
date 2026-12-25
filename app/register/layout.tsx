import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Svasthya 2025 Registration Payment | HMSA",
  description: "Registration payment form for Svasthya, the HMSA National Conference held July 11-13, 2025.",
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
