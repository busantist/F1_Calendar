const DEFAULT_FEED = "https://calendar.formula1.com/";
const CACHE_SECONDS = 60 * 60 * 6;

function unfoldLines(text) {
  const lines = text.split(/\r?\n/);
  const unfolded = [];
  for (const line of lines) {
    if (line.startsWith(" ") || line.startsWith("\t")) {
      if (unfolded.length > 0) {
        unfolded[unfolded.length - 1] += line.trim();
      }
    } else {
      unfolded.push(line);
    }
  }
  return unfolded;
}

function parseIcsDate(value) {
  if (!value) return null;
  const clean = value.replace("Z", "");
  const datePart = clean.slice(0, 8);
  if (datePart.length !== 8) return null;
  const year = datePart.slice(0, 4);
  const month = datePart.slice(4, 6);
  const day = datePart.slice(6, 8);
  return `${year}-${month}-${day}`;
}

function toDateOnly(dateString) {
  return new Date(`${dateString}T00:00:00Z`);
}

function clampEndDate(start, end) {
  if (!start || !end) return { start, end };
  const startDate = toDateOnly(start);
  const endDate = toDateOnly(end);
  if (endDate <= startDate) return { start, end: start };
  const adjusted = new Date(endDate.getTime() - 24 * 60 * 60 * 1000);
  if (adjusted < startDate) return { start, end: start };
  const y = adjusted.getUTCFullYear();
  const m = String(adjusted.getUTCMonth() + 1).padStart(2, "0");
  const d = String(adjusted.getUTCDate()).padStart(2, "0");
  return { start, end: `${y}-${m}-${d}` };
}

function parseCalendar(text) {
  const events = [];
  const lines = unfoldLines(text);
  let current = null;

  for (const line of lines) {
    if (line === "BEGIN:VEVENT") {
      current = {};
      continue;
    }
    if (line === "END:VEVENT") {
      if (current) events.push(current);
      current = null;
      continue;
    }
    if (!current) continue;

    const [rawKey, ...rest] = line.split(":");
    const key = rawKey.split(";")[0];
    const value = rest.join(":");

    if (key === "SUMMARY") current.summary = value;
    if (key === "LOCATION") current.location = value;
    if (key === "DTSTART") current.start = parseIcsDate(value);
    if (key === "DTEND") current.end = parseIcsDate(value);
  }

  return events;
}

function toRaceEvents(events) {
  const races = events
    .filter((event) => event.summary && /grand prix/i.test(event.summary))
    .map((event) => {
      const dates = clampEndDate(event.start, event.end || event.start);
      const location = event.location || "";
      const [city, country] = location.split(",").map((part) => part.trim());
      return {
        name: event.summary,
        country: country || "",
        city: city || "",
        circuit: location,
        start: dates.start,
        end: dates.end,
        sprint: false,
      };
    })
    .filter((race) => race.start);

  races.sort((a, b) => (a.start > b.start ? 1 : -1));
  races.forEach((race, index) => {
    race.round = index + 1;
  });

  return races;
}

async function fetchCalendar(feedUrl) {
  const response = await fetch(feedUrl, {
    headers: { Accept: "text/calendar" },
  });
  if (!response.ok) {
    throw new Error(`Calendar fetch failed: ${response.status}`);
  }
  return response.text();
}

export async function onRequestGet({ env, request }) {
  const feedUrl = env.F1_CALENDAR_URL || DEFAULT_FEED;
  const cache = caches.default;
  const cacheKey = new Request(feedUrl);

  const cached = await cache.match(cacheKey);
  if (cached) {
    return cached;
  }

  const ics = await fetchCalendar(feedUrl);
  const events = parseCalendar(ics);
  const races = toRaceEvents(events);

  const body = JSON.stringify({
    source: feedUrl,
    updatedAt: new Date().toISOString(),
    races,
  });

  const response = new Response(body, {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": `public, max-age=${CACHE_SECONDS}`,
    },
  });

  await cache.put(cacheKey, response.clone());

  return response;
}
