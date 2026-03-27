interface SectionTitleProps {
  title: string;
  subtitle: string;
  centered?: boolean;
}

export default function SectionTitle({
  title,
  subtitle,
  centered = true,
}: SectionTitleProps) {
  return (
    <div className={centered ? "text-center" : ""}>
      <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
        {title}
      </h2>
      <div
        className={`mt-3 h-1 w-16 rounded-full bg-accent-500 ${
          centered ? "mx-auto" : ""
        }`}
      />
      <p
        className={`mt-4 text-lg text-gray-500 ${
          centered ? "mx-auto max-w-2xl" : ""
        }`}
      >
        {subtitle}
      </p>
    </div>
  );
}
