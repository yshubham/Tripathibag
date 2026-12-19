export default function Refund() {
  return (
    <>
      <section className="bg-[var(--navy)] text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-playfair)]">Refund & Cancellation Policy</h1>
          <p className="text-gray-300 mt-2">Last updated: December 2026</p>
        </div>
      </section>
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-gray max-w-none space-y-6 text-gray-600 leading-relaxed [&_h2]:text-[var(--navy)] [&_h2]:font-[family-name:var(--font-playfair)] [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-10 [&_h2]:mb-4">
          <p>At Tripathi Enterprise, customer satisfaction is our priority. Please review our refund and cancellation policy below.</p>

          <h2>1. Current Sales Model</h2>
          <p>Tripathi Enterprise currently operates as a business-to-business (B2B) and offline retail operation. Our website is for informational and inquiry purposes only. No direct online transactions are processed through this website at this time.</p>

          <h2>2. Order Cancellations</h2>
          <p>For orders placed through direct communication (phone, email, or in-person), cancellations may be requested before the order is dispatched. Please contact us immediately at <a href="mailto:doxphillipx@gmail.com" className="text-[var(--gold)] hover:underline">doxphillipx@gmail.com</a> or call <a href="tel:+918271544964" className="text-[var(--gold)] hover:underline">+91 82715 44964</a>.</p>

          <h2>3. Refund Eligibility</h2>
          <p>Refunds may be considered under the following circumstances:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Product received is damaged or defective</li>
            <li>Product received does not match the order specification</li>
            <li>Order was cancelled before dispatch (subject to verification)</li>
          </ul>

          <h2>4. Refund Process</h2>
          <p>To request a refund, contact us within 7 days of receiving the product with your order details and photographs of any damage/defect. We will review your request and respond within 5 business days.</p>

          <h2>5. Non-Refundable Items</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Customized or personalized products</li>
            <li>Products showing signs of use or wear</li>
            <li>Products returned after 7 days of delivery</li>
          </ul>

          <h2>6. Refund Timeline</h2>
          <p>Approved refunds will be processed within 10–15 business days through the original payment method or as mutually agreed upon.</p>

          <h2>7. Contact Us</h2>
          <p>For any refund or cancellation queries:</p>
          <p><strong>Tripathi Enterprise</strong><br />
            B/154, Sector 23 And 24 Road, New Delhi, 110042, India<br />
            Email: <a href="mailto:doxphillipx@gmail.com" className="text-[var(--gold)] hover:underline">doxphillipx@gmail.com</a><br />
            Phone: <a href="tel:+918271544964" className="text-[var(--gold)] hover:underline">+91 82715 44964</a>
          </p>
        </div>
      </section>
    </>
  );
}
