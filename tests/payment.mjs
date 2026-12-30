import assert from "node:assert/strict";
import { POST } from "../app/api/payment/route.ts";

const card = "a".repeat(64);
const request = (data) => POST(new Request("https://example.org/api/payment/", {
  method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify(data)
}));
delete process.env.RAZORPAY_KEY_ID;
assert.equal((await request({card})).status,503);
process.env.RAZORPAY_KEY_ID = "test";
process.env.RAZORPAY_KEY_SECRET = "dummy";
const payment = {order_id:"order_123", status:"captured", amount:2100, currency:"INR", amount_refunded:0};
let items = [];
const stored = {id:payment.order_id, amount:2100, currency:"INR", status:"paid", notes:{}};
global.fetch = async (url, options) => {
  if (options.method === "POST") {
    const body = JSON.parse(options.body);
    assert.equal(body.amount,2100);
    assert.equal(body.currency,"INR");
    return Response.json({id:payment.order_id});
  }
  if (url.endsWith("/order_123")) {
    if (options.method === "PATCH") stored.notes = JSON.parse(options.body).notes;
    return Response.json(stored);
  }
  assert.ok(url.endsWith("/order_123/payments"));
  return Response.json({items});
};
const order = await (await request({card,amount:1})).json();
assert.equal((await request({...order,card:"b".repeat(64)})).status,403);
const verify = async () => (await request({...order,card})).json();
assert.equal((await verify()).paid,false);
for (const change of [{status:"failed"},{status:"authorized"},{amount:1},{currency:"USD"},{amount_refunded:2100},{order_id:"order_456"}]) {
  items = [{...payment,...change}];
  assert.equal((await verify()).paid,false);
}
items = [payment];
assert.equal((await verify()).paid,true);
assert.equal((await verify()).paid,true);
const redeem = fingerprint => request({...order,card,fingerprint});
assert.equal((await redeem("bad")).status,400);
items = [];
assert.equal((await redeem(card)).status,403);
items = [payment];
const attempts = await Promise.all([redeem(card),redeem("b".repeat(64))]);
assert.equal(attempts.filter(r=>r.ok).length,1);
assert.equal((await verify()).paid,false);
assert.equal((await verify()).used,true);
assert.equal((await redeem(card)).status,200);
assert.equal((await redeem("b".repeat(64))).status,409);
console.log("Payment and redemption tests passed");
