export async function parseBody(req) {
  let body = "";
  for await (let c of req)
    body += c;
  try {
    return JSON.parse(body);
  } catch (err) {
    return err.message;
  }
}