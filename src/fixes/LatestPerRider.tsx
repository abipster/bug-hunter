import { useState } from 'react';
import type { ExerciseFix } from '../interfaces/ExerciseFix';

export const getId: ExerciseFix['getId'] = () => 17;
export const getDescription: ExerciseFix['getDescription'] = () => 'Fix the bug in this component.'

interface Rec { riderId: string; at: string }

function latestPerRider(records: Rec[]) {
  const best: Record<string, Rec> = {};
  records.sort((a, b) => (a.at > b.at) as unknown as number);
  for (const r of records) {
    if (!best[r.riderId] || r.at > best[r.riderId].at) best[r.riderId] = r;
  }
  return Object.values(best);
}

const INITIAL: Rec[] = [
  { riderId: 'r1', at: '2024-05-01T10:00:00+02:00' },
  { riderId: 'r3', at: '2024-04-30T23:00:00-03:00' },
  { riderId: 'r1', at: '2024-05-01T09:30:00+00:00' },
  { riderId: 'r2', at: '2024-05-01T12:00:00+02:00' },
];

export default function LatestPerRider() {
  const [records, setRecords] = useState(INITIAL);
  const latest = latestPerRider(records);

  return (
    <div>
      <button onClick={() => setRecords(rs => [...rs, { riderId: 'r2', at: '2024-05-01T08:00:00-05:00' }])}>
        Add r2 record (08:00-05:00)
      </button>
      <h4>Raw records (input order)</h4>
      <ul>{records.map((r, i) => <li key={i}>{r.riderId} at {r.at}</li>)}</ul>
      <h4>Latest per rider</h4>
      <ul>{latest.map(r => <li key={r.riderId}>{r.riderId}: {r.at}</li>)}</ul>
    </div>
  );
}
