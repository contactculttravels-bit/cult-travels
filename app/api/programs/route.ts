import { desc } from "drizzle-orm";
import { getDb } from "../../../db";
import { programs } from "../../../db/schema";
import { jsonError, toRouteErrorMessage } from "../_lib";

export async function GET() {
  try {
    const db = getDb();
    const rows = await db.query.programs.findMany({
      with: {
        destination: true,
        curator: true,
        bookings: true,
      },
      orderBy: [desc(programs.createdAt), desc(programs.id)],
      limit: 50,
    });

    return Response.json({ programs: rows });
  } catch (error) {
    return Response.json({ error: toRouteErrorMessage(error) }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as {
      destinationId?: number;
      curatorId?: number | null;
      title?: string;
      slug?: string;
      category?: string;
      styleTag?: string | null;
      description?: string;
      durationDays?: number | null;
      durationNights?: number | null;
      basePriceCents?: number;
      currency?: string;
      minGuests?: number;
      maxGuests?: number;
      status?: string;
      coverImageUrl?: string | null;
    };

    const title = payload.title?.trim() ?? "";
    const slug = payload.slug?.trim() ?? "";
    const destinationId = payload.destinationId;

    if (!title) {
      return jsonError("title is required");
    }

    if (!slug) {
      return jsonError("slug is required");
    }

    if (!destinationId || destinationId <= 0) {
      return jsonError("destinationId is required");
    }

    const db = getDb();
    const [program] = await db
      .insert(programs)
      .values({
        destinationId,
        curatorId: payload.curatorId ?? null,
        title,
        slug,
        category: payload.category?.trim() || "wine_experience",
        styleTag: payload.styleTag ?? null,
        description: payload.description?.trim() || "",
        durationDays: payload.durationDays ?? null,
        durationNights: payload.durationNights ?? null,
        basePriceCents: payload.basePriceCents ?? 0,
        currency: payload.currency?.trim() || "EUR",
        minGuests: payload.minGuests ?? 1,
        maxGuests: payload.maxGuests ?? 2,
        status: payload.status?.trim() || "draft",
        coverImageUrl: payload.coverImageUrl ?? null,
      })
      .returning();

    return Response.json({ program }, { status: 201 });
  } catch (error) {
    return Response.json({ error: toRouteErrorMessage(error) }, { status: 500 });
  }
}
