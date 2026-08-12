import { eq } from "drizzle-orm";
import { getDb } from "../../../../db";
import { programs } from "../../../../db/schema";
import { jsonError, parseNumericId, toRouteErrorMessage } from "../../_lib";

export async function GET(_: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id: rawId } = await context.params;
    const id = parseNumericId(rawId);

    if (!id) {
      return jsonError("invalid program id");
    }

    const db = getDb();
    const program = await db.query.programs.findFirst({
      where: eq(programs.id, id),
      with: {
        destination: true,
        curator: true,
        bookings: true,
      },
    });

    if (!program) {
      return jsonError("program not found", 404);
    }

    return Response.json({ program });
  } catch (error) {
    return Response.json({ error: toRouteErrorMessage(error) }, { status: 500 });
  }
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id: rawId } = await context.params;
    const id = parseNumericId(rawId);

    if (!id) {
      return jsonError("invalid program id");
    }

    const payload = (await request.json()) as Record<string, unknown>;
    const updates: Record<string, unknown> = {
      updatedAt: new Date().toISOString(),
    };

    const fields = [
      "destinationId",
      "curatorId",
      "title",
      "slug",
      "category",
      "styleTag",
      "description",
      "durationDays",
      "durationNights",
      "basePriceCents",
      "currency",
      "minGuests",
      "maxGuests",
      "status",
      "coverImageUrl",
    ] as const;

    for (const field of fields) {
      if (field in payload) {
        updates[field] = payload[field];
      }
    }

    const db = getDb();
    const existing = await db.query.programs.findFirst({ where: eq(programs.id, id) });

    if (!existing) {
      return jsonError("program not found", 404);
    }

    await db.update(programs).set(updates).where(eq(programs.id, id));
    const program = await db.query.programs.findFirst({ where: eq(programs.id, id) });
    return Response.json({ program });
  } catch (error) {
    return Response.json({ error: toRouteErrorMessage(error) }, { status: 500 });
  }
}

export async function DELETE(_: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id: rawId } = await context.params;
    const id = parseNumericId(rawId);

    if (!id) {
      return jsonError("invalid program id");
    }

    const db = getDb();
    const existing = await db.query.programs.findFirst({ where: eq(programs.id, id) });

    if (!existing) {
      return jsonError("program not found", 404);
    }

    await db.delete(programs).where(eq(programs.id, id));
    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: toRouteErrorMessage(error) }, { status: 500 });
  }
}
