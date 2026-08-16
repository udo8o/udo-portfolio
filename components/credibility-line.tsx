interface CredibilityLineProps {
  text: string;
}

/**
 * Styled exactly like a project's wall label, because it's the same
 * kind of information: a caption, not an advertisement.
 */
export function CredibilityLine({ text }: CredibilityLineProps) {
  return (
    <div className="px-6 pb-8 text-center font-mono text-xs uppercase tracking-[0.14em] text-wall-label md:px-12 md:pb-10">
      {text}
    </div>
  );
}
