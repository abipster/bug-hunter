import { useEffect, useState } from 'react';
import type { ExerciseFix } from '../interfaces/ExerciseFix';

export const getId: ExerciseFix['getId'] = () => 16;
export const getDescription: ExerciseFix['getDescription'] = () => 'Fix the bug in this component.'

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
