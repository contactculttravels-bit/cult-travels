export function jsonError(message: string, status = 400) {
  return Response.json({ error: message }, { status });
}

export function parseNumericId(value: string) {
  const id = Number.parseInt(value, 10);

  if (!Number.isFinite(id) || id <= 0) {
    return null;
  }

  return id;
}

export function toRouteErrorMessage(error: unknown) {
  const message = error instanceof Error ? error.message : "Unexpected error";
  const detail =
    error instanceof Error && error.cause instanceof Error ? error.cause.message : "";
  const combined = `${message}\n${detail}`;

  if (combined.includes("no such table")) {
    return "The database tables are unavailable. Generate the migration locally with `npm run db:generate`, then connect and deploy a real D1 database so the generated SQL can be applied.";
  }

  if (combined.includes("D1 binding `DB` is unavailable")) {
    return "The D1 database binding is not configured yet. Connect a real D1 database in `.openai/hosting.json` before using the admin APIs.";
  }

  return message;
}
