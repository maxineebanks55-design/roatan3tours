const APP_NAME = "Roatan 3S Tours";

function doGet(e) {
  return handleRequest(e, "GET");
}

function doPost(e) {
  return handleRequest(e, "POST");
}

function handleRequest(e, method) {
  try {
    const payload = parsePayload(e, method);

    Logger.log("Payload recibido: " + JSON.stringify(payload));

    if (method === "GET" && !payload.transactionId && !payload.customerEmail) {
      return jsonResponse({
        ok: true,
        message: "Webhook activo.",
        app: APP_NAME,
        timestamp: new Date().toISOString(),
      });
    }

    const transactionId = payload.transactionId || "N/A";
    const amount = Number(payload.amount || 0).toFixed(2);
    const currency = payload.currency || "USD";
    const customerEmail = (payload.customerEmail || "").trim();
    const adminEmail = (payload.adminEmail || "").trim();
    const customerName = (payload.customerName || "").trim();
    const customerDni = (payload.customerDni || "").trim();
    const reservationDate = (payload.reservationDate || "").trim();
    const attendees = Number(payload.attendees || 1);
    const subtotal = Number(payload.subtotal || 0).toFixed(2);
    const paidAt = payload.paidAt || new Date().toISOString();
    const items = Array.isArray(payload.items) ? payload.items : [];
    const reservationCode = generateReservationCode(transactionId);

    Logger.log("customerEmail: " + customerEmail);
    Logger.log("adminEmail: " + adminEmail);

    if (!customerEmail && !adminEmail) {
      Logger.log("Error: No hay correos destino en el payload");
      return jsonResponse({
        ok: false,
        message:
          "Faltan correos destino en el payload. CE: " +
          customerEmail +
          " | AE: " +
          adminEmail,
      });
    }

    const itemsHtml = buildItemsHtml(items);
    const itemsText = buildItemsText(items);

    const customerSubject = `Reserva confirmada ${reservationCode} - ${APP_NAME}`;
    const customerBodyHtml = `
      <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;line-height:1.5;color:#0f172a">
        <h2 style="margin:0 0 8px">¡Reserva confirmada!</h2>
        <p>Tu pago fue recibido correctamente.</p>
        <p><strong>Código de reserva:</strong> ${escapeHtml(reservationCode)}<br/>
        <strong>Transacción:</strong> ${escapeHtml(transactionId)}<br/>
        <strong>Cliente:</strong> ${escapeHtml(customerName || customerEmail)}<br/>
        <strong>Documento:</strong> ${escapeHtml(customerDni || "N/A")}<br/>
        <strong>Fecha de reserva:</strong> ${escapeHtml(reservationDate || "N/A")}<br/>
        <strong>Asistentes:</strong> ${escapeHtml(attendees)}<br/>
        <strong>Fecha:</strong> ${escapeHtml(paidAt)}<br/>
        <strong>Subtotal:</strong> ${escapeHtml(subtotal)} ${escapeHtml(currency)}<br/>
        <strong>Total:</strong> ${escapeHtml(amount)} ${escapeHtml(currency)}</p>
        <h3 style="margin:20px 0 8px">Detalle</h3>
        ${itemsHtml}
        <p style="margin-top:20px">Si necesitas ayuda, responde este correo.</p>
      </div>
    `;

    const adminSubject = `Nueva reserva ${reservationCode} - ${APP_NAME}`;
    const adminBodyHtml = `
      <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;line-height:1.5;color:#0f172a">
        <h2 style="margin:0 0 8px">Se registró una nueva reserva</h2>
        <p><strong>Código de reserva:</strong> ${escapeHtml(reservationCode)}<br/>
        <strong>Transacción:</strong> ${escapeHtml(transactionId)}<br/>
        <strong>Nombre:</strong> ${escapeHtml(customerName || "N/A")}<br/>
        <strong>Cliente:</strong> ${escapeHtml(customerEmail)}<br/>
        <strong>Documento:</strong> ${escapeHtml(customerDni || "N/A")}<br/>
        <strong>Fecha de reserva:</strong> ${escapeHtml(reservationDate || "N/A")}<br/>
        <strong>Asistentes:</strong> ${escapeHtml(attendees)}<br/>
        <strong>Fecha:</strong> ${escapeHtml(paidAt)}<br/>
        <strong>Subtotal:</strong> ${escapeHtml(subtotal)} ${escapeHtml(currency)}<br/>
        <strong>Total:</strong> ${escapeHtml(amount)} ${escapeHtml(currency)}</p>
        <h3 style="margin:20px 0 8px">Productos</h3>
        ${itemsHtml}
      </div>
    `;

    if (customerEmail) {
      MailApp.sendEmail({
        to: customerEmail,
        subject: customerSubject,
        htmlBody: customerBodyHtml,
        body: `Reserva confirmada.\nCódigo de reserva: ${reservationCode}\nTransacción: ${transactionId}\nCliente: ${customerName || customerEmail}\nDocumento: ${customerDni || "N/A"}\nFecha de reserva: ${reservationDate || "N/A"}\nAsistentes: ${attendees}\nFecha de pago: ${paidAt}\nSubtotal: ${subtotal} ${currency}\nTotal: ${amount} ${currency}\n\n${itemsText}`,
        name: APP_NAME,
      });
      Logger.log("Correo al cliente enviado a: " + customerEmail);
    }

    if (adminEmail) {
      MailApp.sendEmail({
        to: adminEmail,
        subject: adminSubject,
        htmlBody: adminBodyHtml,
        body: `Nueva reserva.\nCódigo de reserva: ${reservationCode}\nID transacción: ${transactionId}\nNombre: ${customerName || "N/A"}\nCliente: ${customerEmail}\nDocumento: ${customerDni || "N/A"}\nFecha de reserva: ${reservationDate || "N/A"}\nAsistentes: ${attendees}\nFecha de pago: ${paidAt}\nSubtotal: ${subtotal} ${currency}\nTotal: ${amount} ${currency}\n\n${itemsText}`,
        name: APP_NAME,
      });
      Logger.log("Correo al admin enviado a: " + adminEmail);
    }

    return jsonResponse({
      ok: true,
      message: "Recibos enviados correctamente.",
      transactionId: transactionId,
      reservationCode: reservationCode,
      sentCustomer: Boolean(customerEmail),
      sentAdmin: Boolean(adminEmail),
    });
  } catch (error) {
    Logger.log("Error en doPost: " + String(error));
    Logger.log("Stack: " + error.stack);
    return jsonResponse({
      ok: false,
      message: "Error procesando la solicitud: " + String(error),
      error: String(error),
    });
  }
}

function parsePayload(e, method) {
  if (method === "POST") {
    const raw = (e && e.postData && e.postData.contents) || "{}";
    return JSON.parse(raw);
  }

  const params = (e && e.parameter) || {};
  if (params.payload) {
    return JSON.parse(params.payload);
  }

  return {
    transactionId: params.transactionId,
    amount: params.amount,
    currency: params.currency,
    customerEmail: params.customerEmail,
    adminEmail: params.adminEmail,
    customerName: params.customerName,
    customerDni: params.customerDni,
    reservationDate: params.reservationDate,
    attendees: params.attendees,
    subtotal: params.subtotal,
    paidAt: params.paidAt,
    items: params.items ? JSON.parse(params.items) : [],
  };
}

function generateReservationCode(transactionId) {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const tx = String(transactionId || "NA")
    .replace(/[^a-zA-Z0-9]/g, "")
    .slice(-6)
    .toUpperCase();
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();

  return `R3S-${year}${month}${day}-${tx}-${random}`;
}

function buildItemsHtml(items) {
  if (!items.length) {
    return "<p>No hay ítems en la compra.</p>";
  }

  const rows = items
    .map(function (item) {
      const title = escapeHtml(String(item.title || "Producto"));
      const quantity = Number(item.quantity || 0);
      const unitPrice = Number(item.unitPrice || 0).toFixed(2);
      const lineTotal = Number(item.lineTotal || 0).toFixed(2);
      return `<tr>
        <td style="padding:8px;border:1px solid #e2e8f0">${title}</td>
        <td style="padding:8px;border:1px solid #e2e8f0;text-align:center">${quantity}</td>
        <td style="padding:8px;border:1px solid #e2e8f0;text-align:right">${unitPrice}</td>
        <td style="padding:8px;border:1px solid #e2e8f0;text-align:right">${lineTotal}</td>
      </tr>`;
    })
    .join("");

  return `<table style="border-collapse:collapse;width:100%;font-size:14px">
    <thead>
      <tr>
        <th style="padding:8px;border:1px solid #e2e8f0;text-align:left">Producto</th>
        <th style="padding:8px;border:1px solid #e2e8f0;text-align:center">Cant.</th>
        <th style="padding:8px;border:1px solid #e2e8f0;text-align:right">Unit.</th>
        <th style="padding:8px;border:1px solid #e2e8f0;text-align:right">Subtotal</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>`;
}

function buildItemsText(items) {
  if (!items.length) {
    return "Sin ítems.";
  }

  return items
    .map(function (item) {
      const title = String(item.title || "Producto");
      const quantity = Number(item.quantity || 0);
      const unitPrice = Number(item.unitPrice || 0).toFixed(2);
      const lineTotal = Number(item.lineTotal || 0).toFixed(2);
      return `- ${title} | Cant: ${quantity} | Unit: ${unitPrice} | Subtotal: ${lineTotal}`;
    })
    .join("\n");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
