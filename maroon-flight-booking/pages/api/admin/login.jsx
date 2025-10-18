export default function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const { username, password } = req.body || {};
  const expectedUser = process.env.ADMIN_USER || "admin";
  const expectedPass = process.env.ADMIN_PASS || "admin"
  if (username === expectedUser && password === expectedPass) {
    return res.status(200).json({ ok: true });
  }
  return res.status(401).json({ ok: false });
}
