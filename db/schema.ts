import { relations, sql } from "drizzle-orm";
import { index, integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

const timestamps = {
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
};

export const users = sqliteTable(
  "users",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    fullName: text("full_name").notNull(),
    email: text("email").notNull(),
    role: text("role").notNull().default("admin"),
    passwordHash: text("password_hash"),
    status: text("status").notNull().default("active"),
    lastLoginAt: text("last_login_at"),
    ...timestamps,
  },
  (table) => ({
    emailIdx: uniqueIndex("users_email_idx").on(table.email),
    roleIdx: index("users_role_idx").on(table.role),
  })
);

export const clients = sqliteTable(
  "clients",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    firstName: text("first_name").notNull(),
    lastName: text("last_name").notNull(),
    email: text("email").notNull(),
    phone: text("phone"),
    country: text("country"),
    city: text("city"),
    preferredLanguage: text("preferred_language").notNull().default("en"),
    travelerProfile: text("traveler_profile").notNull().default("couple"),
    notes: text("notes").notNull().default(""),
    ...timestamps,
  },
  (table) => ({
    emailIdx: uniqueIndex("clients_email_idx").on(table.email),
    countryIdx: index("clients_country_idx").on(table.country),
  })
);

export const curators = sqliteTable(
  "curators",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    userId: integer("user_id").references(() => users.id, { onDelete: "set null" }),
    fullName: text("full_name").notNull(),
    email: text("email"),
    phone: text("phone"),
    baseLocation: text("base_location"),
    country: text("country"),
    specialties: text("specialties").notNull().default(""),
    shortBio: text("short_bio").notNull().default(""),
    avatarUrl: text("avatar_url"),
    status: text("status").notNull().default("active"),
    ...timestamps,
  },
  (table) => ({
    userIdx: index("curators_user_idx").on(table.userId),
    statusIdx: index("curators_status_idx").on(table.status),
  })
);

export const destinations = sqliteTable(
  "destinations",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    name: text("name").notNull(),
    slug: text("slug").notNull(),
    country: text("country").notNull(),
    region: text("region"),
    summary: text("summary").notNull().default(""),
    heroImageUrl: text("hero_image_url"),
    availabilityStatus: text("availability_status").notNull().default("active"),
    ...timestamps,
  },
  (table) => ({
    slugIdx: uniqueIndex("destinations_slug_idx").on(table.slug),
    countryIdx: index("destinations_country_idx").on(table.country),
  })
);

export const programs = sqliteTable(
  "programs",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    destinationId: integer("destination_id")
      .notNull()
      .references(() => destinations.id, { onDelete: "restrict" }),
    curatorId: integer("curator_id").references(() => curators.id, { onDelete: "set null" }),
    title: text("title").notNull(),
    slug: text("slug").notNull(),
    category: text("category").notNull().default("wine_experience"),
    styleTag: text("style_tag"),
    description: text("description").notNull().default(""),
    durationDays: integer("duration_days"),
    durationNights: integer("duration_nights"),
    basePriceCents: integer("base_price_cents").notNull().default(0),
    currency: text("currency").notNull().default("EUR"),
    minGuests: integer("min_guests").notNull().default(1),
    maxGuests: integer("max_guests").notNull().default(2),
    status: text("status").notNull().default("draft"),
    coverImageUrl: text("cover_image_url"),
    ...timestamps,
  },
  (table) => ({
    slugIdx: uniqueIndex("programs_slug_idx").on(table.slug),
    destinationIdx: index("programs_destination_idx").on(table.destinationId),
    curatorIdx: index("programs_curator_idx").on(table.curatorId),
    statusIdx: index("programs_status_idx").on(table.status),
  })
);

export const bookings = sqliteTable(
  "bookings",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    bookingCode: text("booking_code").notNull(),
    clientId: integer("client_id")
      .notNull()
      .references(() => clients.id, { onDelete: "restrict" }),
    programId: integer("program_id").references(() => programs.id, { onDelete: "set null" }),
    curatorId: integer("curator_id").references(() => curators.id, { onDelete: "set null" }),
    assignedToUserId: integer("assigned_to_user_id").references(() => users.id, { onDelete: "set null" }),
    status: text("status").notNull().default("inquiry"),
    source: text("source").notNull().default("website"),
    startDate: text("start_date"),
    endDate: text("end_date"),
    guestCount: integer("guest_count").notNull().default(2),
    budgetMinCents: integer("budget_min_cents"),
    budgetMaxCents: integer("budget_max_cents"),
    totalAmountCents: integer("total_amount_cents").notNull().default(0),
    depositAmountCents: integer("deposit_amount_cents").notNull().default(0),
    currency: text("currency").notNull().default("EUR"),
    originCountry: text("origin_country"),
    specialRequests: text("special_requests").notNull().default(""),
    internalNotes: text("internal_notes").notNull().default(""),
    ...timestamps,
  },
  (table) => ({
    codeIdx: uniqueIndex("bookings_code_idx").on(table.bookingCode),
    clientIdx: index("bookings_client_idx").on(table.clientId),
    programIdx: index("bookings_program_idx").on(table.programId),
    curatorIdx: index("bookings_curator_idx").on(table.curatorId),
    statusIdx: index("bookings_status_idx").on(table.status),
    startDateIdx: index("bookings_start_date_idx").on(table.startDate),
  })
);

export const bookingTravelers = sqliteTable(
  "booking_travelers",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    bookingId: integer("booking_id")
      .notNull()
      .references(() => bookings.id, { onDelete: "cascade" }),
    fullName: text("full_name").notNull(),
    email: text("email"),
    birthDate: text("birth_date"),
    passportCountry: text("passport_country"),
    dietaryNotes: text("dietary_notes").notNull().default(""),
    isPrimaryContact: integer("is_primary_contact", { mode: "boolean" }).notNull().default(false),
    ...timestamps,
  },
  (table) => ({
    bookingIdx: index("booking_travelers_booking_idx").on(table.bookingId),
  })
);

export const inquiries = sqliteTable(
  "inquiries",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    clientId: integer("client_id").references(() => clients.id, { onDelete: "set null" }),
    bookingId: integer("booking_id").references(() => bookings.id, { onDelete: "set null" }),
    assignedToUserId: integer("assigned_to_user_id").references(() => users.id, { onDelete: "set null" }),
    subject: text("subject"),
    message: text("message").notNull(),
    channel: text("channel").notNull().default("website_form"),
    status: text("status").notNull().default("new"),
    ...timestamps,
  },
  (table) => ({
    clientIdx: index("inquiries_client_idx").on(table.clientId),
    bookingIdx: index("inquiries_booking_idx").on(table.bookingId),
    statusIdx: index("inquiries_status_idx").on(table.status),
  })
);

export const payments = sqliteTable(
  "payments",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    bookingId: integer("booking_id")
      .notNull()
      .references(() => bookings.id, { onDelete: "cascade" }),
    amountCents: integer("amount_cents").notNull(),
    currency: text("currency").notNull().default("EUR"),
    method: text("method").notNull().default("bank_transfer"),
    status: text("status").notNull().default("pending"),
    reference: text("reference"),
    paidAt: text("paid_at"),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => ({
    bookingIdx: index("payments_booking_idx").on(table.bookingId),
    statusIdx: index("payments_status_idx").on(table.status),
  })
);

export const usersRelations = relations(users, ({ many }) => ({
  curatorProfiles: many(curators),
  assignedBookings: many(bookings),
  assignedInquiries: many(inquiries),
}));

export const clientsRelations = relations(clients, ({ many }) => ({
  bookings: many(bookings),
  inquiries: many(inquiries),
}));

export const curatorsRelations = relations(curators, ({ one, many }) => ({
  user: one(users, {
    fields: [curators.userId],
    references: [users.id],
  }),
  programs: many(programs),
  bookings: many(bookings),
}));

export const destinationsRelations = relations(destinations, ({ many }) => ({
  programs: many(programs),
}));

export const programsRelations = relations(programs, ({ one, many }) => ({
  destination: one(destinations, {
    fields: [programs.destinationId],
    references: [destinations.id],
  }),
  curator: one(curators, {
    fields: [programs.curatorId],
    references: [curators.id],
  }),
  bookings: many(bookings),
}));

export const bookingsRelations = relations(bookings, ({ one, many }) => ({
  client: one(clients, {
    fields: [bookings.clientId],
    references: [clients.id],
  }),
  program: one(programs, {
    fields: [bookings.programId],
    references: [programs.id],
  }),
  curator: one(curators, {
    fields: [bookings.curatorId],
    references: [curators.id],
  }),
  assignedToUser: one(users, {
    fields: [bookings.assignedToUserId],
    references: [users.id],
  }),
  travelers: many(bookingTravelers),
  inquiries: many(inquiries),
  payments: many(payments),
}));

export const bookingTravelersRelations = relations(bookingTravelers, ({ one }) => ({
  booking: one(bookings, {
    fields: [bookingTravelers.bookingId],
    references: [bookings.id],
  }),
}));

export const inquiriesRelations = relations(inquiries, ({ one }) => ({
  client: one(clients, {
    fields: [inquiries.clientId],
    references: [clients.id],
  }),
  booking: one(bookings, {
    fields: [inquiries.bookingId],
    references: [bookings.id],
  }),
  assignedToUser: one(users, {
    fields: [inquiries.assignedToUserId],
    references: [users.id],
  }),
}));

export const paymentsRelations = relations(payments, ({ one }) => ({
  booking: one(bookings, {
    fields: [payments.bookingId],
    references: [bookings.id],
  }),
}));

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Client = typeof clients.$inferSelect;
export type NewClient = typeof clients.$inferInsert;
export type Curator = typeof curators.$inferSelect;
export type NewCurator = typeof curators.$inferInsert;
export type Destination = typeof destinations.$inferSelect;
export type NewDestination = typeof destinations.$inferInsert;
export type Program = typeof programs.$inferSelect;
export type NewProgram = typeof programs.$inferInsert;
export type Booking = typeof bookings.$inferSelect;
export type NewBooking = typeof bookings.$inferInsert;
export type BookingTraveler = typeof bookingTravelers.$inferSelect;
export type NewBookingTraveler = typeof bookingTravelers.$inferInsert;
export type Inquiry = typeof inquiries.$inferSelect;
export type NewInquiry = typeof inquiries.$inferInsert;
export type Payment = typeof payments.$inferSelect;
export type NewPayment = typeof payments.$inferInsert;
