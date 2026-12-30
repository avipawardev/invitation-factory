type Order = { used?:boolean; key:string; order:string; proof:string; amount:number; currency:string; paid?:boolean; pending?:boolean };
type Checkout = new (options: object) => { open(): void };
declare global { interface Window { Razorpay?: Checkout } }

async function loadCheckout() {
  if (!window.Razorpay) {
    await new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve();
      script.onerror = reject;
      document.head.append(script);
    });
  }
  return window.Razorpay!;
}

type Receipt = { order: string; proof: string; card: string };
async function digest(bytes: ArrayBuffer) {
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hash), n => n.toString(16).padStart(2,"0")).join("");
}

async function request(data: object) {
  const response = await fetch((process.env.NEXT_PUBLIC_PAYMENT_ORIGIN || "") + "/api/payment/", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (response.status === 503) throw new Error("offline");
  if (response.status === 409) throw new Error("used");
  if (!response.ok) throw new Error("verification");
  return response.json();
}

export async function finalize(receipt: Receipt, png: Blob) {
  const fingerprint = await digest(await png.arrayBuffer());
  const saved = await request({ ...receipt, fingerprint });
  if (saved.fingerprint !== fingerprint) throw new Error("verification");
}

export async function pay(details: string, en: boolean, restoreOnly = false): Promise<Receipt | false> {
  const card = await digest(new TextEncoder().encode(details).buffer);
  const storage = "invitation:v1:" + card;
  const raw = localStorage.getItem(storage);
  if (restoreOnly && !raw) return false;
  const previous = raw ? JSON.parse(raw) : {};
  let result: Order = await request({ order: previous.order, proof: previous.proof, card });
  if (result.paid) return { order: result.order, proof: result.proof, card };
  if (restoreOnly) return false;
  if (result.used) result = await request({ card });
  if (result.pending) throw new Error("verification");
  const { order, proof, key, amount, currency } = result;
  localStorage.setItem(storage, JSON.stringify({ order, proof }));
  const Razorpay = await loadCheckout();
  const completed = await new Promise<boolean>((resolve) => {
    new Razorpay({
      key, amount, currency, order_id: order, name: "Invitation Factory",
      description: en ? "One invitation • One final export" : "एक पत्रिका • एक अंतिम प्रत",
      theme: { color: "#a22244" },
      handler: () => resolve(true),
      modal: { ondismiss: () => resolve(false) },
    }).open();
  });
  if (!completed) return false;
  for (let attempt = 0; attempt < 4; attempt++) {
    if ((await request({ order, proof, card })).paid) return { order, proof, card };
    await new Promise(resolve => setTimeout(resolve, 1500));
  }
  throw new Error("verification");
}
