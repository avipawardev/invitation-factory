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
global.fetch = async (url, options) => {
  if (options.method === "POST") {
    const body = JSON.parse(options.body);
    assert.equal(body.amount,2100);
    assert.equal(body.currency,"INR");
    return Response.json({id:payment.order_id});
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
console.log("Payment tests passed");
