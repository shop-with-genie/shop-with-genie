export default function CheckoutPage() {
  return (
    <main style={{ padding: 30 }}>
      <h1>Checkout</h1>

      <p>Product: Viral LED Decor</p>
      <strong style={{ fontSize: 22 }}>LKR 3,750</strong>

      <p style={{ marginTop: 20 }}>
        Delivery to Sri Lanka in 7–14 days
      </p>

      <a
        href="https://wa.me/94XXXXXXXXX"
        style={{
          display: "inline-block",
          marginTop: 20,
          background: "black",
          color: "white",
          padding: "12px 16px",
          borderRadius: 10,
          textDecoration: "none",
        }}
      >
        Confirm Order via WhatsApp
      </a>
    </main>
  );
}
