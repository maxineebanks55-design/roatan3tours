const APP_NAME = "Roatan 3S Tours";

function doPost(e) {
  try {
    const payload = JSON.parse(
      (e && e.postData && e.postData.contents) || "{}",
    );

    const transactionId = payload.transactionId || "N/A";
    const amount = Number(payload.amount || 0).toFixed(2);
    const currency = payload.currency || "USD";
    const customerEmail = (payload.customerEmail || "").trim();
    const adminEmail = (payload.adminEmail || "").trim();
    const paidAt = payload.paidAt || new Date().toISOString();
    const items = Array.isArray(payload.items) ? payload.items : [];

    if (!customerEmail || !adminEmail) {
      return jsonResponse({
        ok: false,
        message: "Faltan customerEmail o adminEmail en el payload.",
      });
    }

    const itemsHtml = buildItemsHtml(items);
    const itemsText = buildItemsText(items);

    const customerSubject = `Recibo de pago #${transactionId} - ${APP_NAME}`;
    const customerBodyHtml = `
      <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;line-height:1.5;color:#0f172a">
        <h2 style="margin:0 0 8px">¡Gracias por tu compra!</h2>
        <p>Tu pago fue recibido correctamente.</p>
        <p><strong>Transacción:</strong> ${escapeHtml(transactionId)}<br/>
        <strong>Fecha:</strong> ${escapeHtml(paidAt)}<br/>
        <strong>Total:</strong> ${escapeHtml(amount)} ${escapeHtml(currency)}</p>
        <h3 style="margin:20px 0 8px">Detalle</h3>
        ${itemsHtml}
        <p style="margin-top:20px">Si necesitas ayuda, responde este correo.</p>
      </div>
    `;

    const adminSubject = `Nueva transacción #${transactionId} - ${APP_NAME}`;
    const adminBodyHtml = `
      <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;line-height:1.5;color:#0f172a">
        <h2 style="margin:0 0 8px">Se registró un nuevo pago</h2>
        <p><strong>Transacción:</strong> ${escapeHtml(transactionId)}<br/>
        <strong>Cliente:</strong> ${escapeHtml(customerEmail)}<br/>
        <strong>Fecha:</strong> ${escapeHtml(paidAt)}<br/>
        <strong>Total:</strong> ${escapeHtml(amount)} ${escapeHtml(currency)}</p>
        <h3 style="margin:20px 0 8px">Productos</h3>
        ${itemsHtml}
      </div>
    `;

    MailApp.sendEmail({
      to: customerEmail,
      subject: customerSubject,
      htmlBody: customerBodyHtml,
      body: `Pago recibido.\nTransacción: ${transactionId}\nFecha: ${paidAt}\nTotal: ${amount} ${currency}\n\n${itemsText}`,
      name: APP_NAME,
    });

    MailApp.sendEmail({
      to: adminEmail,
      subject: adminSubject,
      htmlBody: adminBodyHtml,
      body: `Nueva transacción.\nID: ${transactionId}\nCliente: ${customerEmail}\nFecha: ${paidAt}\nTotal: ${amount} ${currency}\n\n${itemsText}`,
      name: APP_NAME,
    });

    return jsonResponse({
      ok: true,
      message: "Recibos enviados correctamente.",
      transactionId: transactionId,
    });
  } catch (error) {
    return jsonResponse({
      ok: false,
      message: "Error procesando la solicitud.",
      error: String(error),
    });
  }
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
