import type { NextRequest } from "next/server";

const requests = new Map<string, { count: number; reset: number }>();

const rateLimit = (request: NextRequest, limit = 10, windowMs = 60_000) => {
  const now = Date.now();

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";

  const current = requests.get(ip);

  if (!current || now > current.reset) {
    requests.set(ip, {
      count: 1,
      reset: now + windowMs,
    });

    return true;
  }

  if (current.count >= limit) {
    throw new Error("to many requests");
  }

  current.count++;
};

export { rateLimit };
