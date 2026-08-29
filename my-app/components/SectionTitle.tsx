export function SectionTitle({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div>
      <p className="font-display text-xs uppercase tracking-[0.32em] text-brand">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-none tracking-tight text-cream sm:text-6xl">
        {title}
      </h2>
    </div>
  );
}
