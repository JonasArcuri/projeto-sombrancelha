type RatingProps = {
  value: number;
  count: number;
};

export function Rating({ value, count }: RatingProps) {
  return (
    <div
      className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-brand-900 shadow-sm shadow-black/5 ring-1 ring-black/5"
      aria-label={`Avaliação média de ${value.toFixed(1)} estrelas, baseada em ${count} avaliações no Google`}
    >
      <span className="flex items-center gap-1">
        <span className="text-sm text-accent-500">★</span>
        <span>{value.toFixed(1)}</span>
      </span>
      <span className="h-1 w-1 rounded-full bg-brand-900/20" aria-hidden="true" />
      <span className="text-neutral-500">{`+${count} avaliações no Google`}</span>
    </div>
  );
}


