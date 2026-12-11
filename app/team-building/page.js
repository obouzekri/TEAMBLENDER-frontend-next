import TeamBuildingGuide from '@/components/TeamBuildingGuide';
import { getSeoRequest } from '@/lib/seoRequest';
import { getTeamBuildingHub } from '@/lib/teamBuildingGuides';

export default async function TeamBuildingPage() {
  const { locale } = await getSeoRequest();
  return <TeamBuildingGuide content={getTeamBuildingHub(locale)} locale={locale} pathname="/team-building" />;
}
