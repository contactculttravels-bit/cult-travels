INSERT OR IGNORE INTO users (
  id, full_name, email, role, status, last_login_at, created_at, updated_at
) VALUES
  (1, 'Admin User', 'admin@culttravels.com', 'admin', 'active', '2026-08-12T08:30:00Z', '2026-08-10T09:00:00Z', '2026-08-12T08:30:00Z'),
  (2, 'Sophie Laurent', 'sophie@culttravels.com', 'operations', 'active', '2026-08-12T08:10:00Z', '2026-08-09T09:20:00Z', '2026-08-12T08:10:00Z'),
  (3, 'Julien Mercier', 'julien@culttravels.com', 'curator_manager', 'active', '2026-08-12T07:55:00Z', '2026-08-08T11:00:00Z', '2026-08-12T07:55:00Z');

INSERT OR IGNORE INTO clients (
  id, first_name, last_name, email, phone, country, city, preferred_language, traveler_profile, notes, created_at, updated_at
) VALUES
  (1, 'Charlotte', 'Dupont', 'charlotte.dupont@example.com', '+33 6 44 11 22 33', 'France', 'Paris', 'fr', 'couple', 'Returning high-value client interested in private cellar access.', '2026-08-02T10:30:00Z', '2026-08-11T09:40:00Z'),
  (2, 'Michael', 'Harrington', 'michael.harrington@example.com', '+44 7700 900123', 'United Kingdom', 'London', 'en', 'collector', 'Interested in investment-grade Bordeaux and rare library vintages.', '2026-08-03T12:10:00Z', '2026-08-11T11:25:00Z'),
  (3, 'Sofia', 'Bellini', 'sofia.bellini@example.com', '+39 348 555 2048', 'Italy', 'Milan', 'it', 'family', 'Prefers boutique hotels and culinary experiences for small groups.', '2026-08-04T08:50:00Z', '2026-08-10T16:00:00Z'),
  (4, 'Daniel', 'Foster', 'daniel.foster@example.com', '+1 415 555 0198', 'United States', 'San Francisco', 'en', 'couple', 'Looking for anniversary travel in Burgundy with helicopter transfer.', '2026-08-05T14:45:00Z', '2026-08-11T15:15:00Z');

INSERT OR IGNORE INTO curators (
  id, user_id, full_name, email, phone, base_location, country, specialties, short_bio, avatar_url, status, created_at, updated_at
) VALUES
  (1, 3, 'Isabelle Moreau', 'isabelle@culttravels.com', '+33 5 56 12 30 10', 'Bordeaux', 'France', 'Bordeaux wines, first growth estates, private tastings', 'Native Bordelaise curator with deep access to family-owned chateaux and private dining experiences.', '/photos%20cult%20travels/bordeaux.jpg', 'active', '2026-08-01T09:00:00Z', '2026-08-12T07:00:00Z'),
  (2, NULL, 'Marco Bellini', 'marco@culttravels.com', '+39 055 123 4567', 'Greve in Chianti', 'Italy', 'Tuscan wines, olive oil estates, countryside villas', 'Fifth-generation Tuscan winemaker curating immersive journeys across Chianti and Montalcino.', '/photos%20cult%20travels/tuscany.jpg', 'active', '2026-08-01T09:15:00Z', '2026-08-11T17:00:00Z'),
  (3, NULL, 'Claire Dubois', 'claire@culttravels.com', '+33 3 80 45 21 98', 'Beaune', 'France', 'Burgundy wines, terroir science, private domaines', 'Wine educator and terroir specialist focused on rare Burgundy experiences and educational travel.', '/photos%20cult%20travels/burgundy.jpg', 'active', '2026-08-01T09:30:00Z', '2026-08-10T18:10:00Z');

INSERT OR IGNORE INTO destinations (
  id, name, slug, country, region, summary, hero_image_url, availability_status, created_at, updated_at
) VALUES
  (1, 'Bordeaux', 'bordeaux', 'France', 'Nouvelle-Aquitaine', 'Legendary estates, riverfront stays, and rare access to the world''s most collectible wines.', '/photos%20cult%20travels/hero-vineyard.jpg', 'active', '2026-08-01T10:00:00Z', '2026-08-11T12:00:00Z'),
  (2, 'Tuscany', 'tuscany', 'Italy', 'Tuscany', 'Rolling vineyards, private villas, and food-led itineraries through iconic wine villages.', '/photos%20cult%20travels/tuscany.jpg', 'active', '2026-08-01T10:05:00Z', '2026-08-11T12:05:00Z'),
  (3, 'Burgundy', 'burgundy', 'France', 'Bourgogne-Franche-Comte', 'Terroir-rich journeys centered on exclusive tastings and educational immersion.', '/photos%20cult%20travels/burgundy.jpg', 'active', '2026-08-01T10:10:00Z', '2026-08-11T12:10:00Z');

INSERT OR IGNORE INTO programs (
  id, destination_id, curator_id, title, slug, category, style_tag, description, duration_days, duration_nights, base_price_cents, currency, min_guests, max_guests, status, cover_image_url, created_at, updated_at
) VALUES
  (1, 1, 1, 'Bordeaux Grand Cru Experience', 'bordeaux-grand-cru-experience', 'wine_experience', 'Luxury', 'A flagship Bordeaux itinerary combining private tastings, collector access, and curated dining.', 5, 4, 480000, 'EUR', 2, 6, 'published', '/photos%20cult%20travels/soul-bordeaux.jpg', '2026-08-02T09:00:00Z', '2026-08-11T13:00:00Z'),
  (2, 1, 1, 'Collectors'' Cellar Journey', 'collectors-cellar-journey', 'wine_journey', 'Connoisseur', 'A high-touch trip for serious buyers focused on investment-grade Bordeaux and private cellars.', 4, 3, 650000, 'EUR', 2, 4, 'published', '/photos%20cult%20travels/bordeaux.jpg', '2026-08-02T09:10:00Z', '2026-08-11T13:05:00Z'),
  (3, 2, 2, 'Tuscany Unveiled', 'tuscany-unveiled', 'wine_journey', 'Cultural', 'A refined Tuscan escape blending wine, art, food, and countryside estate stays.', 6, 5, 520000, 'EUR', 2, 6, 'published', '/photos%20cult%20travels/tuscany.jpg', '2026-08-02T09:20:00Z', '2026-08-11T13:10:00Z'),
  (4, 3, 3, 'Burgundy Grand Cru Immersion', 'burgundy-grand-cru-immersion', 'wine_experience', 'Educational', 'An insider Burgundy program with terroir-led visits and rare domaine access.', 5, 4, 590000, 'EUR', 2, 4, 'published', '/photos%20cult%20travels/burgundy.jpg', '2026-08-02T09:30:00Z', '2026-08-11T13:15:00Z');

INSERT OR IGNORE INTO bookings (
  id, booking_code, client_id, program_id, curator_id, assigned_to_user_id, status, source, start_date, end_date, guest_count, budget_min_cents, budget_max_cents, total_amount_cents, deposit_amount_cents, currency, origin_country, special_requests, internal_notes, created_at, updated_at
) VALUES
  (1, 'CT-2026-001', 1, 4, 3, 2, 'confirmed', 'website', '2026-09-18', '2026-09-22', 2, 500000, 700000, 590000, 177000, 'EUR', 'France', 'Private driver and one Michelin-starred dinner.', 'VIP repeat client. Send printed itinerary one week before departure.', '2026-08-06T10:00:00Z', '2026-08-11T09:20:00Z'),
  (2, 'CT-2026-002', 2, 2, 1, 2, 'pending', 'referral', '2026-10-02', '2026-10-05', 2, 600000, 900000, 650000, 130000, 'EUR', 'United Kingdom', 'Secure access to at least one off-market cellar.', 'Waiting on signed proposal and transfer confirmation.', '2026-08-07T11:30:00Z', '2026-08-11T14:50:00Z'),
  (3, 'CT-2026-003', 3, 3, 2, 1, 'paid', 'website', '2026-10-15', '2026-10-20', 6, 450000, 700000, 520000, 520000, 'EUR', 'Italy', 'Child-friendly villa and truffle lunch experience.', 'Fully paid. Final rooming list received.', '2026-08-08T15:10:00Z', '2026-08-12T08:05:00Z'),
  (4, 'CT-2026-004', 4, 1, 1, 2, 'inquiry', 'website', '2026-11-01', '2026-11-05', 2, 450000, 650000, 0, 0, 'EUR', 'United States', 'Interested in helicopter transfer and rare vintages dinner.', 'New lead. Qualify budget and accommodation preferences.', '2026-08-11T17:30:00Z', '2026-08-12T08:15:00Z');

INSERT OR IGNORE INTO booking_travelers (
  id, booking_id, full_name, email, birth_date, passport_country, dietary_notes, is_primary_contact, created_at, updated_at
) VALUES
  (1, 1, 'Charlotte Dupont', 'charlotte.dupont@example.com', '1986-04-18', 'France', 'No dietary restrictions.', 1, '2026-08-06T10:05:00Z', '2026-08-11T09:20:00Z'),
  (2, 1, 'Pierre Dupont', 'pierre.dupont@example.com', '1984-09-09', 'France', 'Prefers quiet boutique hotels.', 0, '2026-08-06T10:06:00Z', '2026-08-11T09:20:00Z'),
  (3, 2, 'Michael Harrington', 'michael.harrington@example.com', '1979-02-03', 'United Kingdom', 'Fine with all dietary options.', 1, '2026-08-07T11:35:00Z', '2026-08-11T14:50:00Z'),
  (4, 3, 'Sofia Bellini', 'sofia.bellini@example.com', '1988-06-27', 'Italy', 'Vegetarian menus preferred.', 1, '2026-08-08T15:15:00Z', '2026-08-12T08:05:00Z');

INSERT OR IGNORE INTO inquiries (
  id, client_id, booking_id, assigned_to_user_id, subject, message, channel, status, created_at, updated_at
) VALUES
  (1, 4, 4, 2, 'Bordeaux anniversary trip', 'We are planning an anniversary trip and want something very private with exceptional wines.', 'website_form', 'new', '2026-08-11T17:25:00Z', '2026-08-12T08:10:00Z'),
  (2, 2, 2, 2, 'Collector access follow-up', 'Please confirm if first growth appointments can be guaranteed before we approve.', 'email', 'pending', '2026-08-11T14:20:00Z', '2026-08-11T14:40:00Z'),
  (3, 1, 1, 1, 'Driver timing update', 'Could we move the first day pickup 30 minutes later after breakfast?', 'whatsapp', 'resolved', '2026-08-10T16:30:00Z', '2026-08-10T17:00:00Z');

INSERT OR IGNORE INTO payments (
  id, booking_id, amount_cents, currency, method, status, reference, paid_at, created_at
) VALUES
  (1, 1, 177000, 'EUR', 'bank_transfer', 'paid', 'VIR-CT-001-DEP', '2026-08-09T10:10:00Z', '2026-08-09T10:10:00Z'),
  (2, 2, 130000, 'EUR', 'bank_transfer', 'pending', 'VIR-CT-002-DEP', NULL, '2026-08-11T14:45:00Z'),
  (3, 3, 520000, 'EUR', 'credit_card', 'paid', 'CC-CT-003-FULL', '2026-08-12T07:50:00Z', '2026-08-12T07:50:00Z');
