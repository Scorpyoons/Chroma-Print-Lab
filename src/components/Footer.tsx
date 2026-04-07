import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";

const quickLinks = [
  { href: "/", label: "Inicio" },
  { href: "/servicos", label: "Servicos" },
  { href: "/sobre", label: "Sobre" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/loja", label: "Loja" },
  { href: "/orcamento", label: "Orcamento" },
  { href: "/blog", label: "Blog" },
  { href: "/contato", label: "Contato" },
];

const services = [
  { href: "/servicos#impressao-3d-fdm", label: "Impressao 3D FDM" },
  { href: "/servicos#impressao-3d-resina", label: "Impressao 3D Resina" },
  { href: "/servicos#modelagem-3d", label: "Modelagem 3D" },
  { href: "/servicos#prototipagem-rapida", label: "Prototipagem Rapida" },
  { href: "/servicos#producao-em-serie", label: "Producao em Serie" },
  { href: "/servicos#pintura-acabamento", label: "Pintura e Acabamento" },
];

const socialLinks = [
  { href: siteConfig.social.instagram, abbr: "Ig", label: "Instagram" },
  { href: siteConfig.social.facebook, abbr: "Fb", label: "Facebook" },
  { href: siteConfig.social.linkedin, abbr: "In", label: "LinkedIn" },
  { href: siteConfig.social.youtube, abbr: "Yt", label: "YouTube" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Sobre */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">{siteConfig.name}</h3>
            <p className="mb-6 text-sm leading-relaxed text-gray-400">
              Transformamos suas ideias em realidade com impressao 3D de alta
              qualidade. Prototipagem, producao em serie e solucoes
              personalizadas para seu projeto.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-800 text-gray-400 transition-colors hover:bg-primary-600 hover:text-white"
                  aria-label={social.label}
                >
                  <span className="text-xs font-bold">{social.abbr}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Links Rapidos */}
          <nav aria-label="Links rapidos">
            <h3 className="mb-4 text-lg font-semibold">Links Rapidos</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors hover:text-accent-500"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Servicos */}
          <nav aria-label="Servicos">
            <h3 className="mb-4 text-lg font-semibold">Servicos</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-sm text-gray-400 transition-colors hover:text-accent-500"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contato */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary-500" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-sm text-gray-400 transition-colors hover:text-accent-500"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary-500" aria-hidden="true" />
                <a
                  href={`tel:${siteConfig.contact.phoneTel}`}
                  className="text-sm text-gray-400 transition-colors hover:text-accent-500"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-500" aria-hidden="true" />
                <span className="text-sm text-gray-400">
                  {siteConfig.address.city}, {siteConfig.address.state}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="border-t border-gray-800">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs text-gray-500">
            &copy; {currentYear} {siteConfig.name}. Todos os direitos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
