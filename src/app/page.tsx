import { getPortfolioContent } from "@/data";
import { PortfolioStudio } from "@/components/PortfolioStudio";

export default function HomePage() {
  const content = getPortfolioContent("es");
  return <PortfolioStudio content={content} />;
}
