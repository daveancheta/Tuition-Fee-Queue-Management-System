import type { Counter, Ticket, TicketRecord, TicketStatus } from './types';

export const initialTickets: Ticket[] = [
  { number: 'R-013', student: '2024-00138', level: 'College', transaction: 'Tuition Payment', priority: false, time: '09:42 AM' },
  { number: 'P-005', student: '2023-00812', level: 'College', transaction: 'Balance Inquiry', priority: true, priorityType: 'Senior', time: '09:43 AM' },
  { number: 'R-014', student: '2024-00257', level: 'SHS', transaction: 'Tuition Payment', priority: false, time: '09:44 AM' },
  { number: 'R-015', student: '2022-00481', level: 'College', transaction: 'Installment Plan', priority: false, time: '09:46 AM' },
  { number: 'R-016', student: '2025-00094', level: 'JHS', transaction: 'Tuition Payment', priority: false, time: '09:48 AM' },
  { number: 'R-017', student: '2023-00362', level: 'College', transaction: 'Balance Inquiry', priority: false, time: '09:49 AM' },
  { number: 'P-006', student: '2024-00622', level: 'College', transaction: 'Tuition Payment', priority: true, priorityType: 'Pregnant', time: '09:50 AM' },
  { number: 'P-007', student: '2025-00173', level: 'SHS', transaction: 'Installment Plan', priority: true, priorityType: 'Emergency', time: '09:51 AM' },
];

export const initialCounters: Counter[] = [
  { id: 1, number: 'R-012', name: 'Maria Santos', transaction: 'Tuition Payment', priority: false, status: 'Active', served: 94, average: 5.2, utilization: 96, priorityType: '' },
  { id: 2, number: 'R-009', name: 'John Reyes', transaction: 'Balance Inquiry', priority: false, status: 'Active', served: 89, average: 4.8, utilization: 95, priorityType: '' },
  { id: 3, number: 'P-004', name: 'Ana Dela Cruz', transaction: 'Tuition Payment', priority: true, status: 'Active', served: 65, average: 6.1, utilization: 94, priorityType: 'PWD' },
  { id: 4, number: '', name: 'Carlo Mendoza', transaction: '', priority: false, status: 'On Break', served: 0, average: 0, utilization: 0, priorityType: '' },
  { id: 5, number: '', name: '', transaction: '', priority: false, status: 'Offline', served: 0, average: 0, utilization: 0, priorityType: '' },
];

export const cashierNames = ['Maria Santos', 'John Reyes', 'Ana Dela Cruz', 'Carlo Mendoza', 'Isabel Garcia', 'Miguel Ramos'];
const waitingNames = ['Gabriel Mendoza', 'Lourdes Villanueva', 'Sofia Bautista', 'Joshua Dela Peña', 'Isabella Ramos', 'Nathaniel Lim', 'Camille Aquino', 'Rafael Santiago'];
export const initialRecords: TicketRecord[] = [
  ...initialCounters.filter(c => c.number).map((c, i) => ({
    number: c.number, student: ['2024-00319', '2023-00584', '2022-00706'][i],
    name: ['Juan Miguel Santos', 'Angela Reyes', 'Patricia Dela Cruz'][i],
    level: ['College', 'SHS', 'College'][i], transaction: c.transaction,
    priority: c.priority, priorityType: c.priorityType, time: ['09:30 AM', '09:25 AM', '09:35 AM'][i], status: 'Now Serving' as TicketStatus,
  })),
  ...initialTickets.map((t, i) => ({ ...t, name: waitingNames[i], status: 'Waiting' as TicketStatus })),
  ...([
    ['R-010', '2024-00415', 'Maria Cristina Garcia', 'College', 'Tuition Payment', '09:05 AM', 'Completed'],
    ['R-011', '2025-00286', 'Paolo Fernandez', 'JHS', 'Balance Inquiry', '09:10 AM', 'Completed'],
    ['P-003', '2023-00932', 'Elena Rosario', 'College', 'Installment Plan', '09:15 AM', 'Completed'],
    ['R-008', '2024-00741', 'Luis Antonio Navarro', 'SHS', 'Tuition Payment', '09:00 AM', 'Skipped'],
  ]).map(([number, student, name, level, transaction, time, status]) => ({
    number, student, name, level, transaction, time, status: status as TicketStatus, priority: number.startsWith('P'),
  })),
];

export const hourly = [20, 38, 60, 55, 42, 35, 30, 25, 22];
export const transactions = [
  { label: 'Tuition Payment', count: 158, color: 'var(--color-brand)' },
  { label: 'Balance Inquiry', count: 52, color: 'var(--color-brand-soft)' },
  { label: 'Installment Plan', count: 27, color: 'var(--color-accent)' },
  { label: 'Other', count: 11, color: 'var(--color-line)' },
];
