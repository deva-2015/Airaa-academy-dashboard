import { Card } from '../shared/Card';

interface Props {
  title: string;
  subtitle: string;
  message: string;
}

export function PlaceholderPage({ title, subtitle, message }: Props) {
  return (
    <div className="p-7 overflow-y-auto flex-1 animate-fadeIn">
      <div className="mb-7">
        <h1 className="text-3xl font-bold text-text-heading mb-2.5">{title}</h1>
        <p className="text-text-dim text-sm">{subtitle}</p>
      </div>
      <Card>
        <p className="text-text-dim">{message}</p>
      </Card>
    </div>
  );
}
