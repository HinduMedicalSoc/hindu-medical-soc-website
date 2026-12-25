import { JsonLd, ORG_ID, SITE_URL, breadcrumbs, pageMetadata } from "@/lib/seo";

const description =
  "Svasthya, the first HMSA National Conference, was held July 11-13, 2025 at Aum Ashram in San Antonio, Texas, with 46 attendees from 9 states.";

export const metadata = pageMetadata({
  path: "/conference",
  title: "Svasthya 2025: Hindu Healthcare Conference | HMSA",
  description,
  image: { url: "/conference-hero2.jpg", width: 2168, height: 1208, alt: "Svasthya, HMSA National Conference 2025" },
  card: "summary_large_image",
});

const jsonLd = {
  "@graph": [
    {
      "@type": "Event",
      "@id": `${SITE_URL}/conference#event`,
      name: "Svasthya: HMSA National Conference 2025",
      description,
      url: `${SITE_URL}/conference`,
      image: `${SITE_URL}/conference-hero2.jpg`,
      startDate: "2025-07-11",
      endDate: "2025-07-13",
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: {
        "@type": "Place",
        name: "Aum Ashram",
        address: { "@type": "PostalAddress", addressLocality: "San Antonio", addressRegion: "TX", addressCountry: "US" },
      },
      organizer: { "@id": ORG_ID },
      performer: [
        { "@type": "Person", name: "Dr. Jayesh Shah" },
        { "@type": "Person", name: "Dr. Hetal Nayak" },
      ],
    },
    breadcrumbs("Conference", "/conference"),
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={jsonLd} />
      {children}
    </>
  );
}
