import { HomeExperience } from "@/components/HomeExperience";
import { getSiteContent } from "@/lib/content-store";

export const revalidate = 60;

export default async function HomePage() {
  const content = await getSiteContent();
  return <HomeExperience content={content} />;
}
