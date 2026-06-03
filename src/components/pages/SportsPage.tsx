import { Card, CardHeader } from '../shared/Card';

const TEAMS = [
  { sport: '🏏 Cricket',    coach: 'Mr. Suresh Sharma',  players: 15, record: '8W – 2L',      recordColor: '#51cf66' },
  { sport: '⚽ Football',   coach: 'Mr. Suresh Sharma',  players: 16, record: '6W – 3L – 1D', recordColor: '#51cf66' },
  { sport: '🏀 Basketball', coach: 'Ms. Sneha Iyer',     players: 10, record: '4W – 4L',      recordColor: '#ffd43b' },
  { sport: '🏸 Badminton',  coach: 'Ms. Kavya Nair',     players:  8, record: '10W – 1L',     recordColor: '#51cf66' },
  { sport: '🏊 Swimming',   coach: 'Mr. Rohan Desai',    players:  6, record: '5W – 0L',      recordColor: '#51cf66' },
  { sport: '🏃 Athletics',  coach: 'Mr. Suresh Sharma',  players: 12, record: '3W – 3L',      recordColor: '#ffd43b' },
  { sport: '🏐 Volleyball', coach: 'Ms. Anjali Reddy',   players: 12, record: '2W – 5L',      recordColor: '#ff6b6b' },
  { sport: '🎾 Tennis',     coach: 'Ms. Priya Singh',    players:  4, record: '7W – 2L',      recordColor: '#51cf66' },
];

const EVENTS = [
  { name: 'Inter-School Cricket Tournament', date: 'May 10, 2026', venue: 'Airaa Academy Ground',       status: '● Registrations Open', borderColor: '#6c63ff', statusColor: '#51cf66' },
  { name: 'District Badminton Championship', date: 'May 18, 2026', venue: 'Koramangala Indoor Stadium', status: '● Team Selected',       borderColor: '#ffd43b', statusColor: '#ffd43b' },
  { name: 'Annual Sports Day',               date: 'June 5, 2026', venue: 'Airaa Academy Ground',       status: '● All Students',        borderColor: '#ff6b6b', statusColor: '#ff6b6b' },
];

const ATHLETES = [
  { name: 'Arjun Singh',   cls: '10A', sport: 'Cricket',   achievement: 'Best Batsman – District Level',  medal: '🥇' },
  { name: 'Ananya Sharma', cls: '9B',  sport: 'Badminton', achievement: 'State Runner-Up',                medal: '🥈' },
  { name: 'Dhruv Patel',   cls: '10B', sport: 'Swimming',  achievement: '100m Freestyle – 1st Place',     medal: '🥇' },
  { name: 'Priya Reddy',   cls: '8A',  sport: 'Athletics', achievement: '400m Sprint – District Bronze',  medal: '🥉' },
  { name: 'Rohit Kumar',   cls: '9A',  sport: 'Football',  achievement: 'Best Goalkeeper – Zonal Cup',   medal: '🥇' },
  { name: 'Kavya Iyer',    cls: '7B',  sport: 'Tennis',    achievement: 'U-14 Singles Champion',         medal: '🥇' },
];

export function SportsPage() {
  return (
    <div className="p-7 overflow-y-auto flex-1 animate-fadeIn">
      <div className="mb-7">
        <h1 className="text-3xl font-bold text-text-heading mb-2.5">Sports</h1>
        <p className="text-text-dim text-sm">Teams, events, and student achievements</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-5 mb-7">
        {[['8','Sports Teams'],['3','Upcoming Events'],['24','Medals Won'],['68','Active Athletes']].map(([v,l]) => (
          <div key={l} className="bg-surface border border-border-subtle rounded-xl p-5 text-center">
            <div className="text-2xl font-bold text-brand mb-1">{v}</div>
            <div className="text-text-dim text-[13px]">{l}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-5 mb-5">
        {/* Teams */}
        <Card>
          <CardHeader title="School Teams" />
          <table className="w-full border-collapse text-[13px]">
            <thead>
              <tr>{['Sport','Coach','Players','Record'].map(h => <th key={h} className="text-text-dim py-2 text-left font-semibold border-b border-border-subtle">{h}</th>)}</tr>
            </thead>
            <tbody>
              {TEAMS.map(t => (
                <tr key={t.sport} className="hover:bg-surface-hover">
                  <td className="py-2 border-b border-border-subtle text-text-body">{t.sport}</td>
                  <td className="py-2 border-b border-border-subtle text-text-body">{t.coach}</td>
                  <td className="py-2 border-b border-border-subtle text-text-body">{t.players}</td>
                  <td className="py-2 border-b border-border-subtle font-semibold" style={{ color: t.recordColor }}>{t.record}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        {/* Events */}
        <Card>
          <CardHeader title="Upcoming Events" />
          <div className="flex flex-col gap-3">
            {EVENTS.map(ev => (
              <div key={ev.name} className="bg-surface-deep rounded-lg p-3.5" style={{ borderLeft: `3px solid ${ev.borderColor}` }}>
                <div className="text-[13px] font-semibold text-text-heading">{ev.name}</div>
                <div className="text-xs text-text-dim mt-1">📅 {ev.date} &nbsp;•&nbsp; 📍 {ev.venue}</div>
                <div className="text-xs mt-1 font-medium" style={{ color: ev.statusColor }}>{ev.status}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Top athletes */}
      <Card>
        <CardHeader title="Top Athletes" />
        <table className="w-full border-collapse text-[13px]">
          <thead>
            <tr>{['Student','Class','Sport','Achievement','Medal'].map(h => <th key={h} className="bg-surface-deep text-text-dim px-3 py-3 text-left font-semibold border-b border-border-subtle">{h}</th>)}</tr>
          </thead>
          <tbody>
            {ATHLETES.map(a => (
              <tr key={a.name} className="hover:bg-surface">
                <td className="px-3 py-3 border-b border-border-subtle text-text-body">{a.name}</td>
                <td className="px-3 py-3 border-b border-border-subtle text-text-body">{a.cls}</td>
                <td className="px-3 py-3 border-b border-border-subtle text-text-body">{a.sport}</td>
                <td className="px-3 py-3 border-b border-border-subtle text-text-body">{a.achievement}</td>
                <td className="px-3 py-3 border-b border-border-subtle text-lg">{a.medal}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
