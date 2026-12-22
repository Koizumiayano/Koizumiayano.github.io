import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Tag } from "../components/ui/Tag";
import { SectionHeading } from "../components/ui/SectionHeading";
import { PageHeading } from "../components/ui/PageHeading";
import { BackLink } from "../components/ui/BackLink";

export function HomePage() {
  return (
    <div className="space-y-8 py-8">
      <PageHeading title="共通UIの動作確認" />

      <SectionHeading title="ボタン" />

      <div className="flex flex-wrap gap-4">
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button disabled>Disabled</Button>
      </div>

      <SectionHeading title="カード" />

      <Card>
        <h3 className="text-card">サンプルカード</h3>
        <p>共通コンポーネントの確認</p>

        <div className="mt-4 flex gap-2">
          <Tag>React</Tag>
          <Tag>TypeScript</Tag>
        </div>
      </Card>

      <BackLink to="/" label="トップへ戻る" />
    </div>
  );
}