import { Quote, Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
}

export default function TestimonialCard({
  name,
  role,
  company,
  content,
  rating,
}: TestimonialCardProps) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      {/* Quote icon */}
      <Quote className="mb-4 h-8 w-8 text-primary-200" />

      {/* Content */}
      <p className="mb-6 text-sm leading-relaxed text-gray-600">{content}</p>

      {/* Star rating */}
      <div className="mb-4 flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${
              i < rating
                ? "fill-accent-500 text-accent-500"
                : "fill-gray-200 text-gray-200"
            }`}
          />
        ))}
      </div>

      {/* Author */}
      <div>
        <p className="text-sm font-semibold text-gray-900">{name}</p>
        <p className="text-xs text-gray-500">
          {role} &middot; {company}
        </p>
      </div>
    </div>
  );
}
