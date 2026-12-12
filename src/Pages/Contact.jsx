import { useState } from "react";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";
import Icon from "../components/Icon";

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
  const [status, setStatus] = useState("idle");

  async function sendInquiry({ name, email, message }) {
    setStatus("idle");
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAIL_SERVICE_ID,
        import.meta.env.VITE_EMAIL_TEMPLATE_ID,
        { name, email, message },
        import.meta.env.VITE_EMAIL_PUBLIC_KEY,
      );
      reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="bg-mist">
      <div className="frame py-10 lg:py-16">
        <form onSubmit={handleSubmit(sendInquiry)} noValidate onChange={() => setStatus("idle")}
          className="mx-auto max-w-[560px] space-y-5 rounded-xl border border-line bg-white p-5 sm:p-9">
          <div>
            <h1 className="page-title">Inquiry</h1>
            <p className="mt-2 text-muted">Tell us which equipment you need and how we can help.</p>
          </div>
          <div>
            <label className="font-medium" htmlFor="name">Name</label>
            <input id="name" autoComplete="name" className="field" placeholder="Your name"
              aria-invalid={!!errors.name} aria-describedby={errors.name && "name-error"}
              {...register("name", { required: "Enter your name." })} />
            {errors.name && <p id="name-error" className="mt-1 text-sm text-red-800">{errors.name.message}</p>}
          </div>
          <div>
            <label className="font-medium" htmlFor="email">Email</label>
            <input id="email" type="email" autoComplete="email" className="field" placeholder="you@example.com"
              aria-invalid={!!errors.email} aria-describedby={errors.email && "email-error"}
              {...register("email", {
                required: "Enter your email address.",
                pattern: { value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, message: "Enter a valid email address." },
              })} />
            {errors.email && <p id="email-error" className="mt-1 text-sm text-red-800">{errors.email.message}</p>}
          </div>
          <div>
            <label className="font-medium" htmlFor="message">Message</label>
            <textarea id="message" className="field min-h-36 resize-y" placeholder="Your message"
              aria-invalid={!!errors.message} aria-describedby={errors.message && "message-error"}
              {...register("message", { required: "Enter your message." })} />
            {errors.message && <p id="message-error" className="mt-1 text-sm text-red-800">{errors.message.message}</p>}
          </div>
          <button className="button w-full sm:w-40" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending…" : "Send"} <Icon name="arrow" />
          </button>
          <div role="status" className="empty:hidden">
            {status === "sent" && <p>Your inquiry has been sent.</p>}
            {status === "failed" && <p className="text-red-800">We couldn’t send your inquiry. Please try again or use the contact details below.</p>}
          </div>
        </form>
      </div>
    </div>
  );
}
