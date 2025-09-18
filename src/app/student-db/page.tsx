'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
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
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowUpDown } from 'lucide-react';
import { requests } from '@/lib/data';

type SortOrder = 'asc' | 'desc';

export default function StudentDBPage() {
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  const nonPendingRequests = requests.filter((req) => req.status !== 'pending');

  const sortedRequests = useMemo(() => {
    return [...nonPendingRequests].sort((a, b) => {
      const dateA = new Date(a.submissionDate).getTime();
      const dateB = new Date(b.submissionDate).getTime();
      return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
    });
  }, [nonPendingRequests, sortOrder]);

  const toggleSortOrder = () => {
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'issued':
        return 'default';
      case 'returned':
        return 'secondary';
      case 'overdue':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Student Database</CardTitle>
        <CardDescription>
          A log of all issued, returned, and overdue component requests.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ref ID</TableHead>
              <TableHead>Student Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Issue Date</TableHead>
              <TableHead
                className="cursor-pointer"
                onClick={toggleSortOrder}
              >
                <div className="flex items-center gap-2">
                  Expected Return
                  <ArrowUpDown className="h-4 w-4" />
                </div>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedRequests.length > 0 ? (
              sortedRequests.map((request) => (
                <TableRow key={request.refId}>
                  <TableCell className="font-medium">
                    <Button variant="link" asChild className="p-0">
                      <Link href={`/return/${request.refId}`}>
                        {request.refId}
                      </Link>
                    </Button>
                  </TableCell>
                  <TableCell>{request.studentName}</TableCell>
                  <TableCell>
                    <Badge
                      variant={getStatusVariant(request.status)}
                      className="capitalize"
                    >
                      {request.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {request.issueDate
                      ? new Date(request.issueDate).toLocaleDateString()
                      : 'N/A'}
                  </TableCell>
                  <TableCell>
                    {request.expectedReturnDate
                      ? new Date(
                          request.expectedReturnDate
                        ).toLocaleDateString()
                      : 'N/A'}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center">
                  No records found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
