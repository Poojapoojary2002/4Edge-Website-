"use client";

import * as React from "react";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  pageTitle?: string;
};

const BREVO_API_KEY = process.env.NEXT_PUBLIC_BREVO_API_KEY;
const TO_EMAIL = "abittanaik@gmail.com";

type FormState = {
  message: string;
  name: string;
  email: string;
  phone: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const validate = (formState: FormState): FormErrors => {
  const errors: FormErrors = {};

  if (!formState.message.trim()) {
    errors.message = "Message is required.";
  }

  if (!formState.name.trim()) {
    errors.name = "Name is required.";
  }

  if (!formState.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!formState.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!/^[0-9+\-\s()]{7,15}$/.test(formState.phone)) {
    errors.phone = "Please enter a valid phone number.";
  }

  return errors;
};

export default function TalkToExpertModal({ isOpen, onClose, pageTitle }: Props) {
  const [formState, setFormState] = React.useState<FormState>({
    message: "",
    name: "",
    email: "",
    phone: "",
  });
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [submitStatus, setSubmitStatus] = React.useState<"idle" | "sending" | "success" | "error">("idle");

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleClose = () => {
    setFormState({ message: "", name: "", email: "", phone: "" });
    setErrors({});
    setSubmitStatus("idle");
    onClose();
  };

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    const validationErrors = validate(formState);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitStatus("sending");

    try {
      const response = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "api-key": BREVO_API_KEY || "",
        },
        body: JSON.stringify({
          sender: {
            name: formState.name,
            email: formState.email,
          },
          to: [{ email: TO_EMAIL }],
          subject: `Talk to Expert - ${pageTitle || "Website"}`,
          htmlContent: `
            <h2>Talk to Expert Request</h2>
            <p><strong>Message:</strong> ${formState.message}</p>
            <p><strong>Name:</strong> ${formState.name}</p>
            <p><strong>Email:</strong> ${formState.email}</p>
            <p><strong>Phone:</strong> ${formState.phone}</p>
            <p><strong>Page:</strong> ${pageTitle || "Website"}</p>
          `,
        }),
      });

      setSubmitStatus(response.ok ? "success" : "error");
    } catch {
      setSubmitStatus("error");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="demo-modal-overlay" onClick={handleClose}>
      <div className="demo-modal" onClick={(e) => e.stopPropagation()}>
        <button className="demo-modal-close" onClick={handleClose} aria-label="Close">
          x
        </button>

        <div className="demo-modal-header">
          <span className="demo-eyebrow">Talk to Expert</span>
          <h2>Talk to an Expert</h2>
          <p>Share your query and we will connect you with the right expert.</p>
        </div>

        {submitStatus === "success" ? (
          <div className="demo-modal-success">
            <div className="demo-modal-success-icon">OK</div>
            <h3>Thank you. We will be in touch soon.</h3>
            <p>One of our experts will contact you shortly.</p>
            <button className="demo-button-primary" onClick={handleClose}>
              Close
            </button>
          </div>
        ) : (
          <div className="demo-modal-form">
            <div className="demo-modal-field">
              <label htmlFor="expert-message">
                Your Message <span className="demo-required">*</span>
              </label>
              <textarea
                id="expert-message"
                name="message"
                placeholder="Describe your query"
                value={formState.message}
                onChange={handleFormChange}
                className={errors.message ? "input-error" : ""}
                rows={5}
              />
              {errors.message && <span className="demo-field-error">{errors.message}</span>}
            </div>

            <div className="demo-modal-field">
              <label htmlFor="expert-name">
                Name <span className="demo-required">*</span>
              </label>
              <input
                id="expert-name"
                name="name"
                type="text"
                placeholder="Full name"
                value={formState.name}
                onChange={handleFormChange}
                className={errors.name ? "input-error" : ""}
              />
              {errors.name && <span className="demo-field-error">{errors.name}</span>}
            </div>

            <div className="demo-modal-row">
              <div className="demo-modal-field">
                <label htmlFor="expert-email">
                  Email <span className="demo-required">*</span>
                </label>
                <input
                  id="expert-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formState.email}
                  onChange={handleFormChange}
                  className={errors.email ? "input-error" : ""}
                />
                {errors.email && <span className="demo-field-error">{errors.email}</span>}
              </div>

              <div className="demo-modal-field">
                <label htmlFor="expert-phone">
                  Mobile Number <span className="demo-required">*</span>
                </label>
                <input
                  id="expert-phone"
                  name="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={formState.phone}
                  onChange={handleFormChange}
                  className={errors.phone ? "input-error" : ""}
                />
                {errors.phone && <span className="demo-field-error">{errors.phone}</span>}
              </div>
            </div>

            {submitStatus === "error" && (
              <p className="demo-modal-error">Something went wrong. Please try again.</p>
            )}

            <button
              className="demo-button-primary demo-modal-submit"
              onClick={handleSubmit}
              disabled={submitStatus === "sending"}
            >
              {submitStatus === "sending" ? "Sending..." : "Send"}
            </button>
          </div>
        )}
      </div>
      <style>{modalStyles}</style>
    </div>
  );
}

const modalStyles = `
  .demo-modal-overlay {
    position: fixed; inset: 0; z-index: 1000;
    background: rgba(10, 20, 40, 0.55);
    backdrop-filter: blur(6px);
    display: flex; align-items: center; justify-content: center;
    padding: 24px;
    animation: overlayIn 0.2s ease;
  }
  @keyframes overlayIn { from { opacity: 0; } to { opacity: 1; } }

  .demo-modal {
    position: relative; width: 100%; max-width: 520px;
    background: #fff; border-radius: 28px; padding: 40px;
    box-shadow: 0 32px 80px rgba(13, 28, 48, 0.22);
    animation: modalIn 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
    max-height: 90vh; overflow-y: auto;
  }
  @keyframes modalIn {
    from { opacity: 0; transform: scale(0.92) translateY(20px); }
    to { opacity: 1; transform: scale(1) translateY(0); }
  }
  .demo-modal-close {
    position: absolute; top: 18px; right: 18px;
    width: 36px; height: 36px; border-radius: 50%;
    border: 1px solid rgba(18,34,53,0.1); background: rgba(18,34,53,0.04);
    cursor: pointer; font-size: 16px; display: grid; place-items: center;
    color: #122235;
  }
  .demo-modal-close:hover { background: rgba(18,34,53,0.08); }
  .demo-eyebrow {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 6px 12px; border-radius: 999px;
    background: rgba(29,155,232,0.1); color: #1d9be8;
    font-size: 0.75rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase;
  }
  .demo-modal-header { margin-bottom: 28px; }
  .demo-modal-header h2 { margin: 10px 0 6px; font-size: 1.8rem; letter-spacing: -0.03em; color: #122235; }
  .demo-modal-header p { margin: 0; color: #5f7188; font-size: 0.95rem; }
  .demo-modal-form { display: flex; flex-direction: column; gap: 16px; }
  .demo-modal-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .demo-modal-field { display: flex; flex-direction: column; gap: 4px; }
  .demo-modal-field label { font-size: 0.85rem; font-weight: 700; color: #26415e; }
  .demo-required { color: #e53e3e !important; margin-left: 2px; }
  .demo-modal-field input,
  .demo-modal-field textarea {
    width: 100%; padding: 0 14px; border-radius: 12px;
    border: 1.5px solid rgba(18,34,53,0.14); background: rgba(249,252,255,0.8);
    font-size: 0.95rem; color: #122235; outline: none;
    transition: border-color 0.15s, box-shadow 0.15s;
  }
  .demo-modal-field input { height: 46px; }
  .demo-modal-field textarea {
    min-height: 118px; padding-top: 12px; resize: vertical; line-height: 1.5;
  }
  .demo-modal-field input:focus,
  .demo-modal-field textarea:focus {
    border-color: #1d9be8; box-shadow: 0 0 0 1px rgba(29,155,232,0.12);
  }
  .demo-modal-field input.input-error,
  .demo-modal-field textarea.input-error {
    border: 1px solid #e53e3e; box-shadow: none;
  }
  .demo-modal-field input::placeholder,
  .demo-modal-field textarea::placeholder { color: #a0aec0; }
  .demo-field-error { font-size: 0.78rem; color: #e53e3e !important; margin-top: 2px; }
  .demo-modal-error { margin: 0; color: #e53e3e; font-size: 0.9rem; font-weight: 700; }
  .demo-button-primary {
    display: inline-flex; align-items: center; justify-content: center;
    background: linear-gradient(135deg, #1d9be8 0%, #3bb54a 100%);
    color: #fff; border: none; border-radius: 14px;
    font-size: 0.93rem; font-weight: 800; cursor: pointer;
    box-shadow: 0 16px 30px rgba(29,155,232,0.22);
    transition: transform 0.2s ease;
  }
  .demo-button-primary:hover { transform: translateY(-2px); }
  .demo-modal-submit { width: 100%; margin-top: 4px; min-height: 50px; font-size: 1rem; }
  .demo-modal-submit:disabled { opacity: 0.65; cursor: not-allowed; transform: none; }
  .demo-modal-success {
    display: flex; flex-direction: column; align-items: center;
    gap: 12px; padding: 20px 0; text-align: center;
  }
  .demo-modal-success-icon {
    width: 64px; height: 64px; border-radius: 50%;
    background: linear-gradient(135deg, #1d9be8, #3bb54a);
    display: grid; place-items: center; color: #fff; font-size: 28px; font-weight: 700;
  }
  .demo-modal-success h3 { margin: 0; font-size: 1.5rem; color: #122235; }
  .demo-modal-success p { margin: 0; color: #5f7188; }
  .demo-modal-success .demo-button-primary { margin-top: 8px; padding: 12px 28px; }
  @media (max-width: 480px) {
    .demo-modal { padding: 28px 20px; }
    .demo-modal-row { grid-template-columns: 1fr; }
  }
`;
