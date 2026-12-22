/**
 * PART 2 - implement this.
 *
 * Return the UK calendar date ("YYYY-MM-DD") on which an order that our
 * prescriber approved at `approvedAt` will be dispatched by the pharmacy.
 *
 * Rules:
 *  - The pharmacy dispatches Monday to Friday only.
 *  - Orders approved BEFORE 12:00 (midday) UK time on a dispatch day go out
 *    the same day. At 12:00 or later, they go out on the next dispatch day.
 *  - `closures` lists extra closed dates ("YYYY-MM-DD", UK dates), e.g. bank
 *    holidays and Christmas. A closed date is never a dispatch day.
 *  - "UK time" means Europe/London, so remember GMT in winter and BST
 *    (GMT+1) in summer. The server itself runs in UTC.
 *
 * You may not add new npm dependencies for this part.
 */
export function nextDispatchDate(
  approvedAt: Date,
  closures: string[] = [],
): string {
  if (Number.isNaN(approvedAt.getTime())) {
    throw new Error("Invalid approval date");
  }

  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });

  const parts = formatter.formatToParts(approvedAt);

  const getPart = (type: string): number => {
    const value = parts.find(p => p.type === type)?.value;
    if (!value) throw new Error(`Missing date part: ${type}`);
    return Number(value);
  };

  const year = getPart("year");
  const month = getPart("month");
  const day = getPart("day");
  const hour = getPart("hour");
  const minute = getPart("minute");

  // Build the UK calendar date.
  let date = new Date(Date.UTC(year, month - 1, day));

  // Before midday, the current day is eligible.
  // At midday or later, move to the next day.
  if (hour >= 12) {
    date.setUTCDate(date.getUTCDate() + 1);
  }

  const closureSet = new Set(closures);

  while (true) {
    const weekday = date.getUTCDay();

    const dateString = [
      date.getUTCFullYear(),
      String(date.getUTCMonth() + 1).padStart(2, "0"),
      String(date.getUTCDate()).padStart(2, "0"),
    ].join("-");

    const isWeekday = weekday >= 1 && weekday <= 5;
    const isClosed = closureSet.has(dateString);

    if (isWeekday && !isClosed) {
      return dateString;
    }

    date.setUTCDate(date.getUTCDate() + 1);
  }
}