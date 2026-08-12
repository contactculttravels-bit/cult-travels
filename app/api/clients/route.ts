import { desc } from "drizzle-orm";
import { getDb } from "../../../db";
import { clients } from "../../../db/schema";
import { jsonError, toRouteErrorMessage } from "../_lib";

export async function GET() {
  try {
    const db = getDb();
    const rows = await db.query.clients.findMany({
      with: {
        bookings: true,
        inquiries: true,
      },
      orderBy: [desc(clients.createdAt), desc(clients.id)],
      limit: 50,
    });

    return Response.json({ clients: rows });
  } catch (error) {
    return Response.json({ error: toRouteErrorMessage(error) }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as {
      firstName?: string;
      lastName?: string;
      email?: string;
      phone?: string | null;
      country?: string | null;
      city?: string | null;
      preferredLanguage?: string;
      travelerProfile?: string;
      notes?: string;
    };

    const firstName = payload.firstName?.trim() ?? "";
    const lastName = payload.lastName?.trim() ?? "";
    const email = payload.email?.trim() ?? "";

    if (!firstName) {
      return jsonError("firstName is required");
    }

    if (!lastName) {
      return jsonError("lastName is required");
    }

    if (!email) {
      return jsonError("email is required");
    }

    const db = getDb();
    const [client] = await db
      .insert(clients)
      .values({
        firstName,
        lastName,
        email,
        phone: payload.phone ?? null,
        country: payload.country ?? null,
        city: payload.city ?? null,
        preferredLanguage: payload.preferredLanguage?.trim() || "en",
        travelerProfile: payload.travelerProfile?.trim() || "couple",
        notes: payload.notes?.trim() || "",
      })
      .returning();

    return Response.json({ client }, { status: 201 });
  } catch (error) {
    return Response.json({ error: toRouteErrorMessage(error) }, { status: 500 });
  }
}
