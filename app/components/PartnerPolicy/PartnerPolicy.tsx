"use client";
import React, { useState } from "react";
import { Col, Container, Button, Form } from "react-bootstrap";
import "./PartnerPolicy.css";

const PartnerPolicy = () => {
  const [consent, setConsent] = useState(false);

  const openPartnerAuth = () => {
    const authUrl = process.env.NEXT_PUBLIC_PARTNER_AUTH_URL;
    if (!authUrl) {
      alert("Partner authentication URL is not configured. Please contact support.");
      return;
    }
    window.open(authUrl, "_blank");
  };

  return (
    <Container className="d-flex justify-content-center">
      <Col xs={12} md={8}>
        <h1 className="style">Partner Privacy Policy</h1>

        <h5>Terms and Conditions of Use — Email Access for Pension Payment Tracking (Nigeria)</h5>

        <h5>1. Introduction</h5>
        <p>
          These Terms and Conditions (“Terms”) outline how we collect and process limited email
          information strictly for pension payment tracking. By continuing, you consent to the
          practices described below. This notice complies with the Nigeria Data Protection Act
          (NDPA, 2023) and incorporates principles from the UK General Data Protection Regulation
          (UK GDPR) for broader compliance and transparency.
        </p>

        <h5>2. Purpose of Email Access</h5>
        <p>
          We request permission to access your email inbox solely to detect and record the date and
          time of pension payment notifications from your pension provider. This helps us:
        </p>
        <ul className="policy-list">
          <li>Improve the accuracy and timeliness of our pension monitoring tools.</li>
          <li>Analyse payment patterns and improve service delivery insights.</li>
        </ul>
        <p>
          <strong>We do not read or access the full content of your emails,</strong> only the
          metadata related to pension notifications.
        </p>

        <h5>3. Scope and Limitations of Access</h5>
        <ul className="policy-list">
          <li>Only access pension-related notifications.</li>
          <li>Not access or store unrelated email content.</li>
          <li>Not sell or share your personal data with third parties.</li>
          <li>Not use your email content for marketing or profiling.</li>
        </ul>

        <h5>4. Legal Basis for Data Processing</h5>
        <p>Our legal basis under Section 25(2) of the NDPA and Article 6 of UK GDPR is:</p>
        <ul className="policy-list">
          <li>
            <strong>Explicit Consent:</strong> By agreeing to these Terms, you grant us specific,
            informed consent to access your pension-related email notifications for the purposes
            described. You may withdraw this consent at any time.
          </li>
        </ul>

        <h5>5. Data Protection and Security</h5>
        <ul className="policy-list">
          <li>End-to-end encryption and secure access protocols.</li>
          <li>Minimal data collection (only timestamp and subject line of pension alerts).</li>
          <li>No data sharing unless required by law.</li>
          <li>Adherence to industry-standard security measures.</li>
        </ul>

        <h5>6. Data Retention</h5>
        <ul className="policy-list">
          <li>The pension payment date and time.</li>
          <li>The sender (pension institution).</li>
          <li>Minimal metadata to support pattern recognition.</li>
        </ul>
        <p>
          Your data will be stored securely and retained only while your partner account remains
          active or until you request deletion.
        </p>

        <h5>7. Your Rights</h5>
        <ul className="policy-list">
          <li>Withdraw your consent at any time.</li>
          <li>Request access, correction, or deletion of the data we hold about you.</li>
          <li>
            Lodge a complaint with the Nigeria Data Protection Commission (NDPC) if your data rights
            are violated.
          </li>
        </ul>

        <h5>8. Revoking Access</h5>
        <ul className="policy-list">
          <li>Disable permissions via your email settings or app dashboard.</li>
          <li>
            <em>Note:</em> Revoking access may limit our ability to monitor pension notifications on
            your behalf.
          </li>
        </ul>

        <h5>9. Contact Us</h5>
        <p>
          For questions, data requests, or concerns, please contact:
          <br />
          Email: <a href="mailto:customerservice@penaid.ng">customerservice@penaid.ng</a>
          <br />
          Address: 10 Bode Thomas Street, Surulere, Lagos
        </p>

        <p>
          <strong>By selecting “I Agree”, you confirm that:</strong>
        </p>
        <ul className="policy-list">
          <li>You understand and accept the above Terms.</li>
          <li>You consent to us accessing your pension-related emails as described.</li>
          <li>You acknowledge that you can revoke access at any time.</li>
        </ul>

        <Form>
          <Form.Check
            id="consent"
            type="checkbox"
            label="I Agree"
            required
            checked={consent}
            onChange={() => setConsent(!consent)}
            className="mb-3"
          />
          <Button
            type="button"
            className="width-btn"
            onClick={openPartnerAuth}
            disabled={!consent}
            variant="secondary"
          >
            Become a Partner
          </Button>
        </Form>
      </Col>
    </Container>
  );
};

export default PartnerPolicy;
