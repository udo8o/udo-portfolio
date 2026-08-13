"use server";

import { Resend } from "resend";
import { z } from "zod";
import { siteConfig } from "@/site.config";

const submissionSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Enter a valid email"),
  message: z.string().min(10, "Message is a little short"),
  // Honeypot — real visitors never see or fill this field.
  company: z.string().max(0, "Spam check failed"),
});

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message?: string;
};

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const parsed = submissionSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
    company: formData.get("company") ?? "",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Please check the form and try again.",
    };
  }

  const { name, email, message } = parsed.data;

  if (!process.env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not set — contact form cannot send mail.");
    return {
      status: "error",
      message: "Something went wrong on our end. Please email directly instead.",
    };
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: "UDO Website <contact@udo8o.com>",
      to: siteConfig.contactEmail,
      replyTo: email,
      subject: `New message from ${name}`,
      text: message,
    });

    return { status: "success" };
  } catch (error) {
    console.error("Contact form send failed:", error);
    return {
      status: "error",
      message: "Something went wrong sending that. Please email directly instead.",
    };
  }
}
