"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  CaretDown,
  Check,
  CopySimple,
  Envelope,
  MapPin,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import { useLanguage } from "@/components/providers/language-provider";
import { Heading, Reveal } from "@/components/ui/reveal";
import { info, interests, type Interest } from "@/lib/content";

function DirectContact() {
  const {
    t: { contact },
    lang,
  } = useLanguage();
  const address = useRef<HTMLAnchorElement>(null);
  const [copy, setCopy] = useState<"idle" | "success" | "manual">("idle");
  useEffect(() => {
    if (copy === "idle") return;
    const timeout = setTimeout(() => setCopy("idle"), 3000);
    return () => clearTimeout(timeout);
  }, [copy]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(info.email);
      setCopy("success");
    } catch {
      if (address.current) window.getSelection()?.selectAllChildren(address.current);
      setCopy("manual");
    }
  }

  return (
    <div className="direct">
      <div className="contact-link">
        <a ref={address} href={"mailto:" + info.email}>
          <Envelope size={24} />
          {info.email}
        </a>
        <button
          className="copy-email"
          type="button"
          aria-label={contact.copy}
          title={contact.copy}
          onClick={copyEmail}
        >
          {copy === "success" ? <Check size={18} weight="bold" /> : <CopySimple size={19} />}
        </button>
        <span role="status" className="copy-feedback">
          {copy === "success"
            ? contact.copied
            : copy === "manual"
              ? lang === "id"
                ? "Salin teks yang dipilih"
                : "Copy the selected text"
              : ""}
        </span>
      </div>
      <div className="contact-link">
        <a href={info.whatsappHref} target="_blank" rel="noopener noreferrer">
          <WhatsappLogo size={25} />
          <span className="sr-only">WhatsApp </span>
          {info.whatsapp}
          <ArrowUpRight size={17} weight="bold" />
        </a>
      </div>
      <address>
        <MapPin size={23} />
        <span>
          <strong>{contact.office}</strong>
          {info.address}
        </span>
      </address>
    </div>
  );
}

const required = ["name", "email", "message"] as const;
type Field = (typeof required)[number];
type Submission = "idle" | "sending" | "waiting" | "sent" | "pending" | "failed";

export function Contact({
  interest,
  onSelect,
}: {
  interest: Interest;
  onSelect: (value: Interest) => void;
}) {
  const {
    t: { contact: c },
    lang,
  } = useLanguage();
  const [status, setStatus] = useState<Submission>("idle");
  const [draft, setDraft] = useState("");
  const sending = status === "sending" || status === "waiting";
  const [invalid, setInvalid] = useState<Field[]>([]);
  const [mistyped, setMistyped] = useState(false);
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) || "").trim();
    const email = form.elements.namedItem("email") as HTMLInputElement;
    const errors = required.filter(
      (key) => !value(key) || (key === "email" && email.validity.typeMismatch),
    );
    setInvalid(errors);
    setMistyped(email.validity.typeMismatch);
    if (errors.length) {
      (form.elements.namedItem(errors[0]) as HTMLElement).focus();
      return;
    }

    function offerAlternative(reason: "failed" | "pending") {
      const body = [
        c.name + ": " + value("name"),
        c.email + ": " + value("email"),
        ...(value("company") ? [c.company + ": " + value("company")] : []),
        c.interest + ": " + c.choices[interest],
        "",
        value("message").replace(/\r?\n/g, "\r\n"),
      ].join("\r\n");
      const subject = encodeURIComponent(value("_subject"));
      setDraft(`mailto:${info.email}?subject=${subject}&body=${encodeURIComponent(body)}`);
      setStatus(reason);
    }

    if (value("_honey")) {
      offerAlternative("failed");
      return;
    }
    for (const key of required) data.set(key, value(key));
    if (value("company")) data.set("company", value("company"));
    else data.delete("company");
    data.set("interest", c.choices[interest]);

    setDraft("");
    setStatus("sending");
    const controller = new AbortController();
    const reminder = window.setTimeout(() => setStatus("waiting"), 8_000);
    const timeout = window.setTimeout(() => controller.abort(), 120_000);
    try {
      const response = await fetch("https://formsubmit.co/ajax/" + info.email, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        referrerPolicy: "origin",
        redirect: "error",
        signal: controller.signal,
      });
      const result = await response.json();
      // FormSubmit can return a 200 with an activation prompt or a string "false".
      if (/activat|actived/i.test(result?.message)) {
        offerAlternative("pending");
      } else if (response.ok && (result?.success === true || result?.success === "true")) {
        form.reset();
        onSelect("general");
        setStatus("sent");
      } else {
        offerAlternative("failed");
      }
    } catch {
      offerAlternative("failed");
    } finally {
      window.clearTimeout(reminder);
      window.clearTimeout(timeout);
    }
  }

  function field(key: Field) {
    const error = invalid.includes(key);
    const attrs = {
      id: key,
      name: key,
      required: true,
      readOnly: sending,
      "aria-invalid": error,
      "aria-describedby": error ? key + "-error" : undefined,
      onInput: () => {
        if (error) setInvalid((prev) => prev.filter((item) => item !== key));
      },
    };
    return (
      <div className={"field field-" + key}>
        <label htmlFor={key}>{c[key]}</label>
        {key === "message" ? (
          <textarea {...attrs} placeholder={c.placeholder} rows={4} />
        ) : (
          <input {...attrs} autoComplete={key} type={key === "email" ? "email" : "text"} />
        )}
        {error && (
          <span className="form-error" id={key + "-error"} role="alert">
            {key === "email" && mistyped
              ? lang === "id"
                ? "Periksa format email."
                : "Check the email format."
              : c.invalid}
          </span>
        )}
      </div>
    );
  }

  return (
    <section id="kontak" className="band contact">
      <div className="wrap contact-layout">
        <div className="contact-copy">
          <Heading label={c.label} title={c.title} />
          <p className="body-copy">{c.body}</p>
          <DirectContact />
        </div>
        <Reveal className="brief" delay={100}>
          <form
            action={"https://formsubmit.co/" + info.email}
            method="post"
            ref={(form) => {
              // Keep native validation until the custom submit handler is ready.
              if (form) form.noValidate = true;
            }}
            onSubmit={handleSubmit}
            onChange={() => {
              setDraft("");
              setStatus("idle");
            }}
          >
            <input type="hidden" name="_subject" value={c.subject + " - " + c.choices[interest]} />
            <input type="hidden" name="_url" value={info.websiteHref + "/"} />
            <input type="hidden" name="_template" value="table" />
            <input type="text" name="_honey" hidden autoComplete="off" tabIndex={-1} />
            {field("name")}
            {field("email")}
            <div className="field">
              <label htmlFor="company">
                {c.company} <span>({c.optional})</span>
              </label>
              <input id="company" name="company" autoComplete="organization" readOnly={sending} />
            </div>
            <div className="field">
              <label htmlFor="interest">{c.interest}</label>
              <div className="select-shell">
                <select
                  name="interest"
                  id="interest"
                  value={interest}
                  disabled={sending}
                  onChange={(event) => onSelect(event.target.value as Interest)}
                >
                  {interests.map((value) => (
                    <option value={value} key={value}>
                      {c.choices[value]}
                    </option>
                  ))}
                </select>
                <CaretDown size={16} weight="bold" />
              </div>
            </div>
            {field("message")}
            <div className="send" data-status={status}>
              <button type="submit" className="pill mint" disabled={sending}>
                {sending ? c.sending : c.submit}
                {status === "sent" ? (
                  <Check size={18} weight="bold" />
                ) : (
                  <ArrowUpRight size={18} weight="bold" />
                )}
              </button>
              <p role="status">
                {c.feedback[status]}
                {draft && (
                  <>
                    {" "}<a href={draft}>{c.openDraft}</a> {c.or}
                  </>
                )}
                {(draft || status === "waiting") && (
                  <>
                    {" "}
                    <a href={info.whatsappHref} target="_blank" rel="noopener noreferrer">
                      WhatsApp
                    </a>
                    .
                  </>
                )}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
