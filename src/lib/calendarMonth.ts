// Portfolio dates represent calendar months, independent of the visitor's time zone.
const monthFormat = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  timeZone: "UTC",
});

export function formatMonth(value: string | null) {
  return value ? monthFormat.format(new Date(value)) : "Present";
}
