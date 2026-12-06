import { executeDeliveryQuery } from "@architect-lab/experience-edge";

export async function POST(request: Request) {
  const input = await request.json().catch(() => null);
  if (typeof input?.query !== "string" || !input.query.trim() || input.query.length > 1500) {
    return Response.json({ errors: [{ message: "Provide a GraphQL query of up to 1500 characters." }] }, { status: 400 });
  }
  return Response.json(await executeDeliveryQuery(input.query, "HTTP API"));
}
