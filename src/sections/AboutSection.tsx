import { profile } from "../data/profile";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Card } from "../components/ui/Card";

export function AboutSection() {
  const profileItems = [
    {
      label: "名前",
      labelEn: "NAME",
      value: `${profile.name}`,
    },
    {
      label: "所属",
      labelEn: "AFFILIATION",
      value: profile.affiliation,
    },
    {
      label: "誕生日",
      labelEn: "BIRTHDAY",
      value: profile.birthday,
    },
    {
      label: "出身地",
      labelEn: "HOMETOWN",
      value: profile.hometown,
    },
    {
      label: "一言",
      labelEn: "MESSAGE",
      value: profile.message,
    },
  ];

  return (
    <section id="about" className="py-section">
      <SectionHeading title="About Me" />

      <Card className="mx-auto max-w-3xl">
        <dl className="divide-y divide-border">
          {profileItems.map((item) => (
            <div
              key={item.labelEn}
              className="
                grid gap-2 py-6
                first:pt-0 last:pb-0
                md:grid-cols-[150px_1fr]
              "
            >
              <dt>
                <span className="
                  block text-caption
                  font-bold text-primary
                ">
                  {item.labelEn}
                </span>

                <span className="text-caption text-muted">
                  {item.label}
                </span>
              </dt>

              <dd className="text-body leading-relaxed">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </Card>
    </section>
  );
}