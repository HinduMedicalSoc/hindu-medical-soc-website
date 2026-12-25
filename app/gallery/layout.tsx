import { JsonLd, breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/gallery",
  title: "Photo Gallery of Events and Pillars | Hindu Medical Society",
  description:
    "Photos from the Hindu Medical Society of America: events, vision, and the four pillars of Networking, Sewa, Education and Research.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={breadcrumbs("Gallery", "/gallery")} />
      {children}
    </>
  );
}
