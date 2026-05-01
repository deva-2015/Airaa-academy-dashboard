import { Card, CardHeader } from '../shared/Card';

export function ServerPage() {
  return (
    <div className="p-7 overflow-y-auto flex-1 animate-fadeIn">
      <div className="mb-7">
        <h1 className="text-3xl font-bold text-text-heading mb-2.5">School Server</h1>
        <p className="text-text-dim text-sm">Database and server information</p>
      </div>
      <Card>
        <CardHeader title="Server Status" />
        <div className="text-text-dim text-sm leading-7">
          <div className="text-success">✓ Server: Running</div>
          <div className="text-success">✓ Database: Connected</div>
          <div className="text-success">✓ Students: 400</div>
          <div className="text-success">✓ Faculty: 22</div>
          <br />
          <div>Admin Email: admin@airaacademy.in</div>
          <div>Phone: +91 80 4123 5678</div>
        </div>
      </Card>
    </div>
  );
}
