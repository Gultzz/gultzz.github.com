interface SkipLinkProps {
  label: string;
  targetId?: string;
}

export function SkipLink({ label, targetId = "content" }: SkipLinkProps) {
  return (
    <a className="skip-link" href={`#${targetId}`}>
      {label}
    </a>
  );
}
