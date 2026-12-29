"use server";

import { z } from "zod";
import { siteConfig } from "@/config/site";
import { getUI } from "@/content";
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n";
import type { ContactState } from "./contact-state";

/**
 * El idioma llega en un campo oculto del formulario: la acción corre en el
 * servidor, sin acceso al segmento de la URL, y los mensajes de error tienen
 * que volver en el idioma que está viendo la persona.
 */
function messagesFor(raw: FormDataEntryValue | null) {
  const value = typeof raw === "string" && isLocale(raw) ? raw : DEFAULT_LOCALE;
  return getUI(value).contact.form;
}

type Validation = ReturnType<typeof messagesFor>["validation"];

function schemaFor(t: Validation) {
  return z.object({
    name: z.string().trim().min(2, t.name).max(80, t.nameLong),
    email: z.email(t.email),
    subject: z.string().trim().min(3, t.subject).max(120, t.subjectLong),
    message: z.string().trim().min(20, t.message).max(3000, t.messageLong),
  });
}

/**
 * Nadie escribe nombre, correo, asunto y veinte caracteres de mensaje en menos
 * de tres segundos: por debajo de eso el envío es automático.
 */
const ESPERA_MINIMA_MS = 3000;

type FormMessages = ReturnType<typeof messagesFor>;

/**
 * Un envío de bot se descarta devolviendo exactamente la misma respuesta que
 * uno bueno. Si viera un error sabría qué lo delató y volvería corregido; así
 * se va creyendo que el mensaje salió. Queda la traza en el log del servidor,
 * que el bot no ve.
 */
function descartar(form: FormMessages, motivo: string): ContactState {
  console.warn(`Formulario de contacto descartado: ${motivo}.`);
  return {
    status: "success",
    message: form.status.success,
  };
}

export async function sendContactMessage(
  _prevState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const form = messagesFor(formData.get("locale"));
  const withEmail = (template: string) =>
    template.replace("{email}", siteConfig.email);

  // Campo trampa: existe en el HTML y parece un campo más, pero está fuera de
  // la vista y fuera del orden de tabulación, así que solo lo rellena algo que
  // lea el formulario en crudo.
  //
  // El nombre tiene que quedarse lejos de cualquier categoría de la libreta de
  // direcciones del navegador (empresa, organización, dirección, teléfono...).
  // Chrome decide qué rellenar por el name, el id y el texto de la etiqueta, y
  // en esos campos ignora autocomplete="off" a propósito: si alguien acepta su
  // perfil guardado al tocar "Nombre", el navegador llenaría también la trampa
  // sin que la persona la vea, y su mensaje se descartaría en silencio. Ese es
  // justo el fallo que la trampa debía evitar.
  const trampa = formData.get("referencia");
  if (typeof trampa === "string" && trampa.trim() !== "") {
    return descartar(form, "el campo trampa llegó relleno");
  }

  // Filtro de tiempo. El campo ya trae una duración en milisegundos medida
  // entera por el navegador (ver contact-form.tsx). Aquí NO se resta nada
  // contra el reloj del servidor: hacerlo mezclaría dos relojes y el filtro
  // dejaría de funcionar para cualquiera cuyo reloj vaya desfasado, que es
  // medio mundo. Este código solo compara el número con el umbral.
  //
  // Se deja pasar todo lo que no sea una duración creíble —campo ausente
  // (JavaScript desactivado), texto, negativo— porque el precio de equivocarse
  // es asimétrico: que entre un mensaje de más es un correo molesto, perder el
  // de una persona real es perder un cliente que cree que ya escribió.
  //
  // Limitación que sigue en pie: un bot que ejecute JavaScript puede mentir en
  // este campo o simplemente esperar los tres segundos. Corta a los que envían
  // al instante, no a todos; para eso está también el campo trampa.
  const enviadoEn = formData.get("duracion");
  const duracion =
    typeof enviadoEn === "string" && enviadoEn !== "" ? Number(enviadoEn) : null;
  if (
    duracion !== null &&
    Number.isFinite(duracion) &&
    duracion >= 0 &&
    duracion < ESPERA_MINIMA_MS
  ) {
    return descartar(form, `se envió en ${duracion} ms`);
  }

  const parsed = schemaFor(form.validation).safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    const errors: ContactState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (
        field === "name" ||
        field === "email" ||
        field === "subject" ||
        field === "message"
      ) {
        errors[field] ??= issue.message;
      }
    }
    return {
      status: "error",
      message: form.validation.review,
      errors,
    };
  }

  const { name, email, subject, message } = parsed.data;
  // Se usa || en lugar de ?? a propósito: una variable definida pero vacía
  // (habitual al importar el proyecto en Vercel) debe caer al valor por defecto.
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_EMAIL_TO?.trim() || siteConfig.email;
  const from =
    process.env.CONTACT_EMAIL_FROM?.trim() || "Portafolio <onboarding@resend.dev>";

  if (!apiKey) {
    return {
      status: "error",
      message: withEmail(form.status.notConfigured),
    };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `[Portafolio] ${subject}`,
        text: [
          `Nombre: ${name}`,
          `Correo: ${email}`,
          `Asunto: ${subject}`,
          "",
          message,
        ].join("\n"),
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      // Se registra el remitente usado: cuando Resend rechaza un envío, nueve
      // de cada diez veces es porque "from" no pertenece a un dominio
      // verificado, y sin este dato hay que adivinarlo.
      console.error(
        `Resend rechazó el envío (${response.status}). from="${from}" to="${to}" detalle=${detail}`,
      );
      return {
        status: "error",
        message: withEmail(form.status.failed),
      };
    }

    return {
      status: "success",
      message: form.status.success,
    };
  } catch (error) {
    console.error("Contact form error:", error);
    return {
      status: "error",
      message: withEmail(form.status.network),
    };
  }
}
