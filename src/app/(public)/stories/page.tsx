import type { Metadata } from "next";
import Image from "next/image";
import { stories } from "@/content/stories";
import { ArrowLink } from "@/components/ui";
import { PageHeader } from "@/components/sections/shared";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Reveal } from "@/components/layout/Reveal";

export const metadata: Metadata = {
  title: "Success stories",
  description:
    "Mohamed Weli Jama's success stories: 2nd place in Taiwan ICDF's Code the Future, Top 25 in the NYLP AI Hackathon, ImtixaanHub's growth, Burao Volunteers and more.",
  alternates: { canonical: "/stories" },
};

export default function StoriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Success stories"
        title="What I have built, won and started."
        lead="Each of these began with a problem I saw around me in Somaliland — no past papers to study from, children out of school, records kept on paper."
      />

      <section className="section-tight">
        <div className="shell story-list">
          {stories.map((story, i) => (
            <Reveal key={story.slug}>
              <article
                id={story.slug}
                className={`story-row${i % 2 === 1 ? " story-row-flip" : ""}`}
              >
                {story.image && (
                  <div className="story-row-media">
                    <Image
                      src={story.image.src}
                      alt={story.image.alt}
                      fill
                      sizes="(max-width: 900px) 100vw, 560px"
                      className="story-img"
                    />
                  </div>
                )}
                <div className="story-row-body">
                  <p className="story-eyebrow">{story.eyebrow}</p>
                  <h2 className="story-row-title">{story.title}</h2>
                  <p className="story-row-metric">
                    <span className="story-metric">{story.metric}</span>
                    <span className="story-metric-label">{story.metricLabel}</span>
                  </p>
                  {story.body.map((para) => (
                    <p className="prose-body" key={para.slice(0, 32)}>
                      {para}
                    </p>
                  ))}
                  {story.links?.length ? (
                    <div className="story-links">
                      {story.links.map((link) => (
                        <ArrowLink key={link.href} href={link.href} external>
                          {link.label}
                        </ArrowLink>
                      ))}
                    </div>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
