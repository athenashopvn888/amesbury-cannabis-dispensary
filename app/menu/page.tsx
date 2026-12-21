import { getCatalog } from "../lib/liveCatalog";
export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import Link from "next/link";
import MenuBrowser from "../components/MenuBrowser";
import SiteChrome from "../components/SiteChrome";

export const metadata: Metadata = { title: "Cannabis Menu in North York", description: "Browse the current Amesbury Cannabis Dispensary menu, including flower, pre-rolls, edibles, vapes and accessories at 1575 Lawrence Ave W." };

export default async function MenuPage() {
  const { PRODUCTS } = await getCatalog();

  return <SiteChrome><main><section className="pageHero menuHero"><p className="kicker">CURRENT AMESBURY MENU</p><h1>Browse what is available.</h1><p>Compare in-store prices and available pack sizes.</p><div className="actions"><Link href="/menu/easy">Open easy mobile view</Link><Link className="outline" href="/delivery">Order for delivery</Link></div><small>Adults 19+.</small></section><MenuBrowser products={PRODUCTS} /></main></SiteChrome>;
}
