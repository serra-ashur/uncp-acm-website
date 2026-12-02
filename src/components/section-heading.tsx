export function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return <div className="mb-10 max-w-2xl"><p className="eyebrow">{eyebrow}</p><h1 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">{title}</h1>{description && <p className="mt-4 leading-7 text-stone-600">{description}</p>}</div>;
}
