export function authHeader() {
  return { Authorization: `Bearer ${process.env.WORKER_TOKEN}` };
}
