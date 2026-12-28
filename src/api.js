// Sends a form to the mail backend. Throws if it did not go through.
export async function send(path, data) {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/api/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
}
