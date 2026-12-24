import type { ReactNode } from "react";
import BulletList from "../../components/BulletList";
import FigureItem from "../../components/FigureItem";
import OutLink from "../../components/OutLink";
import PhotoFrame from "../../components/PhotoFrame";
import type { Engagement as EngagementData, Figure, Photo } from "../../content/types";
import type { EngagementProps } from "../types";

const ROW = "lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-baseline";

function HeadingRow({ engagement }: { engagement: EngagementData }) {
  return (
    <div className={ROW}>
      <div className="lg:col-span-10">
        <h3 data-jump-focus tabIndex={-1}>
          <span className="block text-display font-semibold text-text">{engagement.company}</span>
          <span className="mt-3 block text-body font-medium text-text lg:mt-4">{engagement.role}</span>
        </h3>
        {engagement.employmentType ? (
          <p className="mt-1 text-small text-text-2">{engagement.employmentType}</p>
        ) : null}
        {engagement.summary ? (
          <p className="mt-4 max-w-[62ch] text-body text-text-2">{engagement.summary}</p>
        ) : null}
        {engagement.backing && engagement.backing.length > 0 ? (
          <div data-backing className="mt-3 flex max-w-[62ch] flex-col gap-1">
            {engagement.backing.map((line) => (
              <p key={line.text} className="text-balance text-body text-text">
                {line.href ? <OutLink href={line.href} label={line.text} tone="plain" wrap /> : line.text}
              </p>
            ))}
          </div>
        ) : null}
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-small text-text-2">
          <span>{engagement.period}</span>
          {engagement.location ? <span>{engagement.location}</span> : null}
        </p>
      </div>
      {engagement.links.length > 0 ? (
        <div className="mt-2 flex flex-wrap gap-x-6 lg:col-span-2 lg:mt-0 lg:flex-col lg:items-end lg:gap-x-0">
          {engagement.links.map((link) => (
            <OutLink key={link.href} href={link.href} label={link.label} />
          ))}
        </div>
      ) : null}
    </div>
  );
}

function Blocks({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-6">{children}</div>;
}

function Row({ label, id, children }: { label: string; id?: string; children: ReactNode }) {
  return (
    <div
      id={id}
      className={`${ROW} ${id ? "scroll-mt-[calc(var(--header-h)+var(--space-lead))]" : ""}`}
    >
      <h4 data-jump-focus tabIndex={-1} className="text-small text-text-3 lg:col-span-3">
        {label}
      </h4>
      <div className="mt-3 lg:col-span-7 lg:mt-0">
        <Blocks>{children}</Blocks>
      </div>
    </div>
  );
}

function Figures({ figures }: { figures: readonly Figure[] }) {
  if (figures.length === 0) return null;
  return (
    <div
      className={`grid gap-x-6 gap-y-8 lg:grid-cols-1 lg:gap-y-6 ${figures.length > 1 ? "grid-cols-2" : ""}`}
    >
      {figures.map((f) => (
        <FigureItem key={f.value} figure={f} />
      ))}
    </div>
  );
}

function Photograph({ photo, reduce }: { photo: Photo; reduce: boolean }) {
  return (
    <PhotoFrame
      photo={photo}
      reduce={reduce}
      aspectRatio={photo.height > photo.width ? "4 / 3" : undefined}
      className="w-full max-w-[26rem]"
    />
  );
}

export default function Engagement({ engagement, reduce }: EngagementProps) {
  const photo = engagement.photo;
  return (
    <article id={engagement.id} className="scroll-mt-[var(--header-h)]">
      <HeadingRow engagement={engagement} />
      <div className="mt-12 flex flex-col gap-10 lg:mt-16 lg:gap-16">
        {engagement.layout === "full" ? (
          <>
            {engagement.fields.map((field) => (
              <Row key={field.id} id={field.anchor} label={field.label}>
                {field.lead ? (
                  <p className="max-w-[24ch] text-heading font-medium text-text">{field.lead}</p>
                ) : null}
                {field.photo ? <Photograph photo={field.photo} reduce={reduce} /> : null}
                {field.paragraphs.map((p) => (
                  <p key={p} className="max-w-[70ch] text-body text-text-2">
                    {p}
                  </p>
                ))}
                {field.ask ? (
                  <div className="max-w-[70ch]">
                    <p className="text-body font-medium text-text">{field.ask.label}</p>
                    <p className="text-body text-text-2">{field.ask.text}</p>
                  </div>
                ) : null}
                <Figures figures={field.figures} />
                {field.flow ? (
                  <p className="max-w-[70ch] text-body text-text-2">{field.flow.description}</p>
                ) : null}
                {field.areas
                  ? field.areas.map((area) => (
                      <div key={area.label} className="max-w-[70ch]">
                        <p className="text-body font-medium text-text">{area.label}</p>
                        <p className="text-body text-text-2">{area.text}</p>
                      </div>
                    ))
                  : null}
                {field.bullets.length > 0 ? (
                  <BulletList items={field.bullets} className="max-w-[70ch]" />
                ) : null}
                {field.stack ? <p className="text-small text-text-3">{field.stack}</p> : null}
              </Row>
            ))}
            {photo ? (
              <div className={ROW}>
                <div aria-hidden="true" className="hidden lg:col-span-3 lg:block" />
                <div className="lg:col-span-7">
                  <Photograph photo={photo} reduce={reduce} />
                </div>
              </div>
            ) : null}
          </>
        ) : (
          <>
            <Row label={engagement.ownedLabel}>
              <p className="max-w-[24ch] text-heading font-medium text-text">{engagement.ownedLead}</p>
              {engagement.owned.map((p) => (
                <p key={p} className="max-w-[70ch] text-body text-text-2">
                  {p}
                </p>
              ))}
              <p className="text-small text-text-3">{engagement.stack}</p>
            </Row>
            <Row label={engagement.broughtBackLabel}>
              {engagement.broughtBack.map((line) => (
                <p key={line} className="max-w-[24ch] text-heading font-medium text-text">
                  {line}
                </p>
              ))}
              <Figures figures={engagement.figures} />
              {photo ? (
                <div className="mt-2">
                  <Photograph photo={photo} reduce={reduce} />
                </div>
              ) : null}
            </Row>
          </>
        )}
      </div>
    </article>
  );
}
