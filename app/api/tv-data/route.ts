import { read } from "../../lib/liveCatalog";
import { tvPayload } from "../../lib/posMenu";

export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  const { body, headers } = tvPayload(await read(), new URL(request.url).searchParams.get("type"));
  return Response.json(body, { headers });
}
