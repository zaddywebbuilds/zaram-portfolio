import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { BuildsIndex } from "@/components/BuildsIndex";
import { StackMatrix } from "@/components/StackMatrix";
import { Process } from "@/components/Process";
import { Cadence } from "@/components/Cadence";
import { ManifestGrid } from "@/components/ManifestGrid";
import { Contact } from "@/components/Contact";
import { projects } from "@/data/projects";
import { contact, site } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: "Zaram",
      alternateName: site.handle,
      url: site.url,
      sameAs: [site.github],
      jobTitle: "Software developer",
      description: site.description,
      knowsAbout: [
        "Next.js",
        "Astro",
        "TypeScript",
        "Python",
        "FastAPI",
        "PyQt6",
        "Chrome extensions",
        "Telegram bots",
        "Static site hosting",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#service`,
      name: site.name,
      url: site.url,
      founder: { "@id": `${site.url}/#person` },
      description: site.description,
      areaServed: [
        { "@type": "Country", name: "Nigeria" },
        { "@type": "Country", name: "United States" },
        { "@type": "Country", name: "Canada" },
        { "@type": "Country", name: "Portugal" },
        { "@type": "Country", name: "France" },
      ],
      serviceType: [
        "Website design and development",
        "Web application development",
        "Desktop software development",
        "Telegram bot development",
        "Browser extension development",
      ],
    },
  ],
};

export default function Home() {
  const cases = projects.filter((p) => p.caseStudy);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />

      <Section
        id="builds"
        num="01"
        title="Builds"
        lead="Client sites, desktop software, bots and the tools behind them."
        aside={
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer noopener"
            className="label flex h-11 items-center border border-line px-4 text-fg-dim transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            All 66 on GitHub
          </a>
        }
      >
        <BuildsIndex />

        {/* Case studies */}
        <div className="mt-16 border-t border-line pt-10">
          <h3 className="label text-fg-faint">Three, in depth</h3>
          <ul className="mt-6 grid gap-px border border-line bg-line md:grid-cols-3">
            {cases.map((p) => (
              <li key={p.slug} className="bg-bg">
                <Link
                  href={`/work/${p.slug}`}
                  className="group flex h-full flex-col justify-between gap-6 p-6 transition-colors duration-200 hover:bg-bg-raised md:p-7"
                >
                  <div>
                    <h4 className="font-display text-2xl font-extrabold leading-tight tracking-tight text-fg">
                      {p.name}
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-fg-dim">
                      {p.line}
                    </p>
                  </div>
                  <span className="label flex items-center gap-2 text-accent">
                    Read it
                    <span
                      aria-hidden
                      className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                    >
                      &#8594;
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section
        id="capability"
        num="02"
        title="Capability"
        lead="What I deliver, and what I build it with."
      >
        <StackMatrix />
      </Section>

      <Section
        id="process"
        num="03"
        title="How it works"
        lead="Four steps, honest timeframes, and you own the result."
      >
        <Process />
      </Section>

      <Section
        id="proof"
        num="04"
        title="Proof"
        lead="Public repositories, real dates, nothing dressed up."
      >
        <Cadence />

        <div className="mt-14 border-t border-line pt-10">
          <h3 className="label text-fg-faint">The whole manifest</h3>
          <div className="mt-6">
            <ManifestGrid />
          </div>
        </div>
      </Section>

      <Section
        id="contact"
        num="05"
        title="Start a project"
        lead={contact.title}
      >
        <p className="measure mb-10 text-base leading-relaxed text-fg-dim">
          {contact.body}
        </p>
        <Contact />
      </Section>
    </>
  );
}
