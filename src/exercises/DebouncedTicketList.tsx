import { useEffect, useState } from 'react';
import type { Exercise } from '../interfaces/Exercise';

export const getId: Exercise['getId'] = () => 16;
export const getDescription: Exercise['getDescription'] = () => 'Filtering tickets by title works, but changing the status dropdown does nothing until you type again, "Clear" leaves the status behind, and ticking a checkbox then filtering moves the tick to another ticket.';
export const getDifficulty: Exercise['getDifficulty'] = () => 2;
export const getTags: Exercise['getTags'] = () => ['allRide'];
export const getHints: Exercise['getHints'] = () => [
  'Which values does the debounced callback read, and which are listed in the effect dependencies?',
  'What happens to the pending timer when the effect runs again or the component unmounts?',
  'What does React use to decide which row is which after the list changes?',
];
export const getFix: Exercise['getFix'] = () => [
  `// extract a reusable hook and derive the list instead of storing it
function useDebounce<T>(value: T, ms: number) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), ms);
    return () => clearTimeout(t);   // no stale or leaked timers
  }, [value, ms]);
  return debounced;
}

const debouncedQuery = useDebounce(query, 300);
const visible = TICKETS.filter(t =>
  t.title.toLowerCase().includes(debouncedQuery.toLowerCase()) &&
  (status === 'all' || t.status === status));`,
  'Key rows by `ticket.id`, not by index, otherwise row-local state (the checkbox) sticks to the position instead of the ticket.',
  '"Clear" should reset every filter (`setQuery(\'\'); setStatus(\'all\')`). Filtering is derived data: do not copy it into state.',
];

type Status = 'open' | 'closed';
interface Ticket { id: number; title: string; status: Status }

const TICKETS: Ticket[] = [
  { id: 1, title: 'Login page crashes on Safari', status: 'open' },
  { id: 2, title: 'Add dark mode', status: 'closed' },
  { id: 3, title: 'Login emails arrive late', status: 'closed' },
  { id: 4, title: 'Export report to CSV', status: 'open' },
  { id: 5, title: 'Fix login redirect loop', status: 'open' },
];

function Row({ ticket }: { ticket: Ticket }) {
  const [selected, setSelected] = useState(false);
  return (
    <li>
      <label>
        <input type="checkbox" checked={selected} onChange={e => setSelected(e.target.checked)} />{' '}
        {ticket.title} <em>({ticket.status})</em>
      </label>
    </li>
  );
}

export default function DebouncedTicketList() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<'all' | Status>('all');
  const [visible, setVisible] = useState(TICKETS);

  useEffect(() => {
    setTimeout(() => {
      setVisible(
        TICKETS.filter(t =>
          t.title.toLowerCase().includes(query.toLowerCase()) &&
          (status === 'all' || t.status === status),
        ),
      );
    }, 300);
  }, [query]);

  return (
    <div>
      <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search tickets" />
      <select value={status} onChange={e => setStatus(e.target.value as 'all' | Status)}>
        <option value="all">All</option>
        <option value="open">Open</option>
        <option value="closed">Closed</option>
      </select>
      <button onClick={() => setQuery('')}>Clear</button>
      {visible.length === 0 && <p>No tickets match.</p>}
      <ul>
        {visible.map((t, i) => <Row key={i} ticket={t} />)}
      </ul>
    </div>
  );
}
