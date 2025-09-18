'use client';

import { useState } from 'react';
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
import { purchaseRecords as initialPurchaseRecords, PurchaseRecord } from '@/lib/data';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { AddPurchaseRecordModal } from '@/components/add-purchase-record-modal';

export default function PurchaseDetailsPage() {
  const [purchaseRecords, setPurchaseRecords] = useState<PurchaseRecord[]>(
    initialPurchaseRecords
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddRecord = (newRecord: Omit<PurchaseRecord, 'id'>) => {
    setPurchaseRecords((prevRecords) => [
      ...prevRecords,
      { ...newRecord, id: `P${prevRecords.length + 1}` },
    ]);
  };

  return (
    <>
      <AddPurchaseRecordModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        onAddRecord={handleAddRecord}
      />
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Purchase Records</CardTitle>
            <CardDescription>A log of all component purchases.</CardDescription>
          </div>
          <Button onClick={() => setIsModalOpen(true)}>Add Record</Button>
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
    </>
  );
}
