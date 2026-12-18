export function assertCommunityDatabase(raw) {
  let target;
  try { target = new URL(raw); } catch { throw new Error("Configure DATABASE_URL with the local Community Edition PostgreSQL instance."); }
  if (!["postgres:", "postgresql:"].includes(target.protocol)
    || target.hostname !== "127.0.0.1" || target.port !== "55437"
    || target.pathname !== "/forged_community" || target.username !== "forged_community"
    || target.search || target.hash) {
    throw new Error("Community Edition only accepts 127.0.0.1:55437/forged_community with its dedicated local user.");
  }
  return target.toString();
}
