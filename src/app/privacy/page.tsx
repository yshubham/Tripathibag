export default function Privacy() {
  return (
    <>
      <section className="bg-[var(--navy)] text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-playfair)]">Privacy Policy</h1>
          <p className="text-gray-300 mt-2">Last updated: December 2026</p>
        </div>
      </section>
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-gray max-w-none space-y-6 text-gray-600 leading-relaxed [&_h2]:text-[var(--navy)] [&_h2]:font-[family-name:var(--font-playfair)] [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-10 [&_h2]:mb-4">
          <p>Tripathi Enterprise (&quot;Company&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.</p>

          <h2>1. Information We Collect</h2>
          <p><strong>Personal Information:</strong> When you use our contact form or sign up, we may collect your name, email address, phone number, and any message content you provide.</p>
          <p><strong>Usage Data:</strong> We automatically collect certain information about your device and browsing activity, including your IP address, browser type, operating system, referring URLs, pages viewed, and access times.</p>

          <h2>2. How We Use Your Information</h2>
          <p>We use the collected information for the following purposes:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>To respond to your inquiries and provide customer support</li>
            <li>To send you information about our products, services, and promotional offers</li>
            <li>To contact you via phone calls or SMS regarding your account and services</li>
            <li>To improve our website and user experience</li>
            <li>To comply with legal obligations</li>
          </ul>

          <h2>3. Consent to Communications</h2>
          <div className="bg-[var(--cream)] border-l-4 border-[var(--gold)] p-6 rounded-r-lg">
            <p className="font-semibold text-[var(--navy)]">
              By providing your phone number during the sign-up/contact us process, you explicitly consent to receive calls and SMS messages from us regarding your account, services, and promotional offers, in accordance with applicable laws and regulations.
            </p>
          </div>

          <h2>4. Data Sharing</h2>
          <p>We do not sell, trade, or rent your personal information to third parties. We may share your information with trusted service providers who assist us in operating our website and conducting our business, subject to confidentiality agreements.</p>

          <h2>5. Data Security</h2>
          <p>We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.</p>

          <h2>6. Cookies</h2>
          <p>Our website may use cookies to enhance your browsing experience. You can choose to disable cookies through your browser settings, though this may affect certain features of the website.</p>

          <h2>7. Your Rights</h2>
          <p>You have the right to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Access the personal data we hold about you</li>
            <li>Request correction of inaccurate data</li>
            <li>Request deletion of your personal data</li>
            <li>Opt out of promotional communications</li>
            <li>Withdraw your consent at any time</li>
          </ul>

          <h2>8. Data Retention</h2>
          <p>We retain your personal information only for as long as necessary to fulfil the purposes outlined in this Privacy Policy, unless a longer retention period is required by law.</p>

          <h2>9. Changes to This Policy</h2>
          <p>We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically.</p>

          <h2>10. Contact Us</h2>
          <p>If you have questions about this Privacy Policy or wish to exercise your rights, contact us:</p>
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
