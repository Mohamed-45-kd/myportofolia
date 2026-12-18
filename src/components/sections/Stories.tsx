import Image from "next/image";
import Link from "next/link";
import { stories, impactNumbers } from "@/content/stories";
import { ArrowLink } from "@/components/ui";
import { Reveal } from "@/components/layout/Reveal";

/** Headline results, shown right under the hero. */
export function ImpactNumbers() {
  return (
    <section className="shell numbers-band" aria-label="Highlights">
      {impactNumbers.map((n) => (
        <div key={n.label}>
          <div className="stat-value">{n.value}</div>
          <div className="stat-label">{n.label}</div>
        </div>
      ))}
    </section>
  );
}

/** Home-page grid of the first six success stories. */
export function StoriesTeaser() {
  const shown = stories.slice(0, 6);

  return (
    <section className="panel panel-dark stories-panel" id="stories">
      <div className="shell">
        <h2 className="panel-heading">Success stories</h2>
        <p className="panel-lead">
          Competitions won, platforms people use every day, and the community work
          behind them.
        </p>

        <div className="story-grid">
          {shown.map((story, i) => (
            <Reveal key={story.slug} delay={(i % 3) * 80}>
              <Link
                href={`/stories#${story.slug}`}
                className={`story-card${story.featured ? " story-card-featured" : ""}`}
              >
                {story.image && (
                  <span className="story-media">
                    <Image
                      src={story.image.src}
                      alt={story.image.alt}
                      fill
                      sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 380px"
                      className="story-img"
                    />
                  </span>
                )}
                <span className="story-body">
                  <span className="story-eyebrow">{story.eyebrow}</span>
                  <span className="story-metric">{story.metric}</span>
                  <span className="story-metric-label">{story.metricLabel}</span>
                  <span className="story-title">{story.title}</span>
                  <span className="story-summary">{story.summary}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "center", marginTop: "var(--space-11)" }}>
          <ArrowLink href="/stories">All success stories</ArrowLink>
        </div>
      </div>
    </section>
  );
}
