"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const adminNav = [
  "Dashboard",
  "Bookings",
  "Clients",
  "Curators",
  "Programs",
  "Trips",
  "Destinations",
  "Experiences",
  "Partners",
  "Blog",
  "Messages",
  "Payments",
  "Analytics",
  "Data",
  "Branding",
  "Pages",
  "Components",
  "Settings",
];

type BookingRecord = {
  id: number;
  bookingCode: string;
  status: string;
  startDate: string | null;
  guestCount: number;
  totalAmountCents: number;
  currency: string;
  client: {
    firstName: string;
    lastName: string;
  } | null;
  program: {
    title: string;
  } | null;
  curator: {
    fullName: string;
  } | null;
};

type ClientRecord = {
  id: number;
};

type ProgramRecord = {
  id: number;
  title: string;
};

type InquiryRecord = {
  id: number;
  subject: string | null;
  status: string;
  message: string;
  client: {
    firstName: string;
    lastName: string;
  } | null;
};

type DashboardData = {
  bookings: BookingRecord[];
  clients: ClientRecord[];
  programs: ProgramRecord[];
  inquiries: InquiryRecord[];
};

type DashboardMetric = {
  label: string;
  value: string;
  trend: string;
  trendPositive?: boolean;
};

function formatCurrency(amountCents: number, currency: string) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: currency || "EUR",
    maximumFractionDigits: 0,
  }).format(amountCents / 100);
}

function formatDate(date: string | null) {
  if (!date) {
    return "Date TBD";
  }

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "Date TBD";
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

function formatClientName(client: BookingRecord["client"] | InquiryRecord["client"]) {
  if (!client) {
    return "Client not assigned";
  }

  return `${client.firstName} ${client.lastName}`;
}

function getStatusTone(status: string) {
  const normalized = status.toLowerCase();

  if (["confirmed", "paid", "active"].includes(normalized)) {
    return "positive";
  }

  if (["pending", "inquiry", "draft", "new"].includes(normalized)) {
    return "warning";
  }

  if (["cancelled", "archived"].includes(normalized)) {
    return "negative";
  }

  return "neutral";
}

function buildMetrics(data: DashboardData): DashboardMetric[] {
  const totalRevenueCents = data.bookings.reduce((sum, booking) => sum + (booking.totalAmountCents || 0), 0);
  const revenueCurrency = data.bookings[0]?.currency || "EUR";
  const activeBookings = data.bookings.filter((booking) =>
    !["cancelled", "completed", "archived"].includes(booking.status.toLowerCase())
  ).length;
  const openInquiries = data.inquiries.filter((inquiry) =>
    ["new", "pending", "in_progress"].includes(inquiry.status.toLowerCase())
  ).length;

  return [
    {
      label: "Total Revenue",
      value: formatCurrency(totalRevenueCents, revenueCurrency),
      trend: data.bookings.length ? `${data.bookings.length} live bookings` : "No bookings yet",
      trendPositive: totalRevenueCents > 0,
    },
    {
      label: "Active Bookings",
      value: String(activeBookings),
      trend: data.bookings.length ? `${data.bookings.length} total records` : "No bookings yet",
      trendPositive: activeBookings > 0,
    },
    {
      label: "Total Clients",
      value: String(data.clients.length),
      trend: data.clients.length ? "Client database connected" : "No clients yet",
      trendPositive: data.clients.length > 0,
    },
    {
      label: "Open Inquiries",
      value: String(openInquiries),
      trend: data.programs.length ? `${data.programs.length} programs available` : "No programs yet",
      trendPositive: openInquiries > 0,
    },
  ];
}

function buildTasks(inquiries: InquiryRecord[]) {
  if (!inquiries.length) {
    return ["No open inquiries yet. New website leads will appear here."];
  }

  return inquiries.slice(0, 4).map((inquiry) => {
    const subject = inquiry.subject?.trim() || inquiry.message.slice(0, 56);
    return `Reply to ${formatClientName(inquiry.client)} about ${subject}.`;
  });
}

export function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [data, setData] = useState<DashboardData>({
    bookings: [],
    clients: [],
    programs: [],
    inquiries: [],
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      try {
        setRefreshing(true);

        const [bookingsRes, clientsRes, programsRes, inquiriesRes] = await Promise.all([
          fetch("/api/bookings", { cache: "no-store" }),
          fetch("/api/clients", { cache: "no-store" }),
          fetch("/api/programs", { cache: "no-store" }),
          fetch("/api/inquiries", { cache: "no-store" }),
        ]);

        const responses = [bookingsRes, clientsRes, programsRes, inquiriesRes];
        const payloads = await Promise.all(responses.map((response) => response.json()));
        const firstError = payloads.find((payload) => typeof payload?.error === "string")?.error ?? null;

        if (!responses.every((response) => response.ok)) {
          throw new Error(firstError || "Unable to load admin data.");
        }

        if (!active) {
          return;
        }

        setData({
          bookings: payloads[0].bookings ?? [],
          clients: payloads[1].clients ?? [],
          programs: payloads[2].programs ?? [],
          inquiries: payloads[3].inquiries ?? [],
        });
        setError(null);
      } catch (loadError) {
        if (!active) {
          return;
        }

        setError(loadError instanceof Error ? loadError.message : "Unable to load admin data.");
      } finally {
        if (active) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    }

    void loadDashboard();

    return () => {
      active = false;
    };
  }, []);

  const closeSidebar = () => setSidebarOpen(false);
  const metrics = buildMetrics(data);
  const recentBookings = data.bookings.slice(0, 3);
  const tasks = buildTasks(data.inquiries);
  const departures = [...data.bookings]
    .filter((booking) => booking.startDate)
    .sort((left, right) => new Date(left.startDate ?? "").getTime() - new Date(right.startDate ?? "").getTime())
    .slice(0, 3);

  return (
    <main className="admin-page">
      <div
        className={`admin-mobile-backdrop${sidebarOpen ? " is-visible" : ""}`}
        onClick={closeSidebar}
      />

      <aside className={`admin-sidebar${sidebarOpen ? " is-open" : ""}`}>
        <div className="admin-sidebar-top">
          <div>
            <Link className="admin-brand" href="/admin" onClick={closeSidebar}>
              Cult Travels
            </Link>
            <p className="admin-subtitle">Administration</p>
          </div>

          <button
            type="button"
            className="admin-sidebar-close"
            aria-label="Close menu"
            onClick={closeSidebar}
          >
            ×
          </button>
        </div>

        <nav className="admin-nav" aria-label="Admin navigation">
          {adminNav.map((item, index) => (
            <a
              key={item}
              href={item === "Dashboard" ? "/admin" : "#"}
              className={`admin-nav-link${index === 0 ? " is-active" : ""}`}
              onClick={closeSidebar}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="admin-sidebar-bottom">
          <div className="admin-user">
            <div className="admin-avatar">AD</div>
            <div>
              <strong>Admin User</strong>
              <span>admin@culttravels.com</span>
            </div>
          </div>
          <Link className="admin-back-link" href="/">
            Back to Site
          </Link>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-copy">
            <button
              type="button"
              className="admin-menu-button"
              aria-label="Open menu"
              onClick={() => setSidebarOpen(true)}
            >
              <span />
              <span />
              <span />
            </button>
            <div>
              <p className="admin-kicker">Dashboard</p>
              <h1>Welcome back, Admin</h1>
            </div>
          </div>

          <div className="admin-topbar-actions">
            <span className="admin-sync-chip">{refreshing ? "Syncing data..." : "Live API data"}</span>
            <Link className="admin-button admin-button-ghost" href="/api/bookings">
              View JSON
            </Link>
            <a className="admin-button admin-button-solid" href="#recent-bookings">
              Review Bookings
            </a>
          </div>
        </header>

        {error ? (
          <div className="admin-alert" role="alert">
            <strong>Admin data unavailable.</strong>
            <span>{error}</span>
          </div>
        ) : null}

        <section className="admin-metrics" aria-label="Performance metrics">
          {metrics.map((metric) => (
            <article className="admin-metric-card" key={metric.label}>
              <span className="admin-card-label">{metric.label}</span>
              <strong>{loading ? "..." : metric.value}</strong>
              <span className={metric.trendPositive ? "admin-trend positive" : "admin-trend neutral"}>
                {loading ? "Loading data..." : metric.trend}
              </span>
            </article>
          ))}
        </section>

        <section className="admin-grid">
          <article className="admin-panel admin-panel-bookings" id="recent-bookings">
            <div className="admin-panel-head">
              <div>
                <p className="admin-kicker">Bookings</p>
                <h2>Recent Bookings</h2>
              </div>
              <Link href="/api/bookings">View all</Link>
            </div>

            <div className="admin-booking-list">
              {loading ? (
                Array.from({ length: 3 }).map((_, index) => (
                  <div className="admin-booking-item is-skeleton" key={`booking-skeleton-${index}`}>
                    <div>
                      <strong>Loading booking...</strong>
                      <p>Connecting to database</p>
                    </div>
                    <div className="admin-booking-meta">
                      <span>--</span>
                      <span className="admin-status neutral">...</span>
                    </div>
                  </div>
                ))
              ) : recentBookings.length ? (
                recentBookings.map((booking) => (
                  <div className="admin-booking-item" key={booking.id}>
                    <div>
                      <strong>{booking.program?.title || booking.bookingCode}</strong>
                      <p>{formatClientName(booking.client)}</p>
                    </div>
                    <div className="admin-booking-meta">
                      <span>{formatDate(booking.startDate)}</span>
                      <span className={`admin-status ${getStatusTone(booking.status)}`}>{booking.status}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="admin-empty-state">
                  No bookings yet. New reservations will show up here once the database receives data.
                </div>
              )}
            </div>
          </article>

          <article className="admin-panel">
            <div className="admin-panel-head">
              <div>
                <p className="admin-kicker">Operations</p>
                <h2>Pending Tasks</h2>
              </div>
            </div>

            <div className="admin-task-list">
              {loading ? (
                Array.from({ length: 4 }).map((_, index) => (
                  <div className="admin-task-item" key={`task-skeleton-${index}`}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>Loading tasks from inquiries...</p>
                  </div>
                ))
              ) : (
                tasks.map((task, index) => (
                  <div className="admin-task-item" key={task}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>{task}</p>
                  </div>
                ))
              )}
            </div>
          </article>
        </section>

        <section className="admin-panel">
          <div className="admin-panel-head">
            <div>
              <p className="admin-kicker">Trips</p>
              <h2>Upcoming Departures</h2>
            </div>
            <Link href="/api/programs">Open programs</Link>
          </div>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Trip</th>
                  <th>Date</th>
                  <th>Guests</th>
                  <th>Curator</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={4} className="admin-table-empty">
                      Loading departures...
                    </td>
                  </tr>
                ) : departures.length ? (
                  departures.map((departure) => (
                    <tr key={departure.id}>
                      <td>{departure.program?.title || departure.bookingCode}</td>
                      <td>{formatDate(departure.startDate)}</td>
                      <td>{departure.guestCount} guests</td>
                      <td>{departure.curator?.fullName || "Curator TBD"}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="admin-table-empty">
                      No dated departures yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
