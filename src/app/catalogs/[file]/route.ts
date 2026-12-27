import { catalogRows } from "@/components/catalog/records";

export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ file: "stars.json" }, { file: "galaxies.json" }];
}

export async function GET(_request: Request, { params }: RouteContext<"/catalogs/[file]">) {
  const { file } = await params;
  if (file !== "stars.json" && file !== "galaxies.json") return new Response(null, { status: 404 });
  return Response.json(catalogRows(file === "stars.json" ? "stars" : "galaxies"), {
    headers: { "X-Robots-Tag": "noindex" },
  });
}
