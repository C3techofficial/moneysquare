
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { sendInquiry } from "../../services/inquiry";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    const inquiry = {
      name: formData.get("name").trim(),
      email: formData.get("email").trim(),
      phone: formData.get("phone").trim(),
      message: formData.get("message").trim(),
    };

    setLoading(true);
    setError("");
    setSubmitted(false);

    try {
      await sendInquiry(inquiry);

      setSubmitted(true);
      form.reset();

    } catch (err) {
      console.error("Inquiry error:", err);
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Your name
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          autoComplete="name"
          required
        />
      </label>

      <label>
        Email address
        <input
          type="email"
          name="email"
          placeholder="you@example.com"
          autoComplete="email"
          required
        />
      </label>

      <label>
        Phone Number
        <input
          type="tel"
          name="phone"
          placeholder="Enter your 10-digit mobile number"
          inputMode="numeric"
          autoComplete="tel"
          pattern="[0-9]{10}"
          maxLength={10}
          required
        />
      </label>

      <label>
        What can we help with?
        <textarea
          name="message"
          required
          placeholder="Tell us what you'd like to explore"
          rows={4}
        />
      </label>

      <button
        className="button primary"
        type="submit"
        disabled={loading}
      >
        {loading
          ? "Sending..."
          : submitted
            ? "Send another enquiry"
            : "Send enquiry"}

        <ArrowRight size={16} />
      </button>

      {submitted && (
        <p className="form-success">
          <Check size={15} />
          Your enquiry has been submitted!
        </p>
      )}

      {error && (
        <p className="form-error">
          {error}
        </p>
      )}
    </form>
  );
}