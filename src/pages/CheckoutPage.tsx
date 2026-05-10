import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { getConfig, listServices } from "../lib/cms";
import type { AdditionalService, SiteConfig } from "../types";

export function CheckoutPage() {
  const { items, total, removeItem, updateQuantity, addItem, clearCart } =
    useCart();
  const [services, setServices] = useState<AdditionalService[]>([]);
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [paymentMessage, setPaymentMessage] = useState("");
  const [servicesExpanded, setServicesExpanded] = useState(false);
  const [bookingData, setBookingData] = useState({
    fullName: "",
    email: "",
    dni: "",
    reservationDate: "",
    attendees: 1,
  });

  useEffect(() => {
    listServices().then(setServices);
    getConfig().then(setConfig);
  }, []);

  const paypalClientId = config?.paypal_client_id?.trim() ?? "";
  const baseTotal = total;
  const adjustedTotal = baseTotal * bookingData.attendees;
  const isBookingValid =
    bookingData.fullName.trim().length > 0 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(bookingData.email.trim()) &&
    bookingData.dni.trim().length > 0 &&
    bookingData.reservationDate.length > 0 &&
    bookingData.attendees >= 1;
  const minDate = new Date().toISOString().split("T")[0];

  const notifyReceiptWebhook = async (
    transactionId: string,
    payerEmail: string,
  ) => {
    const endpoint = config?.receipt_webhook_url?.trim();
    if (!endpoint) return;

    const payload = {
      transactionId,
      currency: "USD",
      amount: Number(adjustedTotal.toFixed(2)),
      subtotal: Number(baseTotal.toFixed(2)),
      paidAt: new Date().toISOString(),
      customerEmail: bookingData.email.trim() || payerEmail,
      customerName: bookingData.fullName,
      customerDni: bookingData.dni,
      reservationDate: bookingData.reservationDate,
      attendees: bookingData.attendees,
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
      className="grid gap-4 sm:gap-6 lg:grid-cols-[1fr_380px]"
    >
      <section className="space-y-4 rounded-2xl border border-cyan-100 bg-white p-4 shadow-sm sm:rounded-3xl sm:p-6">
        <h1 className="text-2xl font-bold text-slate-900">Checkout</h1>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <p className="text-slate-500">Tu carrito está vacío.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <article
                key={`${item.kind}-${item.id}`}
                className="flex flex-col gap-3 rounded-xl border border-slate-200 p-4 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-slate-900">{item.title}</p>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                      {item.kind}
                    </p>
                  </div>
                  <p className="font-bold text-cyan-700">${item.price}</p>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-slate-500">Cant:</span>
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
                      className="w-16 rounded-lg border border-slate-300 px-2 py-1.5 text-center text-sm font-medium focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id, item.kind)}
                    className="rounded-lg bg-red-50 px-4 py-1.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-100 active:bg-red-200"
                  >
                    Eliminar
                  </button>
                </div>
              </article>
            ))}
            <div className="pt-2">
              <button
                type="button"
                onClick={clearCart}
                className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 active:bg-slate-950 sm:w-auto"
              >
                Vaciar carrito
              </button>
            </div>
          </div>
        )}
      </section>

      <aside className="space-y-6 rounded-2xl border border-orange-100 bg-white p-4 shadow-sm sm:rounded-3xl sm:p-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">
              Servicios adicionales
            </h2>
            <button
              type="button"
              onClick={() => setServicesExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50 sm:hidden"
              aria-expanded={servicesExpanded}
              aria-label="Mostrar u ocultar servicios adicionales"
            >
              {servicesExpanded ? "Ocultar" : "Ver"}
              <ChevronDown
                size={14}
                className={`transition-transform ${servicesExpanded ? "rotate-180" : "rotate-0"}`}
              />
            </button>
          </div>

          <div
            className={`grid gap-3 sm:gap-4 ${servicesExpanded ? "grid" : "hidden"} sm:grid`}
          >
            {services.map((service) => (
              <div
                key={service.id}
                className="flex flex-col gap-2 rounded-xl border border-slate-200 p-3 shadow-sm sm:gap-3 sm:p-4"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900 sm:text-base">
                    {service.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 line-clamp-2 sm:text-sm">
                    {service.description}
                  </p>
                </div>
                <div className="flex flex-col gap-2 border-t border-slate-100 pt-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-3">
                  <p className="text-base font-bold text-orange-600 sm:text-lg">
                    ${service.price}
                  </p>
                  <div className="flex w-full items-center gap-2 sm:w-auto">
                    <Link
                      to={`/servicios/${service.id}`}
                      className="flex-1 rounded-lg bg-slate-100 px-3 py-1.5 text-center text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200 sm:flex-none sm:py-2 sm:text-sm"
                    >
                      Detalle
                    </Link>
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
                      className="flex-1 rounded-lg bg-orange-500 px-3 py-1.5 text-center text-xs font-semibold text-white transition-colors hover:bg-orange-600 sm:flex-none sm:py-2 sm:text-sm"
                    >
                      Agregar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {!servicesExpanded ? (
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600 sm:hidden">
              Toca “Ver” para agregar servicios sin ocupar toda la pantalla.
            </div>
          ) : null}
        </div>

        <div className="rounded-2xl bg-cyan-50 p-4 sm:p-5">
          <div className="mb-6 space-y-4 rounded-xl bg-white p-4 shadow-sm border border-cyan-100">
            <p className="text-base font-bold text-slate-900">
              Datos de la reserva
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-1.5 text-sm font-medium text-slate-700 sm:col-span-2">
                <span>Nombre completo</span>
                <input
                  type="text"
                  value={bookingData.fullName}
                  onChange={(event) =>
                    setBookingData((prev) => ({
                      ...prev,
                      fullName: event.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                  placeholder="Ej. Miguel Hernández"
                />
              </label>

              <label className="space-y-1.5 text-sm font-medium text-slate-700 sm:col-span-2">
                <span>Correo electrónico</span>
                <input
                  type="email"
                  value={bookingData.email}
                  onChange={(event) =>
                    setBookingData((prev) => ({
                      ...prev,
                      email: event.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                  placeholder="ejemplo@correo.com"
                />
              </label>

              <label className="space-y-1.5 text-sm font-medium text-slate-700">
                <span>Número de DNI o Pasaporte</span>
                <input
                  type="text"
                  value={bookingData.dni}
                  onChange={(event) =>
                    setBookingData((prev) => ({
                      ...prev,
                      dni: event.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                  placeholder="Ej. 0801-1990-00000"
                />
              </label>

              <label className="space-y-1.5 text-sm font-medium text-slate-700">
                <span>Fecha de reserva</span>
                <input
                  type="date"
                  min={minDate}
                  value={bookingData.reservationDate}
                  onChange={(event) =>
                    setBookingData((prev) => ({
                      ...prev,
                      reservationDate: event.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                />
              </label>

              <label className="space-y-1.5 text-sm font-medium text-slate-700 sm:col-span-2">
                <span>Cantidad de personas</span>
                <input
                  type="number"
                  min={1}
                  value={bookingData.attendees}
                  onChange={(event) =>
                    setBookingData((prev) => ({
                      ...prev,
                      attendees: Math.max(
                        1,
                        Number.parseInt(event.target.value || "1", 10),
                      ),
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                />
              </label>
            </div>
          </div>

          <div className="flex items-center justify-between border-b border-cyan-200/50 pb-3">
            <p className="text-sm font-medium text-slate-600">Subtotal</p>
            <p className="text-lg font-semibold text-cyan-800">
              ${baseTotal.toFixed(2)}
            </p>
          </div>
          <div className="flex items-center justify-between pt-3">
            <p className="text-sm font-bold text-slate-800">Total a pagar</p>
            <p className="text-3xl font-black text-cyan-800">
              ${adjustedTotal.toFixed(2)}
            </p>
          </div>

          {config?.payments_enabled ? (
            paypalClientId ? (
              items.length > 0 ? (
                <div className="mt-6 space-y-3">
                  {isBookingValid ? (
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
                          shape: "rect",
                          label: "pay",
                        }}
                        createOrder={(_, actions) =>
                          actions.order.create({
                            intent: "CAPTURE",
                            purchase_units: [
                              {
                                amount: {
                                  currency_code: "USD",
                                  value: adjustedTotal.toFixed(2),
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
                  ) : (
                    <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                      <p className="text-center text-sm font-medium text-amber-800">
                        Completa tus datos de reserva (nombre, correo, DNI,
                        fecha y personas) para habilitar el pago.
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
                  <p className="text-sm text-slate-600">
                    Agrega productos al carrito para pagar.
                  </p>
                </div>
              )
            ) : (
              <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-center">
                <p className="text-sm text-amber-800">
                  El módulo de pagos está temporalmente deshabilitado.
                </p>
              </div>
            )
          ) : (
            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-center">
              <p className="text-sm text-amber-800">
                El módulo de pagos está temporalmente deshabilitado.
              </p>
            </div>
          )}

          {paymentMessage ? (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center text-sm font-medium text-emerald-800 shadow-sm"
            >
              {paymentMessage}
            </motion.p>
          ) : null}
        </div>
      </aside>
    </motion.div>
  );
}