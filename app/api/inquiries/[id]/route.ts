import { eq } from "drizzle-orm";
import { getDb } from "../../../../db";
import { inquiries } from "../../../../db/schema";
import { jsonError, parseNumericId, toRouteErrorMessage } from "../../_lib";

export async function GET(_: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id: rawId } = await context.params;
    const id = parseNumericId(rawId);

    if (!id) {
      return jsonError("invalid inquiry id");
    }

    const db = getDb();
    const inquiry = await db.query.inquiries.findFirst({
      where: eq(inquiries.id, id),
      with: {
        client: true,
        booking: true,
        assignedToUser: true,
      },
    });

    if (!inquiry) {
      return jsonError("inquiry not found", 404);
    }

    return Response.json({ inquiry });
  } catch (error) {
    return Response.json({ error: toRouteErrorMessage(error) }, { status: 500 });
  }
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id: rawId } = await context.params;
    const id = parseNumericId(rawId);

    if (!id) {
      return jsonError("invalid inquiry id");
    }

    const payload = (await request.json()) as Record<string, unknown>;
    const updates: Record<string, unknown> = {
      updatedAt: new Date().toISOString(),
    };

    const fields = [
      "clientId",
      "bookingId",
      "assignedToUserId",
      "subject",
      "message",
      "channel",
      "status",
    ] as const;

    for (const field of fields) {
      if (field in payload) {
        updates[field] = payload[field];
      }
    }

    const db = getDb();
    const existing = await db.query.inquiries.findFirst({ where: eq(inquiries.id, id) });

    if (!existing) {
      return jsonError("inquiry not found", 404);
    }

    await db.update(inquiries).set(updates).where(eq(inquiries.id, id));
    const inquiry = await db.query.inquiries.findFirst({ where: eq(inquiries.id, id) });
    return Response.json({ inquiry });
  } catch (error) {
    return Response.json({ error: toRouteErrorMessage(error) }, { status: 500 });
  }
}

export async function DELETE(_: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id: rawId } = await context.params;
    const id = parseNumericId(rawId);

    if (!id) {
      return jsonError("invalid inquiry id");
    }

    const db = getDb();
    const existing = await db.query.inquiries.findFirst({ where: eq(inquiries.id, id) });

    if (!existing) {
      return jsonError("inquiry not found", 404);
    }

    await db.delete(inquiries).where(eq(inquiries.id, id));
    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: toRouteErrorMessage(error) }, { status: 500 });
  }
}
