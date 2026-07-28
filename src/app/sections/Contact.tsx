"use client";

import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import { useState } from "react";
import Container from "../components/Container";
import SectionTitle from "../components/SectionTitle";
import { links } from "../lib/constants";

const inputClass =
  "w-full rounded-lg border border-[rgba(167,139,250,0.15)] bg-[#121212] px-4 py-3 text-white outline-none backdrop-blur-[10px] transition duration-200 placeholder:text-gray-500 focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED]";

const panelClass =
  "h-full rounded-xl border border-[rgba(167,139,250,0.15)] bg-white/[0.04] p-6 backdrop-blur-[10px]";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const linkIcons: ReactNode[] = [
    <svg
      key="email"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5 fill-white"
    >
      <path d="M1.5 5.25A2.25 2.25 0 0 1 3.75 3h16.5a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 20.25 21H3.75A2.25 2.25 0 0 1 1.5 18.75V5.25Zm2.27-.75 8.23 6.17 8.23-6.17H3.77Zm17.23 2.06-8.55 6.41a.75.75 0 0 1-.9 0L3 6.56v12.19c0 .41.34.75.75.75h16.5c.41 0 .75-.34.75-.75V6.56Z" />
    </svg>,
    <svg
      key="linkedin"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5 fill-[#0A66C2]"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.03-1.85-3.03-1.85 0-2.13 1.45-2.13 2.94v5.66H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.61 0 4.27 2.38 4.27 5.48v6.26ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>,
    <svg
      key="github"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5 fill-white"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12.1c0 5.16 3.3 9.54 7.9 11.08.58.11.79-.26.79-.57 0-.28-.01-1.03-.02-2.03-3.21.71-3.89-1.57-3.89-1.57-.53-1.36-1.3-1.72-1.3-1.72-1.06-.74.08-.73.08-.73 1.18.08 1.8 1.23 1.8 1.23 1.04 1.81 2.74 1.28 3.41.98.11-.77.41-1.28.74-1.57-2.56-.3-5.25-1.3-5.25-5.78 0-1.28.45-2.32 1.19-3.14-.12-.3-.52-1.52.11-3.16 0 0 .97-.32 3.19 1.2A10.9 10.9 0 0 1 12 6.05c.97 0 1.94.13 2.85.39 2.22-1.52 3.18-1.2 3.18-1.2.64 1.64.24 2.86.12 3.16.74.82 1.18 1.86 1.18 3.14 0 4.49-2.7 5.47-5.27 5.77.42.36.79 1.07.79 2.16 0 1.56-.01 2.82-.01 3.2 0 .31.2.69.8.57 4.6-1.54 7.89-5.92 7.89-11.08C23.5 5.65 18.35.5 12 .5Z" />
    </svg>,
  ];

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setSuccess(false);

    if (
      !process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ||
      !process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ||
      !process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
    ) {
      console.error("Missing EmailJS environment variables");
      setLoading(false);
      return;
    }

    try {
      console.log("Sending email with:", form);

      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
      );

      setForm({ name: "", email: "", message: "" });
      setSuccess(true);
    } catch (error) {
      console.error("EmailJS send failed:", error);
      alert("Message could not be sent. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <SectionTitle
            title="Contact"
            description="Send a message or reach out through the quick links."
          />
          <div className="grid items-stretch gap-8 md:grid-cols-2 md:gap-12">
            <form
              className={`${panelClass} flex flex-col space-y-4`}
              onSubmit={handleSubmit}
            >
              <input
                className={inputClass}
                placeholder="Name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
              <input
                className={inputClass}
                placeholder="Email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
              />
              <textarea
                className={`${inputClass} min-h-36 flex-1 resize-none`}
                placeholder="Message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
              />
              <button
                type="submit"
                disabled={loading}
                className="w-fit rounded-lg border border-[#7C3AED] bg-[#7C3AED] px-6 py-3 text-sm font-medium text-white shadow-[0_12px_35px_rgba(124,58,237,0.22)] transition duration-200 hover:scale-105 hover:border-[#6D28D9] hover:bg-[#6D28D9] hover:shadow-[0_16px_45px_rgba(124,58,237,0.28)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
              {success ? (
                <p className="text-sm text-green-400">
                  Message sent successfully!
                </p>
              ) : null}
            </form>
            <div className={panelClass}>
              <h3 className="text-xl font-semibold text-white">Quick links</h3>
              <div className="mt-6 space-y-4">
                {links.map((link, index) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="flex items-center gap-4 rounded-lg border border-[rgba(167,139,250,0.15)] bg-white/[0.04] p-4 backdrop-blur-[10px] transition duration-200 hover:-translate-y-[2px] hover:border-[#7C3AED] hover:shadow-[0_18px_45px_rgba(124,58,237,0.08)]"
                  >
                    <span className="text-xl" aria-hidden="true">
                      {linkIcons[index]}
                    </span>
                    <span>
                      <span className="text-sm text-gray-400">{link.label}</span>
                      <span className="mt-1 block font-medium text-white">
                        {link.value}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
