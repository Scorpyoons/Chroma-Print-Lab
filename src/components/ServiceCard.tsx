import Link from "next/link";
import {
  Printer,
  Droplets,
  PenTool,
  Rocket,
  Factory,
  Paintbrush,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Printer,
  Droplets,
  PenTool,
  Rocket,
  Factory,
  Paintbrush,
};

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  features: string[];
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function ServiceCard({
  title,
  description,
  icon,
  features,
}: ServiceCardProps) {
  const IconComponent = iconMap[icon] ?? Printer;
  const slug = slugify(title);

  return (
    <Link
      href={`/servicos#${slug}`}
      className="group block rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      {/* Icon */}
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary-100 text-primary-600 transition-colors group-hover:bg-primary-600 group-hover:text-white">
        <IconComponent className="h-7 w-7" />
      </div>

      {/* Title */}
      <h3 className="mb-2 text-lg font-semibold text-gray-900">{title}</h3>

      {/* Description */}
      <p className="mb-4 text-sm leading-relaxed text-gray-500">
        {description}
      </p>

      {/* Features */}
      {features.length > 0 && (
        <ul className="space-y-1.5">
          {features.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-2 text-sm text-gray-600"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />
              {feature}
            </li>
          ))}
        </ul>
      )}
    </Link>
  );
}
