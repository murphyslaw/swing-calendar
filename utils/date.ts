/**
 * Interface representing any Temporal type that supports static comparison.
 */
interface TemporalComparable<T> {
  compare(a: T, b: T): number;
}

/**
 * Checks if a target Temporal datetime is between a start and end boundary.
 *
 * @param target - The Temporal instance to evaluate.
 * @param start - The starting boundary.
 * @param end - The ending boundary.
 * @param type - The Temporal class constructor (e.g., Temporal.PlainDateTime).
 * @param inclusive - Whether the boundaries themselves are considered valid. Defaults to true.
 * @returns boolean
 */
export function isBetween<T>(
  target: T,
  start: T,
  end: T,
  type: TemporalComparable<T>,
  inclusive = true,
): boolean {
  const checkStart: number = type.compare(target, start);
  const checkEnd: number = type.compare(target, end);

  if (inclusive) {
    return checkStart >= 0 && checkEnd <= 0;
  }

  return checkStart > 0 && checkEnd < 0;
}
