import { Resend } from "resend";

export default {
  async fetch(request) {
    if (request.method !== "POST") {
      return Response.json(
        { success: false, error: "Method not allowed" },
        { status: 405 },
      );
    }

    try {
      const { email, message } = (await request.json()) ?? {};

      if (
        typeof email !== "string" ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        typeof message !== "string" ||
        !message.trim() ||
        message.length > 5000
      ) {
        return Response.json(
          { success: false, error: "Invalid email data" },
          { status: 400 },
        );
      }

      const apiKey = process.env.RESEND_API_KEY;
      const recipient = process.env.CONTACT_EMAIL;

      if (!apiKey || !recipient) {
        return Response.json(
          { success: false, error: "Server configuration error" },
          { status: 500 },
        );
      }

      const resend = new Resend(apiKey);

      const { data, error } = await resend.emails.send({
        from: "onboarding@resend.dev",
        to: recipient,
        subject: "Nuevo mensaje desde el portfolio",
        text: `Email: ${email}\n\nMensaje:\n${message}`,
      });

      if (error) {
        return Response.json(
          { success: false, error: "Error sending email" },
          { status: 502 },
        );
      }

      return Response.json({ success: true, data }, { status: 200 });
    } catch {
      return Response.json(
        { success: false, error: "Internal server error" },
        { status: 500 },
      );
    }
  },
};
