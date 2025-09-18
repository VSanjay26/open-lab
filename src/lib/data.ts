export type Component = {
  id: string;
  name: string;
  totalQuantity: number;
  availableStock: number;
};

export type StudentRequest = {
  refId: string;
  studentName: string;
  rollNo: string;
  submissionDate: string; // ISO date string
  issueDate?: string;
  expectedReturnDate?: string;
  status: 'pending' | 'issued' | 'returned' | 'overdue';
  components: { componentId: string; quantity: number; name: string }[];
};

export type PurchaseRecord = {
  id: string;
  date: string; // ISO date string
  componentName: string;
  quantityPurchased: number;
  supplier: string;
  invoiceId: string;
};

export type DamageLog = {
  id: string;
  refId: string;
  componentId: string;
  remarks: string;
  loggedAt: string;
};

// Mock Data
export const components: Component[] = [
  { id: 'c1', name: 'Arduino Uno', totalQuantity: 30, availableStock: 20 },
  { id: 'c2', name: 'Raspberry Pi 4', totalQuantity: 15, availableStock: 10 },
  { id: 'c3', name: 'Breadboard', totalQuantity: 50, availableStock: 45 },
  {
    id: 'c4',
    name: 'Jumper Wires (Set)',
    totalQuantity: 100,
    availableStock: 80,
  },
  { id: 'c5', name: 'LED (Red)', totalQuantity: 200, availableStock: 150 },
  {
    id: 'c6',
    name: '8-ch Relay Module',
    totalQuantity: 20,
    availableStock: 12,
  },
];

export const requests: StudentRequest[] = [
  {
    refId: 'REQ001',
    studentName: 'Alice Johnson',
    rollNo: 'B1901',
    submissionDate: '2024-07-20T10:00:00Z',
    status: 'pending',
    components: [
      { componentId: 'c1', quantity: 1, name: 'Arduino Uno' },
      { componentId: 'c3', quantity: 1, name: 'Breadboard' },
    ],
  },
  {
    refId: 'REQ002',
    studentName: 'Bob Williams',
    rollNo: 'B1902',
    submissionDate: '2024-07-21T11:30:00Z',
    status: 'pending',
    components: [
      { componentId: 'c2', quantity: 1, name: 'Raspberry Pi 4' },
      { componentId: 'c4', quantity: 1, name: 'Jumper Wires (Set)' },
    ],
  },
  {
    refId: 'REQ003',
    studentName: 'Charlie Brown',
    rollNo: 'B1805',
    submissionDate: '2024-07-15T09:00:00Z',
    issueDate: '2024-07-16T14:00:00Z',
    expectedReturnDate: '2024-07-30T14:00:00Z',
    status: 'issued',
    components: [{ componentId: 'c1', quantity: 1, name: 'Arduino Uno' }],
  },
  {
    refId: 'REQ004',
    studentName: 'Diana Prince',
    rollNo: 'B2003',
    submissionDate: '2024-07-10T16:00:00Z',
    issueDate: '2024-07-11T10:00:00Z',
    expectedReturnDate: '2024-07-25T10:00:00Z',
    status: 'returned',
    components: [{ componentId: 'c5', quantity: 10, name: 'LED (Red)' }],
  },
  {
    refId: 'REQ005',
    studentName: 'Ethan Hunt',
    rollNo: 'B1908',
    submissionDate: '2024-06-20T09:00:00Z',
    issueDate: '2024-06-21T14:00:00Z',
    expectedReturnDate: '2024-07-05T14:00:00Z',
    status: 'overdue',
    components: [
      { componentId: 'c6', quantity: 1, name: '8-ch Relay Module' },
    ],
  },
];

export const purchaseRecords: PurchaseRecord[] = [
  {
    id: 'P01',
    date: '2024-05-10T00:00:00Z',
    componentName: 'Arduino Uno',
    quantityPurchased: 10,
    supplier: 'Robo India',
    invoiceId: 'INV-2024-101',
  },
  {
    id: 'P02',
    date: '2024-05-12T00:00:00Z',
    componentName: 'Raspberry Pi 4',
    quantityPurchased: 5,
    supplier: 'Element14',
    invoiceId: 'INV-2024-105',
  },
  {
    id: 'P03',
    date: '2024-06-01T00:00:00Z',
    componentName: 'Breadboard',
    quantityPurchased: 20,
    supplier: 'Local Electronics',
    invoiceId: 'INV-2024-120',
  },
];

export const damageLogs: DamageLog[] = [];
