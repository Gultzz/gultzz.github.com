interface BrandMonogramProps {
  name: string;
  ariaLabel: string;
}

export function BrandMonogram({ name, ariaLabel }: BrandMonogramProps) {
  return (
    <a className="brand-mark" href="#top" aria-label={ariaLabel}>
      <span className="brand-mark__meta">
        <span className="brand-mark__name">{name}</span>
      </span>
    </a>
  );
}
