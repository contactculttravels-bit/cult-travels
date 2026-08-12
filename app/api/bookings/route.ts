import { desc } from "drizzle-orm";
import { getDb } from "../../../db";
import { bookings } from "../../../db/schema";
import { jsonError, toRouteErrorMessage } from "../_lib";

export async function GET() {
  try {
    const db = getDb();
    const rows = await db.query.bookings.findMany({
      with: {
        client: true,
        program: true,
        curator: true,
        payments: true,
      },
      orderBy: [desc(bookings.createdAt), desc(bookings.id)],
      limit: 50,
    });

    return Response.json({ bookings: rows });
  } catch (error) {
    return Response.json({ error: toRouteErrorMessage(error) }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as {
      bookingCode?: string;
      clientId?: number;
      programId?: number | null;
      curatorId?: number | null;
      assignedToUserId?: number | null;
      status?: string;
      source?: string;
      startDate?: string | null;
      endDate?: string | null;
      guestCount?: number;
      budgetMinCents?: number | null;
      budgetMaxCents?: number | null;
      totalAmountCents?: number;
      depositAmountCents?: number;
      currency?: string;
      originCountry?: string | null;
      specialRequests?: string;
      internalNotes?: string;
    };

    const bookingCode = payload.bookingCode?.trim() ?? "";
    const clientId = payload.clientId;

    if (!bookingCode) {
      return jsonError("bookingCode is required");
    }

    if (!clientId || clientId <= 0) {
      return jsonError("clientId is required");
    }

    const db = getDb();
    const [booking] = await db
      .insert(bookings)
      .values({
        bookingCode,
        clientId,
        programId: payload.programId ?? null,
        curatorId: payload.curatorId ?? null,
        assignedToUserId: payload.assignedToUserId ?? null,
        status: payload.status?.trim() || "inquiry",
        source: payload.source?.trim() || "website",
        startDate: payload.startDate ?? null,
        endDate: payload.endDate ?? null,
        guestCount: payload.guestCount ?? 2,
        budgetMinCents: payload.budgetMinCents ?? null,
        budgetMaxCents: payload.budgetMaxCents ?? null,
        totalAmountCents: payload.totalAmountCents ?? 0,
        depositAmountCents: payload.depositAmountCents ?? 0,
        currency: payload.currency?.trim() || "EUR",
        originCountry: payload.originCountry ?? null,
        specialRequests: payload.specialRequests?.trim() || "",
        internalNotes: payload.internalNotes?.trim() || "",
      })
      .returning();

    return Response.json({ booking }, { status: 201 });
  } catch (error) {
    return Response.json({ error: toRouteErrorMessage(error) }, { status: 500 });
  }
}
