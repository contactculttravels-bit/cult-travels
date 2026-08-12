import { eq } from "drizzle-orm";
import { getDb } from "../../../../db";
import { clients } from "../../../../db/schema";
import { jsonError, parseNumericId, toRouteErrorMessage } from "../../_lib";

export async function GET(_: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id: rawId } = await context.params;
    const id = parseNumericId(rawId);

    if (!id) {
      return jsonError("invalid client id");
    }

    const db = getDb();
    const client = await db.query.clients.findFirst({
      where: eq(clients.id, id),
      with: {
        bookings: true,
        inquiries: true,
      },
    });

    if (!client) {
      return jsonError("client not found", 404);
    }

    return Response.json({ client });
  } catch (error) {
    return Response.json({ error: toRouteErrorMessage(error) }, { status: 500 });
  }
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id: rawId } = await context.params;
    const id = parseNumericId(rawId);

    if (!id) {
      return jsonError("invalid client id");
    }

    const payload = (await request.json()) as Record<string, unknown>;
    const updates: Record<string, unknown> = {
      updatedAt: new Date().toISOString(),
    };

    const fields = [
      "firstName",
      "lastName",
      "email",
      "phone",
      "country",
      "city",
      "preferredLanguage",
      "travelerProfile",
      "notes",
    ] as const;

    for (const field of fields) {
      if (field in payload) {
        updates[field] = payload[field];
      }
    }

    const db = getDb();
    const existing = await db.query.clients.findFirst({ where: eq(clients.id, id) });

    if (!existing) {
      return jsonError("client not found", 404);
    }

    await db.update(clients).set(updates).where(eq(clients.id, id));
    const client = await db.query.clients.findFirst({ where: eq(clients.id, id) });
    return Response.json({ client });
  } catch (error) {
    return Response.json({ error: toRouteErrorMessage(error) }, { status: 500 });
  }
}

export async function DELETE(_: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id: rawId } = await context.params;
    const id = parseNumericId(rawId);

    if (!id) {
      return jsonError("invalid client id");
    }

    const db = getDb();
    const existing = await db.query.clients.findFirst({ where: eq(clients.id, id) });

    if (!existing) {
      return jsonError("client not found", 404);
    }

    await db.delete(clients).where(eq(clients.id, id));
    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: toRouteErrorMessage(error) }, { status: 500 });
  }
}
