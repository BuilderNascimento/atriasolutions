import { NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/lib/site";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const phone = String(body?.phone ?? "").trim();
    const message = String(body?.message ?? "").trim();
    const address = String(body?.address ?? "").trim();
    const service = String(body?.service ?? "").trim();
    const preferredDate = String(body?.preferredDate ?? "").trim();
    const source = String(body?.source ?? "").trim().slice(0, 200);

    // Anti-spam 1 : le champ piège est rempli uniquement par les robots.
    // On répond « ok » sans rien envoyer pour ne pas leur révéler le piège.
    const honeypot = String(body?.website ?? "").trim();
    if (honeypot) {
      console.warn("[contact] spam bloqué (champ piège rempli)");
      return NextResponse.json({ ok: true });
    }

    // Anti-spam 2 : un humain met plus de 3 secondes à remplir le formulaire.
    // Un appel direct à l'API sans ce temps (ou trop rapide) est rejeté.
    const elapsedMs = Number(body?.elapsedMs);
    if (!Number.isFinite(elapsedMs) || elapsedMs < 3000) {
      console.warn("[contact] spam bloqué (envoi trop rapide ou direct)", {
        elapsedMs: body?.elapsedMs,
      });
      return NextResponse.json(
        { ok: false, error: "Merci de réessayer dans quelques secondes." },
        { status: 400 }
      );
    }

    if (!name || !email || !phone || !message || !service) {
      return NextResponse.json(
        { ok: false, error: "Champs requis manquants." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("[contact] RESEND_API_KEY manquante");
      return NextResponse.json(
        { ok: false, error: "Configuration e-mail manquante." },
        { status: 500 }
      );
    }

    const to = (
      process.env.CONTACT_TO_EMAIL ?? siteConfig.contact.email
    ).trim();

    // Domaine vérifié : envoyer depuis contact@atriasolutionsparis.com
    // Ne pas utiliser onboarding@resend.dev si le destinataire est le domaine pro.
    const configuredFrom = process.env.CONTACT_FROM_EMAIL?.trim();
    const defaultFrom = `Atria Solutions <${siteConfig.contact.email}>`;
    const from =
      configuredFrom && !configuredFrom.includes("onboarding@resend.dev")
        ? configuredFrom
        : defaultFrom;

    const resend = new Resend(apiKey);

    const textLines = [
      "Nouvelle demande de devis - Atria Solutions",
      "",
      `Nom : ${name}`,
      `Téléphone : ${phone}`,
      `E-mail : ${email}`,
      `Adresse : ${address || "-"}`,
      `Service : ${service}`,
      `Date souhaitée : ${preferredDate || "-"}`,
      `Page d'origine : ${source || "-"}`,
      "",
      "Message :",
      message,
    ];

    const html = `
      <div style="font-family:Arial,sans-serif;line-height:1.5;color:#0e2438">
        <h2 style="margin:0 0 16px">Nouvelle demande de devis</h2>
        <p style="margin:0 0 8px"><strong>Nom :</strong> ${escapeHtml(name)}</p>
        <p style="margin:0 0 8px"><strong>Téléphone :</strong> ${escapeHtml(phone)}</p>
        <p style="margin:0 0 8px"><strong>E-mail :</strong> ${escapeHtml(email)}</p>
        <p style="margin:0 0 8px"><strong>Adresse :</strong> ${escapeHtml(address || "-")}</p>
        <p style="margin:0 0 8px"><strong>Service :</strong> ${escapeHtml(service)}</p>
        <p style="margin:0 0 8px"><strong>Date souhaitée :</strong> ${escapeHtml(preferredDate || "-")}</p>
        <p style="margin:0 0 8px"><strong>Page d'origine :</strong> ${escapeHtml(source || "-")}</p>
        <p style="margin:16px 0 8px"><strong>Message :</strong></p>
        <p style="white-space:pre-wrap;margin:0">${escapeHtml(message)}</p>
      </div>
    `;

    const { data, error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: `Devis - ${service} - ${name}`,
      text: textLines.join("\n"),
      html,
    });

    if (error) {
      console.error("[contact] Resend error:", { from, to, error });
      return NextResponse.json(
        {
          ok: false,
          error: "Envoi de l'e-mail impossible.",
          detail: error.message,
        },
        { status: 502 }
      );
    }

    console.info("[contact] email sent:", data?.id, { from, to });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Requête invalide." },
      { status: 400 }
    );
  }
}
