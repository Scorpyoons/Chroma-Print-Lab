"use client";

import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  Loader2,
} from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import { siteConfig } from "@/config/site";

const subjectOptions = [
  "Orcamento",
  "Duvida",
  "Suporte",
  "Parceria",
  "Outro",
];

const socialIconLinks = [
  { label: "Instagram", href: siteConfig.social.instagram },
  { label: "Facebook", href: siteConfig.social.facebook },
  { label: "LinkedIn", href: siteConfig.social.linkedin },
];

export default function ContatoClient() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero Banner */}
      <section className="bg-primary-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contato</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Fale conosco e descubra como podemos ajudar seu projeto.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left: Form */}
            <div>
              <SectionTitle
                title="Envie uma Mensagem"
                subtitle="Preencha o formulario abaixo"
              />

              {submitted ? (
                <div
                  className="mt-8 bg-green-50 border border-green-200 rounded-2xl p-8 text-center"
                  role="status"
                  aria-live="polite"
                >
                  <CheckCircle
                    className="w-12 h-12 text-green-500 mx-auto mb-4"
                    aria-hidden="true"
                  />
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    Mensagem enviada!
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Obrigado pelo contato. Responderemos o mais breve possivel.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="mt-8 space-y-4"
                  noValidate
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Nome *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        E-mail *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Telefone
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Assunto *
                    </label>
                    <select
                      id="contact-subject"
                      name="subject"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="">Selecione...</option>
                      {subjectOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Mensagem *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Conte-nos mais sobre seu projeto..."
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2
                          className="w-4 h-4 animate-spin"
                          aria-hidden="true"
                        />
                        Enviando...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" aria-hidden="true" />
                        Enviar Mensagem
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Right: Contact Info */}
            <div className="space-y-6">
              <SectionTitle
                title="Informacoes de Contato"
                subtitle="Outras formas de falar conosco"
              />

              <div className="mt-8 space-y-4">
                <a
                  href={`tel:${siteConfig.contact.phoneTel}`}
                  className="flex items-start gap-4 bg-gray-50 hover:bg-gray-100 rounded-xl p-5 transition-colors"
                >
                  <div className="w-10 h-10 bg-primary-100 text-primary-700 rounded-lg flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">
                      Telefone
                    </h4>
                    <p className="text-gray-600 text-sm">
                      {siteConfig.contact.phoneDisplay}
                    </p>
                  </div>
                </a>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-start gap-4 bg-gray-50 hover:bg-gray-100 rounded-xl p-5 transition-colors"
                >
                  <div className="w-10 h-10 bg-primary-100 text-primary-700 rounded-lg flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">
                      E-mail
                    </h4>
                    <p className="text-gray-600 text-sm">
                      {siteConfig.contact.email}
                    </p>
                  </div>
                </a>
                <div className="flex items-start gap-4 bg-gray-50 rounded-xl p-5">
                  <div className="w-10 h-10 bg-primary-100 text-primary-700 rounded-lg flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">
                      Endereco
                    </h4>
                    <p className="text-gray-600 text-sm">
                      {siteConfig.address.street} -{" "}
                      {siteConfig.address.neighborhood}
                      <br />
                      {siteConfig.address.city} - {siteConfig.address.state},{" "}
                      {siteConfig.address.zipCode}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 bg-gray-50 rounded-xl p-5">
                  <div className="w-10 h-10 bg-primary-100 text-primary-700 rounded-lg flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">
                      Horario de Funcionamento
                    </h4>
                    <p className="text-gray-600 text-sm">
                      {siteConfig.hours.weekdays}
                      <br />
                      {siteConfig.hours.saturday}
                    </p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div
                className="bg-gray-200 rounded-xl h-48 flex items-center justify-center mt-6"
                role="img"
                aria-label="Mapa da localizacao"
              >
                <div className="text-center text-gray-500">
                  <MapPin className="w-8 h-8 mx-auto mb-2" aria-hidden="true" />
                  <p className="text-sm">Google Maps</p>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-6">
                <h4 className="font-semibold text-gray-900 text-sm mb-3">
                  Redes Sociais
                </h4>
                <div className="flex gap-3">
                  {socialIconLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="w-10 h-10 bg-primary-100 text-primary-700 rounded-lg flex items-center justify-center hover:bg-primary-200 transition-colors text-xs font-bold"
                    >
                      {social.label.slice(0, 2)}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
