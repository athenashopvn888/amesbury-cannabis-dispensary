import { getCatalog } from "../lib/liveCatalog";
export const dynamic = "force-dynamic";
import TvBoard from "../components/TvBoard";
export const metadata = { title: "Items Menu Board", robots: { index: false, follow: false } };
export default async function Tv2Page() {
  const { ITEMS } = await getCatalog();
  return <TvBoard products={ITEMS} mode="items" />; }
