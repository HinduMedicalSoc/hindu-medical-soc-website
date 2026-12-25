import { pageMetadata } from "@/lib/seo";
import HomePage from "./HomePage";

export const metadata = pageMetadata({
  path: "/",
  title: "Hindu Medical Students, Residents and Physicians | HMSA",
  description:
    "The Hindu Medical Society of America (HMSA) is a community of medical students, residents and professionals who practice through Hindu Dharma.",
});

export default function Page() {
  return <HomePage />;
}
