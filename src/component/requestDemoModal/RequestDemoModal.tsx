"use client";

import * as React from "react";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  pageTitle?: string;
};

// ⚠️ Replace with your real Brevo API key → Brevo Dashboard → SMTP & API → API Keys
const BREVO_API_KEY = process.env.NEXT_PUBLIC_BREVO_API_KEY;
console.log(process.env.NEXT_PUBLIC_API_KEY);
console.log("KEY:", BREVO_API_KEY);

// ⚠️ Where the demo request email will be delivered
const TO_EMAIL = "abittanaik@gmail.com";


type FormState = {
  firstName: string;
  lastName:  string;
  phone:     string;
  email:     string;
  company:   string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

// ── Validation ────────────────────────────────────────────────
const validate = (formState: FormState): FormErrors => {
  const errors: FormErrors = {};

  if (!formState.firstName.trim())
    errors.firstName = "First name is required.";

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

  if (!formState.company.trim())
    errors.company = "Company name is required.";

  return errors;
};


export default function RequestDemoModal({ isOpen, onClose, pageTitle }: Props) {
  const [formState, setFormState] = React.useState<FormState>({
    firstName: "",
    lastName:  "",
    phone:     "",
    email:     "",
    company:   "",
  });

  const [errors, setErrors] = React.useState<FormErrors>({});
  const [submitStatus, setSubmitStatus] = React.useState<"idle" | "sending" | "success" | "error">("idle");

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    // Clear the error for this field as soon as user starts typing
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleClose = () => {
    setFormState({ firstName: "", lastName: "", phone: "", email: "", company: "" });
    setErrors({});
    setSubmitStatus("idle");
    onClose();
  };

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    // Run validation first — stop if there are errors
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
          // FROM: the user who requested the demo
        //   sender: {
        //     email: formState.email,
        //   },
        sender: {
            name: `${formState.firstName} ${formState.lastName}`,
            email: formState.email,
        },
          // TO: pooja's inbox
          to: [
            {
              email: TO_EMAIL,
            },
          ],
          // // REPLY TO: commented out as not required for now
          // replyTo: {
          //   name:  `${formState.firstName} ${formState.lastName}`,
          //   email: formState.email,
          // },
          subject: `New Demo Request - ${pageTitle || "Website"}`,
            htmlContent: `
            <h2>New Demo Request</h2>
            <p><strong>First Name:</strong> ${formState.firstName}</p>
            <p><strong>Last Name:</strong> ${formState.lastName}</p>
            <p><strong>Email:</strong> ${formState.email}</p>
            <p><strong>Phone:</strong> ${formState.phone}</p>
            <p><strong>Company:</strong> ${formState.company}</p>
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

        <button className="demo-modal-close" onClick={handleClose} aria-label="Close">✕</button>

        <div className="demo-modal-header">
          <span className="demo-eyebrow">Get Started</span>
          <h2>Request a Demo</h2>
          <p>Tell us about yourself and we'll be in touch shortly.</p>
        </div>

        {submitStatus === "success" ? (
          <div className="demo-modal-success">
            <div className="demo-modal-success-icon">✓</div>
            <h3>Thank You for Reaching Out</h3>
            <p>We have received your demo request and will get back to you as soon as possible. We look forward to connecting with you.</p>
            <button className="demo-button-primary" onClick={handleClose}>Close</button>
          </div>
        ) : (
          <div className="demo-modal-form">

            {/* First Name & Last Name */}
            <div className="demo-modal-row">
              <div className="demo-modal-field">
                <label htmlFor="firstName">First Name <span className="demo-required">*</span></label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  placeholder="John"
                  value={formState.firstName}
                  onChange={handleFormChange}
                  className={errors.firstName ? "input-error" : ""}
                />
                {errors.firstName && <span className="demo-field-error">{errors.firstName}</span>}
              </div>
              <div className="demo-modal-field">
                <label htmlFor="lastName">Last Name </label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  placeholder="Smith"
                  value={formState.lastName}
                  onChange={handleFormChange}
                
                />
              
              </div>
            </div>

            {/* Email */}
            <div className="demo-modal-field">
              <label htmlFor="email">Email Address <span className="demo-required">*</span></label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="john@company.com"
                value={formState.email}
                onChange={handleFormChange}
                className={errors.email ? "input-error" : ""}
              />
              {errors.email && <span className="demo-field-error">{errors.email}</span>}
            </div>

            {/* Phone */}
            <div className="demo-modal-field">
              <label htmlFor="phone">Phone Number <span className="demo-required">*</span></label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+91 98765 43210"
                value={formState.phone}
                onChange={handleFormChange}
                className={errors.phone ? "input-error" : ""}
              />
              {errors.phone && <span className="demo-field-error">{errors.phone}</span>}
            </div>

            {/* Company */}
            <div className="demo-modal-field">
              <label htmlFor="company">Company Name <span className="demo-required">*</span></label>
              <input
                id="company"
                name="company"
                type="text"
                placeholder="Acme Corp"
                value={formState.company}
                onChange={handleFormChange}
                className={errors.company ? "input-error" : ""}
              />
              {errors.company && <span className="demo-field-error">{errors.company}</span>}
            </div>

            {submitStatus === "error" && (
              <p className="demo-modal-error">Something went wrong. Please try again.</p>
            )}

            <button
              className="demo-button-primary demo-modal-submit"
              onClick={handleSubmit}
              disabled={submitStatus === "sending"}
            >
              {submitStatus === "sending" ? "Sending…" : "Submit Request"}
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
    to   { opacity: 1; transform: scale(1) translateY(0); }
  }
  .demo-modal-close {
    position: absolute; top: 18px; right: 18px;
    width: 36px; height: 36px; border-radius: 50%;
    border: 1px solid rgba(18,34,53,0.1); background: rgba(18,34,53,0.04);
    cursor: pointer; font-size: 14px; display: grid; place-items: center;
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
  .demo-modal-header p  { margin: 0; color: #5f7188; font-size: 0.95rem; }
  .demo-modal-form  { display: flex; flex-direction: column; gap: 16px; }
  .demo-modal-row   { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .demo-modal-field { display: flex; flex-direction: column; gap: 4px; }
  .demo-modal-field label { font-size: 0.85rem; font-weight: 700; color: #26415e; }
  .demo-required { color: #e53e3e !important; margin-left: 2px; }
  .demo-modal-field input {
    height: 46px; padding: 0 14px; border-radius: 12px;
    border: 1.5px solid rgba(18,34,53,0.14); background: rgba(249,252,255,0.8);
    font-size: 0.95rem; color: #122235; outline: none; width: 100%;
    transition: border-color 0.15s, box-shadow 0.15s;
  }
  .demo-modal-field input:focus {
    border-color: #1d9be8; box-shadow: 0 0 0 1px rgba(29,155,232,0.12);
  }
    
.demo-modal-field input.input-error {
  border: 0.5px solid #e53e3e; box-shadow: none;
}
  .demo-modal-field input::placeholder { color: #a0aec0; }
  .demo-field-error { font-size: 0.78rem; color: #e53e3e !important; margin-top: 2px; }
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
.demo-field-error { font-size: 0.78rem; color: #e53e3e !important; margin-top: 2px; }
  .demo-modal-success {
    display: flex; flex-direction: column; align-items: center;
    gap: 12px; padding: 20px 0; text-align: center;
  }
  .demo-modal-error { color: #e53e3e !important; font-size: 0.9rem; margin: 0; }
  .demo-modal-success-icon {
    width: 64px; height: 64px; border-radius: 50%;
    background: linear-gradient(135deg, #1d9be8, #3bb54a);
    display: grid; place-items: center; color: #fff; font-size: 28px; font-weight: 700;
  }
  .demo-modal-success h3 { margin: 0; font-size: 1.5rem; color: #122235; }
  .demo-modal-success p  { margin: 0; color: #5f7188; }
  .demo-modal-success .demo-button-primary { margin-top: 8px; padding: 12px 28px; }
  @media (max-width: 480px) {
    .demo-modal { padding: 28px 20px; }
    .demo-modal-row { grid-template-columns: 1fr; }
  }
`;