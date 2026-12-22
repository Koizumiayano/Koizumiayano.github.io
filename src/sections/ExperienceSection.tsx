import { experiences } from "../data/experiences";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Card } from "../components/ui/Card";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-section">
      <SectionHeading title="経歴" />

      <ol className="ml-2 space-y-8 border-l-2 border-secondary pl-6">
        {experiences.map((experience) => (
          <li
            key={experience.id}
            className="relative"
          >
            <span
              aria-hidden="true"
              className="
                absolute -left-[33px] top-6
                h-4 w-4 rounded-full
                border-4 border-background
                bg-primary
              "
            />

            <Card>
              <p className="text-caption font-medium text-primary">
                {experience.period}
              </p>

              <h3 className="mt-2 text-card font-bold">
                {experience.title}
              </h3>

              {experience.organization && (
                <p className="mt-1 text-caption text-muted">
                  {experience.organization}
                </p>
              )}

              <p className="mt-3 text-body">
                {experience.description}
              </p>
            </Card>
          </li>
        ))}
      </ol>
    </section>
  );
}