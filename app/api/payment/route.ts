import { createHmac, timingSafeEqual } from "node:crypto";

const amount = 2100;
const currency = "INR";
const error = (status: number) => Response.json({ error: status }, { status });

const site = "https://invitation-factory-t3yb.onrender.com";
const cors = {
  "Access-Control-Allow-Origin": site,
  "Access-Control-Allow-Methods": "POST",
  "Access-Control-Allow-Headers": "Content-Type",
};

export function OPTIONS() {
  return new Response(null, { status: 204, headers: cors });
}

export async function POST(request: Request) {
  const response = await payment(request);
  response.headers.set("Access-Control-Allow-Origin", site);
  return response;
}

async function payment(request: Request) {
  const key = process.env.RAZORPAY_KEY_ID;
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!key || !secret) return error(503);
  if (request.headers.get("content-type") !== "application/json" ||
      (request.headers.get("sec-fetch-site") === "cross-site" && request.headers.get("origin") !== site)) return error(403);

  const input = await request.json().catch(() => null);
  if (typeof input?.card !== "string" || !/^[a-f0-9]{64}$/.test(input.card)) return error(400);
  const { card, order, proof } = input;
  const sign = (id: string) => createHmac("sha256", secret)
    .update("card-v1:" + card + ":" + id).digest();

  async function api(path: string, body?: object) {
    const result = await fetch("https://api.razorpay.com/v1/orders" + path, {
      method: body ? "POST" : "GET",
      headers: {
        Authorization: "Basic " + Buffer.from(key + ":" + secret).toString("base64"),
        "Content-Type": "application/json",
      },
      body: body && JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    if (!result.ok) throw new Error("Gateway unavailable");
    return result.json();
  }

  try {
    if (order === undefined) {
      const { id } = await api("", { amount, currency, receipt: crypto.randomUUID() });
      if (!/^order_[a-zA-Z0-9]+$/.test(id)) return error(502);
      return Response.json({ key, amount, currency, order: id, proof: sign(id).toString("hex") });
    }
    if (typeof order !== "string" || !/^order_[a-zA-Z0-9]+$/.test(order) ||
        typeof proof !== "string" || !/^[a-f0-9]{64}$/.test(proof) ||
        !timingSafeEqual(sign(order), Buffer.from(proof, "hex"))) return error(403);

    // Check directly with Razorpay even after a reload or lost checkout callback.
    const { items } = await api("/" + order + "/payments");
    const paid = items.some((p: {order_id:string; status:string; amount:number; currency:string; amount_refunded:number}) =>
      p.order_id === order && p.status === "captured" && p.amount === amount &&
      p.currency === currency && p.amount_refunded === 0);
    const pending = items.some((p: {status:string}) => p.status !== "failed");
    return Response.json({ paid, pending, key, amount, currency, order, proof });
  } catch {
    return error(502);
  }
}
