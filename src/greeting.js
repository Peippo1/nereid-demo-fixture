export function greeting(name) {
  const displayName = name.trim().replace(/\s+/g, " ") || "friend";

  return `Hello, ${displayName}!`;
}
