/** The owner's own ad and two open spots. Shown when a placement has no sponsor. */
export function HouseAds() {
  return (
    <aside aria-label="Advertising" className="my-6">
      <div className="flex flex-col gap-5 rounded border border-outline-variant/80 bg-surface-container-lowest p-4 shadow-sm sm:flex-row sm:items-center">
        <video
          className="w-full max-w-[220px] shrink-0 rounded-lg"
          controls
          playsInline
          preload="none"
          poster="/ads/operor-ad.jpg"
          width="576"
          height="720"
          aria-label="Operor advertisement video, 16 seconds"
        >
          <source src="/ads/operor-ad.mp4" type="video/mp4" />
        </video>
        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase tracking-wider text-on-surface-muted font-semibold">Advertisement</p>
          <a href="https://www.linkedin.com/company/operor-it" target="_blank" rel="sponsored noopener noreferrer" className="mt-1 block text-base font-semibold text-primary hover:underline">
            Operor: Sharper minds. Smaller bills.
          </a>
          <p className="mt-1 text-sm text-on-surface-variant leading-relaxed">
            Is your dev bill too big? Operor finds remote developers and testers for small software companies.
          </p>
          <a href="https://www.linkedin.com/company/operor-it" target="_blank" rel="sponsored noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-primary underline">
            Message Operor on LinkedIn →
          </a>
          <p className="mt-3 text-[11px] text-on-surface-variant leading-relaxed">Labour Switzerland and Operor have the same owner. This ad is not part of Labour Switzerland&apos;s permit, tax or wage information.</p>
        </div>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {[1, 2].map((spot) => (
          <a key={spot} href="/advertise" className="block rounded border border-dashed border-outline-variant bg-surface-container-lowest p-4 hover:border-primary">
            <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface-muted font-semibold block">Ad space {spot}</span>
            <span className="mt-1 block text-sm font-semibold text-primary">Your ad here</span>
            <span className="mt-3 text-[11px] text-on-surface-variant leading-relaxed block">$80 per spot. Contact us to book it →</span>
          </a>
        ))}
      </div>
    </aside>
  );
}
