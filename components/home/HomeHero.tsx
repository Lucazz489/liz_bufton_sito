import Link from "next/link";
import { CTA } from "@/lib/site";

/**
 * Prima schermata: titolo grande a sinistra, foto di Liz a destra.
 * Testi definitivi di Liz (note finali, ottobre).
 */
export default function HomeHero() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 pt-14 pb-20 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pt-20 lg:pb-28">
      <div className="lg:col-span-7">
        {/* Nome dell'attivita' grande, poi il sottotitolo su una sola riga (da schermi larghi) */}
        <h1 className="font-serif font-normal tracking-[-0.02em]">
          <span className="block text-[clamp(3rem,6.2vw,5.4rem)] leading-[1]">Her Way Ahead</span>
          <em className="mt-3 block text-[clamp(1.75rem,3vw,2.6rem)] leading-[1.15] text-label lg:whitespace-nowrap">
            For Women Stepping into Leadership
          </em>
        </h1>
        <span aria-hidden="true" className="mt-8 block h-px w-20 bg-gold" />
        <p className="mt-8 font-serif text-[clamp(1.4rem,2vw,1.75rem)] leading-[1.3] italic">
          The role has changed. Now it&rsquo;s time to grow into it.
        </p>
        <div className="mt-5 max-w-[48ch] space-y-4 text-[1.1rem] leading-[1.65] text-muted lg:text-[1.15rem]">
          <p>
            You&rsquo;ve been promoted, or you&rsquo;re about to be. And somewhere between the excitement and the
            diary full of new responsibilities, a quieter question has crept in.
          </p>
          <p className="font-serif text-[1.45rem] leading-[1.3] text-fg italic">Am I ready for this?</p>
          <p>
            The self-doubt nobody sees. The meetings you replay. The feeling everyone else is more certain than you,
            even though you&rsquo;re the one who was promoted.
          </p>
          <p className="text-fg">This is where that changes.</p>
          <p className="text-fg">For women ready to back themselves, and organisations ready to back them.</p>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          <Link href="/programme/" className="cta">Explore the Programme</Link>
          <Link href={CTA.href} className="text-link">{CTA.label}</Link>
        </div>
      </div>

      <figure className="lg:col-span-4 lg:col-start-9">
        {/* TODO: sostituire con una foto professionale in alta risoluzione (almeno 1200px) */}
        <img
          src="/images/liz-hero.jpg"
          alt="Liz Bufton"
          width={400}
          height={400}
          className="aspect-[4/5] w-full max-w-sm object-cover object-[45%_center] lg:max-w-none"
        />
        <figcaption className="mt-4 text-[0.9rem] leading-[1.6] text-muted lining-nums">
          <span className="block font-serif text-[1.25rem] text-fg">Liz Bufton</span>
          <span className="whitespace-nowrap">Women&rsquo;s Leadership &amp; Development Coach</span>{" "}
          <span className="mx-0.5 text-gold">|</span>{" "}
          <span className="whitespace-nowrap">Neurolanguage Coach ICF Accredited</span>{" "}
          <span className="mx-0.5 text-gold">|</span>{" "}
          <span className="whitespace-nowrap">12+ years&rsquo; experience</span>
        </figcaption>
      </figure>
    </section>
  );
}
