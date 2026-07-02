export interface User {
  id: number;
  email: string;
}

export function isUser(value: unknown): value is User {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as Record<string, unknown>).id === "number" &&
    typeof (value as Record<string, unknown>).email === "string"
  );
}

export function parseUser(value: unknown): User | null {
  if (isUser(value)) return value;
  return null;
}

export function toInt(value: string | number): number {
  if (typeof value === "number") return value;
  const parsed = Number(value);
  if (isNaN(parsed)) throw new Error(`Cannot convert "${value}" to number`);
  return parsed;
}

export const sample: unknown = { id: 1, email: "a@b.com" };