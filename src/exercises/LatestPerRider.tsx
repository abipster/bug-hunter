import { useState } from 'react';
import type { Exercise } from '../interfaces/Exercise';

export const getId: Exercise['getId'] = () => 17;
export const getDescription: Exercise['getDescription'] = () => 'The "latest per rider" list shows the wrong time for r1, ignores a newer record added for r2, and the raw records list reorders itself.';
export const getDifficulty: Exercise['getDifficulty'] = () => 3;
export const getTags: Exercise['getTags'] = () => ['allRide'];
export const getHints: Exercise['getHints'] = () => [
  'Is it fine to call `sort` on an array that comes from state while rendering?',
  'What does a sort comparator have to return, and what does `a.at > b.at` return?',
  'Are two ISO strings with different UTC offsets comparable as plain strings?',
  'Is the order of the output defined anywhere?',
];
export const getFix: Exercise['getFix'] = () => [
  `function latestPerRider(records: Rec[]) {
  const best = new Map<string, Rec>();
  for (const r of records) {                       // no sort: the input is not mutated
    const cur = best.get(r.riderId);
    if (!cur || new Date(r.at).getTime() > new Date(cur.at).getTime()) best.set(r.riderId, r);
  }
  return [...best.values()].sort((a, b) =>
    a.riderId.localeCompare(b.riderId, undefined, { numeric: true }));   // defined output order
}`,
  'Four bugs: the comparator returns a boolean instead of a number, `sort` mutates state during render, string comparison ignores UTC offsets (compare epoch milliseconds), and `Object.values` order is whatever insertion happened to be.',
];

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
