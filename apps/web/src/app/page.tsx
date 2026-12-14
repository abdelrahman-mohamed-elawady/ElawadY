import { CampaignSection } from "@/features/home/components/Campaign";
import { ChallengesSection } from "@/features/home/components/Challenges/ChallengesSection";
import { OurStorySection } from "@/features/home/components/Story/OurStorySection";
import { CategoriesSection } from "@/features/home/components/Categories";

export default function Home() {
  return (
    <>
      <main>
        <CampaignSection />
        <CategoriesSection />
        <ChallengesSection />
        <OurStorySection />
      </main>
    </>
  );
}
