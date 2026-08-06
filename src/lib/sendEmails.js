import transporter from "./mailer";

export async function sendCustomerEmail(order) {
  const products = order.products
    .map((p) => `• ${p.name} x${p.quantity}`)
    .join("<br>");

  await transporter.sendMail({
    from: `"Quantum Motors" <${process.env.EMAIL_USER}>`,
    to: order.customer.email,
    subject: `Confirmación de compra - Orden #${order.orderNumber}`,
    html: `
      <h2>¡Gracias por tu compra, ${order.customer.firstName} ${order.customer.lastName}!</h2>

      <p>Tu pedido fue registrado correctamente.</p>

      <h3>Orden N.º ${order.orderNumber}</h3>

      <p><strong>Productos:</strong></p>
      <p>${products}</p>

      <h3>Total: $${order.total}</h3>

      <p>En breve comenzaremos a preparar tu pedido.</p>

      <p>Gracias por confiar en <strong>Quantum Motors</strong>.</p>
    `,
  });
}

export async function sendOwnerEmail(order) {
  const products = order.products
    .map((p) => `• ${p.name} x${p.quantity}`)
    .join("<br>");

  await transporter.sendMail({
    from: `"Quantum Motors" <${process.env.EMAIL_USER}>`,
    to: process.env.SHOP_EMAIL,
    subject: `Nueva compra recibida - Orden #${order.orderNumber}`,
    html: `
      <h2>Se registró una nueva compra.</h2>

      <p><strong>Cliente:</strong> ${order.customer.firstName} ${order.customer.lastName}</p>
      <p><strong>Email:</strong> ${order.customer.email}</p>

      <p><strong>Productos:</strong></p>
      <p>${products}</p>

      <h3>Total: $${order.total}</h3>
    `,
  });
}
