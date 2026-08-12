import { desc } from "drizzle-orm";
import { getDb } from "../../../db";
import { inquiries } from "../../../db/schema";
import { jsonError, toRouteErrorMessage } from "../_lib";

export async function GET() {
  try {
    const db = getDb();
    const rows = await db.query.inquiries.findMany({
      with: {
        client: true,
        booking: true,
        assignedToUser: true,
      },
      orderBy: [desc(inquiries.createdAt), desc(inquiries.id)],
      limit: 50,
    });

    return Response.json({ inquiries: rows });
  } catch (error) {
    return Response.json({ error: toRouteErrorMessage(error) }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as {
      clientId?: number | null;
      bookingId?: number | null;
      assignedToUserId?: number | null;
      subject?: string | null;
      message?: string;
      channel?: string;
      status?: string;
    };

    const message = payload.message?.trim() ?? "";

    if (!message) {
      return jsonError("message is required");
    }

    const db = getDb();
    const [inquiry] = await db
      .insert(inquiries)
      .values({
        clientId: payload.clientId ?? null,
        bookingId: payload.bookingId ?? null,
        assignedToUserId: payload.assignedToUserId ?? null,
        subject: payload.subject?.trim() || null,
        message,
        channel: payload.channel?.trim() || "website_form",
        status: payload.status?.trim() || "new",
      })
      .returning();

    return Response.json({ inquiry }, { status: 201 });
  } catch (error) {
    return Response.json({ error: toRouteErrorMessage(error) }, { status: 500 });
  }
}
