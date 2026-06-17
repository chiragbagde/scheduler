// Helpers for detecting meeting time clashes when booking a room.

// Build a Date from a 'YYYY-MM-DD' date string and an 'HH:MM' time string.
export const toDateTime = (date, time) => new Date(`${date}T${time}`);

// Two half-open intervals [aStart, aEnd) and [bStart, bEnd) overlap when each
// starts before the other ends. Back-to-back meetings (one ends exactly when
// the next starts) do not count as a clash.
export const intervalsOverlap = (aStart, aEnd, bStart, bEnd) =>
  aStart < bEnd && bStart < aEnd;

// Returns the first existing meeting that overlaps the candidate, or null.
// Existing meetings expose `startTime`/`endTime` as date-parseable values
// (the same shape the meetings list already renders).
export const findConflict = (candidate, existing = []) => {
  const start = candidate.start instanceof Date ? candidate.start : new Date(candidate.start);
  const end = candidate.end instanceof Date ? candidate.end : new Date(candidate.end);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return null;

  return (
    existing.find((meeting) => {
      const mStart = new Date(meeting.startTime);
      const mEnd = new Date(meeting.endTime);
      if (Number.isNaN(mStart.getTime()) || Number.isNaN(mEnd.getTime())) return false;
      return intervalsOverlap(start, end, mStart, mEnd);
    }) || null
  );
};
