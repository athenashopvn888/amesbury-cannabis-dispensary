import { getCatalog } from "../lib/liveCatalog";
export const dynamic = "force-dynamic";
import TvBoard from "../components/TvBoard";
export const metadata = { title: "Flower Menu Board", robots: { index: false, follow: false } };
export default async function TvPage() {
  const { FLOWERS, ITEMS } = await getCatalog();
  return <TvBoard products={[...FLOWERS, ...ITEMS]} mode="flower" />; }
