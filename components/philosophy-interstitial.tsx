interface PhilosophyInterstitialProps {
  children: React.ReactNode;
}

export function PhilosophyInterstitial({ children }: PhilosophyInterstitialProps) {
  return (
    <section className="px-6 py-8 text-center md:px-12 md:py-10">
      <p className="mx-auto max-w-[720px] font-display text-[clamp(1.35rem,3vw,2.1rem)] italic leading-[1.4] text-gallery">
        {children}
      </p>
    </section>
  );
}
