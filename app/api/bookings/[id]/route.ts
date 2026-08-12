import { eq } from "drizzle-orm";
import { getDb } from "../../../../db";
import { bookings } from "../../../../db/schema";
import { jsonError, parseNumericId, toRouteErrorMessage } from "../../_lib";

export async function GET(_: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id: rawId } = await context.params;
    const id = parseNumericId(rawId);

    if (!id) {
      return jsonError("invalid booking id");
    }

    const db = getDb();
    const booking = await db.query.bookings.findFirst({
      where: eq(bookings.id, id),
      with: {
        client: true,
        program: true,
        curator: true,
        travelers: true,
        inquiries: true,
        payments: true,
      },
    });

    if (!booking) {
      return jsonError("booking not found", 404);
    }

    return Response.json({ booking });
  } catch (error) {
    return Response.json({ error: toRouteErrorMessage(error) }, { status: 500 });
  }
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id: rawId } = await context.params;
    const id = parseNumericId(rawId);

    if (!id) {
      return jsonError("invalid booking id");
    }

    const payload = (await request.json()) as Record<string, unknown>;
    const updates: Record<string, unknown> = {
      updatedAt: new Date().toISOString(),
    };

    const fields = [
      "bookingCode",
      "clientId",
      "programId",
      "curatorId",
      "assignedToUserId",
      "status",
      "source",
      "startDate",
      "endDate",
      "guestCount",
      "budgetMinCents",
      "budgetMaxCents",
      "totalAmountCents",
      "depositAmountCents",
      "currency",
      "originCountry",
      "specialRequests",
      "internalNotes",
    ] as const;

    for (const field of fields) {
      if (field in payload) {
        updates[field] = payload[field];
      }
    }

    const db = getDb();
    const existing = await db.query.bookings.findFirst({ where: eq(bookings.id, id) });

    if (!existing) {
      return jsonError("booking not found", 404);
    }

    await db.update(bookings).set(updates).where(eq(bookings.id, id));

    const booking = await db.query.bookings.findFirst({ where: eq(bookings.id, id) });
    return Response.json({ booking });
  } catch (error) {
    return Response.json({ error: toRouteErrorMessage(error) }, { status: 500 });
  }
}

export async function DELETE(_: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id: rawId } = await context.params;
    const id = parseNumericId(rawId);

    if (!id) {
      return jsonError("invalid booking id");
    }

    const db = getDb();
    const existing = await db.query.bookings.findFirst({ where: eq(bookings.id, id) });

    if (!existing) {
      return jsonError("booking not found", 404);
    }

    await db.delete(bookings).where(eq(bookings.id, id));
    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: toRouteErrorMessage(error) }, { status: 500 });
  }
}
