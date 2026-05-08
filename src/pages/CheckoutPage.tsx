import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
import { useCart } from "../context/CartContext";
import { getConfig, listServices } from "../lib/cms";
import type { AdditionalService, SiteConfig } from "../types";

export function CheckoutPage() {
  const { items, total, removeItem, updateQuantity, addItem, clearCart } =
    useCart();
  const [services, setServices] = useState<AdditionalService[]>([]);
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [paymentMessage, setPaymentMessage] = useState("");

  useEffect(() => {
    listServices().then(setServices);
    getConfig().then(setConfig);
  }, []);

  const paypalClientId = config?.paypal_client_id?.trim() ?? "";

  const notifyReceiptWebhook = async (
    transactionId: string,
    payerEmail: string,
  ) => {
    const endpoint = config?.receipt_webhook_url?.trim();
    if (!endpoint) return;

    const payload = {
      transactionId,
      currency: "USD",
      amount: Number(total.toFixed(2)),
      paidAt: new Date().toISOString(),
      customerEmail: payerEmail,
      adminEmail: config?.email ?? "",
      customerPhone: config?.phone ?? "",
      items: items.map((item) => ({
        id: item.id,
        kind: item.kind,
        title: item.title,
        quantity: item.quantity,
        unitPrice: item.price,
        lineTotal: Number((item.quantity * item.price).toFixed(2)),
      })),
    };

    try {
      await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
    } catch {
      setPaymentMessage(
        "Pago recibido, pero no se pudo notificar por correo. Revisa la URL del Apps Script.",
      );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.3 }}
      className="grid gap-6 lg:grid-cols-[1fr_360px]"
    >
      <section className="space-y-4 rounded-3xl border border-cyan-100 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold">Checkout</h1>

        {items.length === 0 ? (
          <p className="text-sm text-slate-600">Tu carrito está vacío.</p>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <article
                key={`${item.kind}-${item.id}`}
                className="rounded-xl border border-slate-200 p-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-medium text-slate-900">{item.title}</p>
                    <p className="text-xs uppercase text-slate-500">
                      {item.kind}
                    </p>
                  </div>
                  <p className="font-semibold text-cyan-700">${item.price}</p>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <input
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(event) =>
                      updateQuantity(
                        item.id,
                        item.kind,
                        Number.parseInt(event.target.value || "1", 10),
                      )
                    }
                    className="w-20 rounded-lg border border-slate-300 px-2 py-1 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => removeItem(item.id, item.kind)}
                    className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium hover:bg-slate-200"
                  >
                    Eliminar
                  </button>
                </div>
              </article>
            ))}
            <button
              type="button"
              onClick={clearCart}
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
            >
              Vaciar carrito
            </button>
          </div>
        )}
      </section>

      <aside className="space-y-4 rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Servicios adicionales</h2>
        {services.map((service) => (
          <div
            key={service.id}
            className="rounded-xl border border-slate-200 p-3"
          >
            <p className="font-medium">{service.name}</p>
            <p className="text-sm text-slate-600">{service.description}</p>
            <div className="mt-2 flex items-center justify-between">
              <p className="font-semibold text-orange-600">${service.price}</p>
              <button
                type="button"
                onClick={() =>
                  addItem({
                    id: service.id,
                    title: service.name,
                    price: service.price,
                    kind: "service",
                  })
                }
                className="rounded-lg bg-orange-500 px-3 py-1 text-sm font-semibold text-white hover:bg-orange-600"
              >
                Agregar
              </button>
            </div>
          </div>
        ))}

        <div className="rounded-xl bg-cyan-50 p-4">
          <p className="text-sm text-slate-600">Total</p>
          <p className="text-3xl font-bold text-cyan-800">
            ${total.toFixed(2)}
          </p>

          {config?.payments_enabled ? (
            paypalClientId ? (
              items.length > 0 ? (
                <div className="mt-4 space-y-3">
                  <PayPalScriptProvider
                    options={{
                      clientId: paypalClientId,
                      currency: "USD",
                      intent: "capture",
                    }}
                  >
                    <PayPalButtons
                      style={{
                        layout: "vertical",
                        shape: "pill",
                        label: "pay",
                      }}
                      createOrder={(_, actions) =>
                        actions.order.create({
                          intent: "CAPTURE",
                          purchase_units: [
                            {
                              amount: {
                                currency_code: "USD",
                                value: total.toFixed(2),
                              },
                              description:
                                "Compra de tours y servicios en Roatan 3S Tours",
                            },
                          ],
                        })
                      }
                      onApprove={async (data, actions) => {
                        if (!actions.order) return;
                        const capturedOrder = await actions.order.capture();
                        const payerEmail =
                          capturedOrder.payer?.email_address ?? "";
                        await notifyReceiptWebhook(
                          capturedOrder.id ?? data.orderID,
                          payerEmail,
                        );
                        clearCart();
                        setPaymentMessage(
                          "Pago aprobado correctamente. Te enviamos recibo por correo.",
                        );
                      }}
                      onError={() => {
                        setPaymentMessage(
                          "Ocurrió un error con PayPal. Intenta nuevamente.",
                        );
                      }}
                    />
                  </PayPalScriptProvider>
                </div>
              ) : (
                <p className="mt-3 rounded-xl bg-slate-100 px-3 py-2 text-sm text-slate-700">
                  Agrega productos al carrito para habilitar el pago.
                </p>
              )
            ) : (
              <p className="mt-3 rounded-xl bg-amber-100 px-3 py-2 text-sm text-amber-800">
                El módulo de pagos está temporalmente deshabilitado.
              </p>
            )
          ) : (
            <p className="mt-3 rounded-xl bg-amber-100 px-3 py-2 text-sm text-amber-800">
              El módulo de pagos está temporalmente deshabilitado.
            </p>
          )}

          {paymentMessage ? (
            <p className="mt-3 rounded-xl bg-emerald-100 px-3 py-2 text-sm text-emerald-800">
              {paymentMessage}
            </p>
          ) : null}
        </div>
      </aside>
    </motion.div>
  );
}
