"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { TurnstileWidget } from "@/components/security/TurnstileWidget";
import { getAllPractices } from "@/lib/content/practices";
import { getSiteConfig } from "@/lib/content/site";

const practiceAreas = getAllPractices();
const siteConfig = getSiteConfig();

export function ContactForm() {
  const turnstileEnabled = Boolean(
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim(),
  );

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [resetSignal, setResetSignal] = useState(0);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(practiceAreas[0]?.title ?? "");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);

    if (turnstileEnabled && !turnstileToken) {
      setErrorMessage(
        "Complete a verificação de segurança (Cloudflare Turnstile) antes de enviar.",
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          topic,
          message,
          turnstileToken,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setErrorMessage(
          data.error ?? "Não foi possível validar sua solicitação. Tente novamente.",
        );
        setResetSignal((prev) => prev + 1);
        return;
      }

      setSubmitted(true);
    } catch {
      setErrorMessage(
        "Erro de conexão ao validar sua solicitação. Tente novamente.",
      );
      setResetSignal((prev) => prev + 1);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    const mailtoBody = encodeURIComponent(
      `Nome: ${name}\nE-mail: ${email}\nTelefone: ${phone}\nAssunto: ${topic}\n\nMensagem:\n${message}`,
    );
    const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      `Contato via Site — ${topic}`,
    )}&body=${mailtoBody}`;

    return (
      <div className="-[12px] bg-fba-surface-tint p-8 sm:p-10">
        <CheckCircle2 className="h-8 w-8 text-fba-bordo" aria-hidden="true" />
        <h3 className="font-display mt-4 text-2xl font-bold text-fba-text">
          Solicitação preparada com sucesso
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-fba-text-muted">
          Obrigado, <strong className="text-fba-text">{name}</strong>. Para
          concluir o envio imediato ao nosso atendimento reservado, escolha o
          canal de sua preferência abaixo:
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 bg-fba-bordo px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-fba-bordo-hover"
          >
            Enviar por E-mail
          </a>
          <a
            href={`${siteConfig.whatsappUrl}?text=${encodeURIComponent(
              `Olá, sou ${name}. Gostaria de agendar uma conversa sobre ${topic}.`,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-fba-bordo bg-white px-6 py-3 text-sm font-bold text-fba-bordo transition-colors hover:bg-fba-bg"
          >
            Continuar no WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setResetSignal((prev) => prev + 1);
            }}
            className="-[12px] px-4 py-3 text-sm font-medium text-fba-text-muted hover:text-fba-text"
          >
            Editar mensagem
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="-[12px] bg-white p-7 sm:p-10">
      <p className="eyebrow text-fba-bronze">Atendimento Reservado</p>
      <h2 className="font-display mt-2 text-2xl font-bold text-fba-text">
        Envie sua solicitação
      </h2>
      <p className="mt-2 text-sm text-fba-text-muted">
        Descreva brevemente o contexto societário ou patrimonial. Nossa equipe
        retornará para agendar uma conversa reservada.
      </p>

      {errorMessage ? (
        <div
          role="alert"
          className="mt-5 border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900"
        >
          {errorMessage}
        </div>
      ) : null}

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="name"
            className="block text-xs font-bold uppercase tracking-wider text-fba-text"
          >
            Nome completo *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Seu nome"
            className="mt-2 w-full bg-fba-bg/50 px-4 py-3 text-sm text-fba-text outline-none transition-colors focus:border-fba-bordo focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-bold uppercase tracking-wider text-fba-text"
          >
            E-mail corporativo *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nome@empresa.com.br"
            className="mt-2 w-full bg-fba-bg/50 px-4 py-3 text-sm text-fba-text outline-none transition-colors focus:border-fba-bordo focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-bold uppercase tracking-wider text-fba-text"
          >
            Telefone / WhatsApp *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(11) 99999-9999"
            className="mt-2 w-full bg-fba-bg/50 px-4 py-3 text-sm text-fba-text outline-none transition-colors focus:border-fba-bordo focus:bg-white"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="topic"
            className="block text-xs font-bold uppercase tracking-wider text-fba-text"
          >
            Área de interesse
          </label>
          <select
            id="topic"
            name="topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="mt-2 w-full bg-fba-bg/50 px-4 py-3 text-sm text-fba-text outline-none transition-colors focus:border-fba-bordo focus:bg-white"
          >
            {practiceAreas.map((area) => (
              <option key={area.slug} value={area.title}>
                {area.title}
              </option>
            ))}
            <option value="Consulta Institucional / Outro Assunto">
              Consulta Institucional / Outro Assunto
            </option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="message"
            className="block text-xs font-bold uppercase tracking-wider text-fba-text"
          >
            Breve contexto *
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Conte resumidamente sua demanda societária, familiar ou patrimonial..."
            className="mt-2 w-full bg-fba-bg/50 px-4 py-3 text-sm text-fba-text outline-none transition-colors focus:border-fba-bordo focus:bg-white"
          />
        </div>
      </div>

      <div className="mt-5">
        <TurnstileWidget
          action="contact"
          onTokenChange={setTurnstileToken}
          resetSignal={resetSignal}
        />
      </div>

      <p className="mt-4 text-xs leading-relaxed text-fba-text-muted">
        {siteConfig.confidentialityNotice}
      </p>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-fba-bordo px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-fba-bordo-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {submitting ? "Validando..." : "Solicitar Atendimento Reservado"}
      </button>
    </form>
  );
}
