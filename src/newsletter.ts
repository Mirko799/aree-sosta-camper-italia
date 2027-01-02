// Public form URLs only. Provider credentials belong on the receiving server.
const url = import.meta.env.PUBLIC_NEWSLETTER_ENDPOINT?.trim();
if (url && !/^https:\/\//i.test(url)) {
  throw new Error("PUBLIC_NEWSLETTER_ENDPOINT richiede un URL HTTPS");
}
export const endpoint = url ? new URL(url) : null;
