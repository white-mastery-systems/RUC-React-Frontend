import PickleballDetailsPage from './detailsPage';
import { getTournaments, type Tournament as TournamentType } from "@/utils/services"


export async function generateStaticParams() {
  // Fetch all tournaments and return their IDs
  const tournaments = await getTournaments();
  return tournaments.map(t => ({ id: t._id.toString() }));
}

export default function Page({ params }: { params: { id: string } }) {
  return <PickleballDetailsPage id={params.id} />;
}