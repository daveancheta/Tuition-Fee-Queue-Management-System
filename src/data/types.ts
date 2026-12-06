export type Ticket = { number: string; student: string; level: string; transaction: string; priority: boolean; time: string; priorityType?: string };
export type TicketStatus = 'Waiting' | 'Now Serving' | 'Completed' | 'Skipped' | 'Cancelled';
export type TicketRecord = Ticket & { name: string; status: TicketStatus };
export type Counter = { id: number; number: string; name: string; transaction: string; priority: boolean; status: 'Active' | 'On Break' | 'Offline'; served: number; average: number; utilization: number; priorityType: string };
export type Role = 'Admin' | 'Cashier';
export type TransactionOption = { label: string; count: number; color: string };
export type IconName = 'grid' | 'screen' | 'ticket' | 'clock' | 'users' | 'activity' | 'arrow' | 'chevron' | 'download' | 'bell' | 'check' | 'school' | 'help' | 'logout' | 'menu' | 'print' | 'eye';
