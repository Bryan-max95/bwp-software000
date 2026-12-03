import { after, NextResponse } from "next/server";
import { mailer } from "@/lib/server/mail";
import { sql } from "@/lib/server/db";

export async function POST(request: Request) {
  const payload = await request.json();
  if (!payload?.fullName || !payload.email || !payload.company) {
    return NextResponse.json({ error: "Datos requeridos incompletos" }, { status: 400 });
  }

  await sql`INSERT INTO contact_requests (payload,status) VALUES (${sql.json(payload)},'PENDING')`;
  after(async () => {
    // The lead is available in the admin portal even when email delivery is interrupted.
    try {
      await mailer.sendMail({
        from: `BWP Software <${process.env.GMAIL_EMAIL}>`,
        to: process.env.YOUR_EMAIL,
        replyTo: payload.email,
        subject: `Nueva solicitud web: ${payload.company}`,
        text: [
          `Nombre: ${payload.fullName}`, `Empresa: ${payload.company}`, `Correo: ${payload.email}`,
          `Teléfono: ${payload.phone || ""}`, `Solución: ${payload.solutionType || ""}`,
          `Descripción: ${payload.projectDescription || payload.description || payload.requirements || ""}`,
        ].join("\n"),
      });
    } catch {
      console.error("The contact request was saved, but its email notification failed.");
    }
  });
  return NextResponse.json({ ok: true }, { status: 201 });
}
