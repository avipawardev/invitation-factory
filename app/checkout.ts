type Order = { key:string; order:string; proof:string; amount:number; currency:string; paid?:boolean; pending?:boolean };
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

export async function pay(details: string, en: boolean, restoreOnly = false) {
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(details));
  const card = Array.from(new Uint8Array(hash), n => n.toString(16).padStart(2,"0")).join("");
  const storage = "invitation:v1:" + card;
  async function check(): Promise<Order> {
    const saved = JSON.parse(localStorage.getItem(storage) || "{}");
    const response = await fetch((process.env.NEXT_PUBLIC_PAYMENT_ORIGIN || "") + "/api/payment/", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...saved, card }),
    });
    if (response.status === 503) throw new Error("offline");
    if (!response.ok) throw new Error("verification");
    return response.json();
  }
  if (restoreOnly && !localStorage.getItem(storage)) return false;
  const result = await check();
  if (result.paid) return true;
  if (restoreOnly) return false;
  if (result.pending) throw new Error("verification");
  const { order, proof, key, amount, currency } = result;
  localStorage.setItem(storage, JSON.stringify({ order, proof }));
  const Razorpay = await loadCheckout();
  const completed = await new Promise<boolean>((resolve) => {
    new Razorpay({
      key, amount, currency, order_id: order, name: "Invitation Factory",
      description: en ? "One template • Editing and 4K export" : "एक नमुना • संपादन व 4K डाउनलोड",
      theme: { color: "#a22244" },
      handler: () => resolve(true),
      modal: { ondismiss: () => resolve(false) },
    }).open();
  });
  if (!completed) return false;
  for (let attempt = 0; attempt < 4; attempt++) {
    if ((await check()).paid) return true;
    await new Promise(resolve => setTimeout(resolve, 1500));
  }
  throw new Error("verification");
}
