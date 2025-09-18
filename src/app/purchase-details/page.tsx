import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { purchaseRecords } from '@/lib/data';
import { format } from 'date-fns';

export default function PurchaseDetailsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Purchase Records</CardTitle>
        <CardDescription>A log of all component purchases.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Component</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Supplier</TableHead>
              <TableHead>Invoice ID</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {purchaseRecords.map((record) => (
              <TableRow key={record.id}>
                <TableCell>
                  {format(new Date(record.date), 'dd/MM/yyyy')}
                </TableCell>
                <TableCell>{record.componentName}</TableCell>
                <TableCell>{record.quantityPurchased}</TableCell>
                <TableCell>{record.supplier}</TableCell>
                <TableCell>{record.invoiceId}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
